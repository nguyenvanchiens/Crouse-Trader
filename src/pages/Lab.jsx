// Phòng kiểm chứng: chọn quy tắc trên dữ liệu cũ, khóa lại, mở dữ liệu chưa nhìn một lần, so với may rủi rồi kết luận.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadLabData } from '../lib/marketData.js';
import { MAJORS, SPLIT, portfolio, randomRuns, runAll, stat } from '../lib/backtest.js';
import { useLoad } from '../lib/content.js';
import { project, saveProject } from '../lib/progress.js';
import { useStore } from '../lib/store.js';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { checkField } from '../lib/exercise.js';
import { Loading, LoadError } from '../components/Visuals.jsx';
import { Verdict } from '../components/ChartTask.jsx';
import { f, pct, rFmt } from '../lib/num.js';
import { useTitle } from '../lib/ui.jsx';

const OPT = [
  ['N', 'Vào khi phá đỉnh hoặc đáy', [[20, '20 ngày'], [55, '55 ngày'], [100, '100 ngày']]],
  ['M', 'Thoát khi thủng đỉnh hoặc đáy', [[10, '10 ngày'], [20, '20 ngày'], [50, '50 ngày']]],
  ['K', 'Dừng lỗ', [[2, '2 ATR'], [3, '3 ATR']]],
  ['sides', 'Hướng', [['both', 'Long và short'], ['long', 'Chỉ long']]],
  ['filter', 'Bộ lọc', [['none', 'Không lọc'], ['sma200', 'Cùng phía SMA 200']]],
  ['set', 'Mã', [['all', '12 mã'], ['maj', 'BTC và ETH']]]
];
const START = { N: 20, M: 10, K: 2, sides: 'both', filter: 'none', set: 'all' };
const keyOf = p => OPT.map(([k]) => p[k]).join('|');
const nameOf = p => `Phá ${p.N}, thoát ${p.M}, ${p.K} ATR, ${p.sides === 'long' ? 'chỉ long' : 'hai chiều'}, ${p.filter === 'none' ? 'không lọc' : 'lọc SMA 200'}, ${p.set === 'all' ? '12 mã' : 'BTC và ETH'}`;
const RUNS = 240;
const symsOf = (lab, p) => (p.set === 'maj' ? MAJORS : Object.keys(lab));

function Hist({ runs, real }) {
  const W = 640, H = 200, lo = Math.min(...runs, real) - 0.03, hi = Math.max(...runs, real) + 0.03, n = 28, bins = Array(n).fill(0);
  runs.forEach(x => bins[Math.min(n - 1, Math.floor((x - lo) / (hi - lo) * n))]++);
  const mx = Math.max(...bins), X = v => 10 + (v - lo) / (hi - lo) * (W - 20), Y = c => H - 26 - c / mx * (H - 62), w = (W - 20) / n;
  return (
    <svg className="curve hist" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Phân phối kết quả của ${runs.length} lần vào lệnh ngẫu nhiên; hệ thống của bạn ${rFmt(real)}`}>
      {bins.map((c, i) => { const mid = lo + (i + 0.5) / n * (hi - lo); return c ? <rect key={i} className={mid >= real ? 'over' : ''} x={10 + i * w + 1} width={w - 2} y={Y(c)} height={H - 26 - Y(c)}><title>{`${c} lần quanh ${rFmt(mid)}`}</title></rect> : null; })}
      <line className="axis" x1="10" x2={W - 10} y1={H - 26} y2={H - 26} />
      <line className="mine" x1={X(real)} x2={X(real)} y1="22" y2={H - 26} /><text className="b" x={X(real)} y="15" textAnchor={X(real) > W - 110 ? 'end' : X(real) < 110 ? 'start' : 'middle'}>Hệ thống của bạn {rFmt(real)}</text>
      {[lo, 0, hi].filter((v, i) => i !== 1 || (lo < -0.08 && hi > 0.08)).map((v, i) => <text key={i} x={X(v)} y={H - 8} textAnchor={v === lo ? 'start' : v === hi ? 'end' : 'middle'}>{rFmt(v)}</text>)}
    </svg>
  );
}
function StatTable({ rows, onPick, locked }) {
  return (
    <div className="table-wrap"><table><thead><tr><th scope="col">Bộ quy tắc</th><th scope="col">Lệnh</th><th scope="col">Trung bình</th><th scope="col">Sai số chuẩn</th><th scope="col">Thắng</th>{onPick && <th scope="col"><span className="vh">Chọn</span></th>}</tr></thead>
      <tbody>{rows.map(({ p, s }) => <tr key={keyOf(p)}><td>{nameOf(p)}</td><td className="num">{s.n}</td><td className="num">{rFmt(s.exp)}</td><td className="num">{f(s.se)}R</td><td className="num">{pct(s.win, 0)}</td>{onPick && <td><button type="button" className="link-btn" disabled={locked} onClick={() => onPick(p)}>Chọn bộ này</button></td>}</tr>)}</tbody></table></div>
  );
}

export function LabBody() {
  useStore();
  const load = useLoad(loadLabData, []);
  if (load.status === 'loading') return <Loading h={360}>Đang tải nến ngày của 12 mã…</Loading>;
  if (load.status === 'error') return <LoadError what="dữ liệu kiểm chứng" onRetry={load.retry} />;
  return <Bench lab={load.value} />;
}

function Bench({ lab }) {
  const st = project('m8') || {}, d = st.lab || { tried: [], lock: null, runs: null, end: null };
  const set = patch => saveProject('m8', { lab: { ...d, ...patch } });
  const [p, setP] = useState(d.lock || d.tried.at(-1) || START), [prog, setProg] = useState(null), [text, setText] = useState(d.rule || ''), [err, setErr] = useState([]), [said, setSaid] = useState(null);
  const rows = useMemo(() => d.tried.map(q => ({ p: q, s: stat(runAll(lab, symsOf(lab, q), q, { to: SPLIT, cut: SPLIT })) })), [lab, d.tried]);
  const out = useMemo(() => { if (!d.lock) return null; const tr = runAll(lab, symsOf(lab, d.lock), d.lock, { from: SPLIT }); return { s: stat(tr), pf: portfolio(tr, 0.01, 2) }; }, [lab, d.lock]);
  const tried = d.tried.some(q => keyOf(q) === keyOf(p)), variants = d.lock ? d.lockN : d.tried.length;

  async function random() {
    const runs = [];
    for (let i = 0; i < RUNS; i += 8) {
      setProg(i / RUNS);
      await new Promise(r => setTimeout(r)); // nhường luồng để thanh tiến độ kịp vẽ
      runs.push(...randomRuns(lab, symsOf(lab, d.lock), d.lock, { from: SPLIT }, 8, 1 + i));
    }
    setProg(null); set({ runs: runs.map(x => Number(x.toFixed(4))) });
  }
  const beat = d.runs && out ? d.runs.filter(x => x >= out.s.exp).length / d.runs.length : null, bar = 0.05 / Math.max(1, variants);
  const gates = out && beat !== null ? [
    [out.s.n >= 100, `Có ${out.s.n} lệnh trên dữ liệu chưa nhìn`, 'cần từ 100'],
    [out.s.exp - 2 * out.s.se > 0, `Trung bình trừ 2 sai số chuẩn: ${rFmt(out.s.exp - 2 * out.s.se)}`, 'cần lớn hơn 0'],
    [beat < bar, `Ngẫu nhiên bằng hoặc hơn: ${pct(beat * 100, 1)} số lần`, `cần dưới ${pct(bar * 100, 2)} (5% chia ${variants} bộ đã thử)`]
  ] : null, truth = gates?.every(g => g[0]);
  function lock() {
    const e = checkField({ min: 40, number: true, novague: true }, text);
    setErr(e);
    if (!e.length) set({ lock: p, lockN: d.tried.length, rule: text.trim(), again: d.opened ? 1 : 0, opened: 1, runs: null, end: null });
  }
  function conclude(yes) {
    const ok = yes === truth;
    setSaid(yes);
    if (ok) saveProject('m8', { ok: st.ok || Date.now(), lab: { ...d, end: { yes, at: Date.now() } } });
  }
  const answered = d.end ? d.end.yes : said;

  return (
    <div className="lab">
      <section className="part"><header><div><h3>1. Thử trên dữ liệu trước 2024</h3><p className="crit">Đổi bao nhiêu lần cũng được, nhưng mỗi bộ thử thêm làm ngưỡng bằng chứng ở bước 4 khắt khe hơn.</p></div><span className="state">Đã thử {variants} bộ</span></header>
        <div className="part-body">
          {!d.lock && <><div className="lab-opts">{OPT.map(([k, t, o]) => <div className="field" role="group" aria-label={t} key={k}><span>{t}</span><div className="seg">{o.map(([v, n]) => <button key={v} type="button" aria-pressed={p[k] === v} onClick={() => setP(x => ({ ...x, [k]: v }))}>{n}</button>)}</div></div>)}</div>
            <div className="part-act"><button type="button" className="btn primary" disabled={tried} onClick={() => set({ tried: [...d.tried, p] })}>{tried ? 'Bộ này đã thử' : 'Chạy trên dữ liệu trước 2024'}</button></div></>}
          {rows.length > 0 ? <StatTable rows={rows} onPick={setP} locked={!!d.lock} /> : <p className="empty">Chọn một bộ quy tắc rồi chạy. Kết quả tính theo R, đã trừ phí, trượt giá và funding.</p>}
        </div></section>

      <section className={`part${d.tried.length ? '' : ' off'}`}><header><div><h3>2. Khóa một bộ quy tắc</h3><p className="crit">Viết điều kiện bỏ trước khi nhìn kết quả. Khóa xong không đổi được nữa.</p></div></header>
        <div className="part-body">
          {d.lock ? <><p><strong>Đã khóa:</strong> {nameOf(d.lock)}.</p><p className="quote-own">{d.rule}</p>{d.again === 1 && <p className="callout warn">Bạn đã nhìn dữ liệu 2024–2026 ở lần trước. Lần này chỉ để luyện thao tác, kết quả không còn là bằng chứng ngoài mẫu.</p>}</> : tried ? <>
            <p>Sẽ khóa: <strong>{nameOf(p)}</strong>.</p>
            <div className={`wfield${err.length ? ' no' : ''}`}><label htmlFor="lab-rule">Bạn kỳ vọng gì và khi nào sẽ bỏ hệ thống này?</label><textarea id="lab-rule" rows="3" value={text} onChange={e => { setText(e.target.value); setErr([]); }} placeholder="Ví dụ: kỳ vọng 0,1–0,3R mỗi lệnh. Bỏ nếu trung bình trừ 2 sai số chuẩn không dương, hoặc sụt quá 25R." />{err.length > 0 && <ul className="ferr">{err.map(x => <li key={x}>{x}</li>)}</ul>}</div>
            <div className="part-act"><button type="button" className="btn primary" onClick={lock}>Khóa và mở dữ liệu 2024–2026</button></div></> : <p className="empty">Chạy thử và chọn một bộ ở bước 1 trước.</p>}
        </div></section>

      {out && <section className="part"><header><div><h3>3. Kết quả trên dữ liệu chưa nhìn</h3><p className="crit">Từ 01/2024 tới 09/2026.</p></div></header><div className="part-body">
        {out.s.n > 1 ? <><dl className="given"><div><dt>Số lệnh</dt><dd>{out.s.n}</dd></div><div><dt>Trung bình</dt><dd>{rFmt(out.s.exp)}</dd></div><div><dt>Sai số chuẩn</dt><dd>{f(out.s.se)}R</dd></div><div><dt>Tỷ lệ thắng</dt><dd>{pct(out.s.win, 0)}</dd></div><div><dt>Chuỗi thua dài nhất</dt><dd>{out.s.streak} lệnh</dd></div><div><dt>Sụt sâu nhất</dt><dd>{f(out.s.mdd, 1)}R</dd></div></dl>
          <p>Nếu rủi ro 1% mỗi lệnh, tối đa 2 lệnh cùng lúc: tài khoản {out.pf.eq >= 1 ? 'tăng' : 'giảm'} {pct(Math.abs(out.pf.eq - 1) * 100, 1)}, sụt sâu nhất {pct(out.pf.mdd, 1)}. Khi nhiều mã báo cùng ngày, chọn mã nào trước cũng làm con số này đổi, nên đừng coi nó là dự báo.</p></> : <p>Bộ này gần như không có lệnh nào sau 2024, không kết luận được gì từ kết quả.</p>}
      </div></section>}

      {out && out.s.n > 1 && <section className="part"><header><div><h3>4. So với may rủi</h3><p className="crit">{RUNS} lần vào lệnh ngẫu nhiên, cùng số lệnh xấp xỉ, cùng dừng lỗ và cách thoát.</p></div></header><div className="part-body">
        {d.runs ? <><Hist runs={d.runs} real={out.s.exp} /><p>Vào ngẫu nhiên đạt bằng hoặc hơn hệ thống của bạn <strong>{pct(beat * 100, 1)}</strong> số lần (các cột đậm).</p></> : prog !== null ? <div role="status"><div className="bar"><i style={{ width: `${prog * 100}%` }} /></div><p>Đang chạy {Math.round(prog * RUNS)}/{RUNS} lần…</p></div> : <div className="part-act"><button type="button" className="btn primary" onClick={random}>Chạy {RUNS} lần ngẫu nhiên</button></div>}
      </div></section>}

      {gates && <section className="part"><header><div><h3>5. Kết luận</h3><p className="crit">Bằng chứng đã đủ để nói hệ thống có lợi thế chưa?</p></div>{st.ok && <span className="state ok">Đạt</span>}</header><div className="part-body">
        <ul className="gates">{gates.map(([ok, t, need]) => <li key={t}>{t}<span>{need}</span>{answered !== null && <b className={ok ? 't-target' : 't-stop'}>{ok ? 'Qua' : 'Không qua'}</b>}</li>)}</ul>
        {!d.end && <div className="answers"><button type="button" className="btn" onClick={() => conclude(true)}>Đủ bằng chứng</button><button type="button" className="btn" onClick={() => conclude(false)}>Chưa đủ bằng chứng</button></div>}
        {answered !== null && <Verdict ok={answered === truth}>{answered === truth ? <p>{truth ? 'Cả ba điều kiện đều qua. Bước tiếp là chạy demo với đúng quy tắc này, và vẫn phải dừng theo điều kiện bạn đã viết.' : 'Thiếu một điều kiện là chưa đủ. Kết luận "chưa đủ bằng chứng" là một kết quả tốt: bạn vừa tránh bỏ tiền thật vào một con số có thể do may rủi.'}</p> : <p>Đối chiếu lại từng dòng ở trên: phải qua cả ba. {truth ? 'Ở đây cả ba đều qua.' : 'Ở đây có dòng chưa qua.'}</p>}</Verdict>}
        <div className="part-act"><button type="button" className="btn" onClick={() => { setSaid(null); set({ tried: [], lock: null, runs: null, end: null, rule: '' }); setText(''); }}>Làm lại với hệ thống khác</button></div>
      </div></section>}
    </div>
  );
}

export default function Lab() {
  useTitle('Phòng kiểm chứng');
  return (
    <main id="main" className="wrap page work">
      <header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>Phòng kiểm chứng</h1><p>Hệ thống theo xu hướng khung ngày trên 12 mã, dữ liệu thật. Cách đọc sai số chuẩn và so sánh ngẫu nhiên ở <Link to={lessonUrl('c7-b2')}>bài {lessonNum('c7-b2')}</Link>. Làm xong được tính là dự án module 8.</p></header>
      <LabBody />
    </main>
  );
}
