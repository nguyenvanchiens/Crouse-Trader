// Phòng luyện: chạy từng nến H4 của thị trường thật, tự vào lệnh, tự quản lý, rồi so với máy chạy đúng quy tắc.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MARKETS, loadMarket } from '../lib/marketData.js';
import { RULES, breakeven, openTrade, reduce, runPlan, setup, stepOrders, tradeR, verdict } from '../lib/market.js';
import { scaleFor } from '../lib/sampling.js';
import { TwoFrames, Checks, Verdict } from '../components/ChartTask.jsx';
import { Loading, LoadError } from '../components/Visuals.jsx';
import { useLoad } from '../lib/content.js';
import { useStore } from '../lib/store.js';
import { replayCur, replayLog, saveReplay, skills } from '../lib/progress.js';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { newSeed, rng } from '../lib/rng.js';
import { f, num, price, rFmt } from '../lib/num.js';
import { useTitle } from '../lib/ui.jsx';

export const BAD = {
  widen: 'Nới dừng lỗ ra xa hơn', risk: 'Rủi ro quá 1% vốn', limit: 'Vào lệnh ngay sau 2 lệnh thua liên tiếp, chưa nghỉ'
};
const HOW = { stop: 'chạm dừng lỗ', trail: 'chạm dừng lỗ đã dời', manual: 'bạn tự đóng', context: 'D1 phá cấu trúc', time: 'hết 12 nến chưa đạt 1R', half: 'chốt 50% ở 2R', end: 'hết thời gian giữ' };

function fresh() {
  const r = rng(newSeed()), mk = r.pick(MARKETS);
  return { mk, u: r.next(), s: r.int(1, 1e6) };
}

export default function ChartRoom() {
  useStore();
  useTitle('Phòng luyện lệnh');
  const cur = replayCur();
  useEffect(() => { if (!cur) saveReplay({ cur: fresh() }); }, [cur]);
  const load = useLoad(() => (cur ? loadMarket(cur.mk) : new Promise(() => {})), [cur?.mk]);
  return (
    <main id="main" className="wrap page work wide">
      <header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>Phòng luyện lệnh</h1><p>Nến thật từ 2020 tới 2026, đã giấu tên và đổi thang giá. Bạn chỉ thấy tới nến vừa đóng. Quy tắc vào ở <Link to={lessonUrl('c5-b5')}>bài {lessonNum('c5-b5')}</Link>, quản lý ở <Link to={lessonUrl('c5-b8')}>bài {lessonNum('c5-b8')}</Link>.</p></header>
      {load.status === 'error' ? <LoadError what="dữ liệu nến" onRetry={load.retry} /> : load.status === 'ok' && cur ? <Room key={cur.mk + cur.s} M={load.value} cur={cur} /> : <Loading h={420}>Đang tải nến thật…</Loading>}
      <Log />
    </main>
  );
}

function Room({ M, cur }) {
  const lo = 520, hi = M.h4.length - RULES.maxHold - 10;
  const i = cur.i ?? Math.floor(lo + cur.u * (hi - lo - 400)), scale = useMemo(() => scaleFor(rng(cur.s), M.h4[Math.floor(lo + cur.u * (hi - lo - 400))].c), [M, cur.s, cur.u, hi]);
  const T = cur.T || null, log = replayLog(), k = M.dayOf[i], b = M.h4[i];
  const [draft, setDraft] = useState(null), [stop, setStop] = useState(null), [res, setRes] = useState(null), [msg, setMsg] = useState('');
  const save = patch => saveReplay({ cur: { ...cur, i, ...patch } });
  const losses = log.length >= 2 && log.at(-1).r <= 0 && log.at(-2).r <= 0 && !cur.rest;

  // Khi chưa có lệnh: tiến n nến, báo nếu vừa bỏ qua một nến đủ điều kiện
  function advance(n) {
    setRes(null); setDraft(null);
    let missed = 0;
    for (let x = i; x < Math.min(hi, i + n); x++) if (verdict(M, x).dir) { missed = verdict(M, x).dir; break; }
    setMsg(missed ? `Bạn vừa đi qua một nến đủ điều kiện ${missed === 1 ? 'long' : 'short'} theo quy tắc.` : '');
    if (i + n >= hi) saveReplay({ cur: fresh() }); else save({ i: i + n });
  }
  // Nhảy tới nến kích hoạt tiếp theo sau nhịp hồi, chưa nói có đủ các điều kiện còn lại hay không
  function jump() {
    setRes(null); setDraft(null); setMsg('');
    for (let x = i + 1; x < hi; x++) for (const d of [1, -1]) { const c = setup(M, x, d).checks; if (c.trigger && c.pullback) { save({ i: x }); return; } }
    saveReplay({ cur: fresh() });
  }
  function rest() {
    let x = i + 1;
    while (x < hi && M.dayOf[x] === k) x++;
    setRes(null); setMsg('Đã sang ngày mới. Giới hạn lệnh thua tính lại từ đầu.');
    save({ i: x, rest: true });
  }

  function begin(dir) { setRes(null); setMsg(''); const s = setup(M, i, dir); setDraft({ dir, risk: draft?.risk || '1', stop: b.c - dir * 1.5 * s.atr }); }
  function enter() {
    const { dir, risk } = draft, s = setup(M, i, dir), bad = [];
    if (num(risk) > 1) bad.push('risk');
    if (losses) bad.push('limit');
    const buf = dir * (s.ext - draft.stop) / s.atr;
    const N = openTrade(M, i, dir, draft.stop);
    setStop(null); setDraft(null);
    save({ T: { ...N, meta: { risk: num(risk), bad, valid: s.ok, checks: s.checks, stopOk: buf >= 0.15 && buf <= 0.6, plan: s.ok ? s.stop : null } } });
  }
  function finish(T2) {
    const r = tradeR(T2), m = T2.meta, plan = runPlan(M, T2.j, T2.dir, m.plan ?? T2.stop0);
    const item = { at: Date.now(), mk: cur.mk, j: T2.j, dir: T2.dir, r: Number(r.toFixed(3)), risk: m.risk, bad: m.bad, valid: m.valid && m.stopOk, how: T2.how, n: T2.exit - T2.j, p: Number(plan.r.toFixed(3)) };
    setRes({ ...item, checks: m.checks, setupOk: m.valid, stopOk: m.stopOk, planHow: plan.how, j: T2.j });
    saveReplay({ log: [...log, item].slice(-200), cur: { ...cur, i: T2.exit, T: null, rest: false } });
  }
  function step(n) {
    const T2 = structuredClone(T);
    let x = i;
    for (let c = 0; c < n && !T2.done; c++) { x++; stepOrders(M, T2, x, T2.meta.half2 !== false); if (!T2.done && x - T2.j >= RULES.maxHold) reduce(T2, x, T2.qty, M.h4[x].c, 'end'); if (T2.half && !T.half) break; }
    setStop(null);
    if (T2.done) finish(T2); else save({ i: x, T: T2 });
  }
  function moveStop(p) {
    const T2 = structuredClone(T), worse = T.dir * (p - T.stop) < -1e-9 * Math.abs(p);
    if (worse && !T2.meta.bad.includes('widen')) T2.meta.bad.push('widen');
    T2.stop = p; setStop(null); save({ T: T2 });
  }
  function close() { const T2 = structuredClone(T); reduce(T2, i, T2.qty, b.c * (1 - T2.dir * RULES.slip), 'manual'); finish(T2); }

  const v = tradeR.bind(null), now = T ? v(T, b.c) : 0, m = useMemo(() => (res ? { s: { ...setup(M, res.j, res.dir) }, ctx: setup(M, res.j, res.dir).ctx } : null), [res, M]);
  const extra = [];
  let onLevel;
  if (draft) { extra.push({ id: 'e', p: b.c * scale, label: `Vào ${draft.dir === 1 ? 'long' : 'short'}`, tone: 'entry' }, { id: 's', p: draft.stop * scale, label: 'Kéo để đặt dừng lỗ', tone: 'stop', drag: true }); onLevel = (_, p) => setDraft(o => ({ ...o, stop: p / scale })); }
  if (T) {
    extra.push({ id: 'e', p: T.entry * scale, label: 'Giá vào', tone: 'entry' }, { id: 's', p: (stop ?? T.stop) * scale, label: 'Dừng lỗ', tone: 'stop', drag: true });
    if (!T.half) extra.push({ id: 't', p: (T.entry + T.dir * 2 * T.risk) * scale, label: '2R, chốt 50%', tone: 'target' });
    onLevel = (_, p) => setStop(p / scale);
  }
  const A = M.atrH[i], dist = draft ? draft.dir * (b.c - draft.stop) : 0, far = T && stop !== null && T.dir * (stop - T.stop) < 0, past = T && stop !== null && T.dir * (b.c - stop) <= 0;

  return (
    <section className="part room">
      <TwoFrames M={M} j={T ? T.j : i} end={i} k={k} scale={scale} extra={extra} onLevel={onLevel} h={300} />
      <div className="desk">
        {!T && !draft && (
          <>
            {losses && <div className="callout warn"><p><strong>Hai lệnh gần nhất đều thua.</strong> Quy tắc là nghỉ tới ngày mai. Vào lệnh bây giờ sẽ bị ghi là phá giới hạn.</p><button type="button" className="btn" onClick={rest}>Nghỉ tới ngày mai</button></div>}
            {msg && <p className="mini" role="status">{msg}</p>}
            <div className="part-act"><button type="button" className="btn primary" onClick={jump}>Tới nến kích hoạt tiếp theo</button><button type="button" className="btn" onClick={() => advance(1)}>Thêm 1 nến H4</button><button type="button" className="btn" onClick={() => advance(6)}>Thêm 1 ngày</button></div>
            <div className="part-act"><button type="button" className="btn a-long" onClick={() => begin(1)}>Long tại giá đóng</button><button type="button" className="btn a-short" onClick={() => begin(-1)}>Short tại giá đóng</button></div>
          </>
        )}
        {draft && (
          <>
            <p>Khoảng dừng lỗ <strong className="num">{f(dist / A, 2)} ATR</strong>, bằng <strong className="num">{f(dist / b.c * 100, 2)}%</strong> giá. Mục tiêu 2R ở <strong className="num">{price((b.c + draft.dir * 2 * dist) * scale)}</strong>.</p>
            <label className="field inline"><span>Rủi ro (% vốn)</span><input inputMode="decimal" value={draft.risk} onChange={e => setDraft(o => ({ ...o, risk: e.target.value }))} /></label>
            <div className="part-act"><button type="button" className="btn primary" disabled={!(dist > 0) || !(num(draft.risk) > 0)} onClick={enter}>{dist > 0 ? `Vào ${draft.dir === 1 ? 'long' : 'short'}` : 'Dừng lỗ đang sai phía'}</button><button type="button" className="btn" onClick={() => setDraft(null)}>Bỏ, không vào</button></div>
          </>
        )}
        {T && (
          <>
            <dl className="given tight"><div><dt>Đang</dt><dd className={now >= 0 ? 't-target' : 't-stop'}>{rFmt(now)}</dd></div><div><dt>Xa nhất</dt><dd>{rFmt(T.best)}</dd></div><div><dt>Đã giữ</dt><dd>{i - T.j} nến</dd></div><div><dt>Còn lại</dt><dd>{f(T.qty * 100)}%</dd></div></dl>
            {stop !== null && stop !== T.stop ? (
              <div className="part-act">
                <button type="button" className={`btn ${far ? 'danger' : 'primary'}`} disabled={past} onClick={() => moveStop(stop)}>{past ? 'Dừng lỗ đã qua giá hiện tại' : far ? 'Nới dừng lỗ (phá quy tắc)' : 'Dời dừng lỗ tới đây'}</button>
                <button type="button" className="btn" onClick={() => setStop(null)}>Để như cũ</button>
              </div>
            ) : (
              <div className="part-act"><button type="button" className="btn primary" onClick={() => step(1)}>Nến tiếp</button><button type="button" className="btn" onClick={() => step(6)}>Thêm 1 ngày</button>{T.dir * (b.c - breakeven(T)) > 0 && T.dir * (breakeven(T) - T.stop) > 0 && <button type="button" className="btn" onClick={() => moveStop(breakeven(T))}>Dời về hòa vốn</button>}<button type="button" className="btn" onClick={close}>Đóng lệnh</button></div>
            )}
          </>
        )}
        {res && !draft && (
          <Verdict ok={!res.bad.length && res.valid} title={`${rFmt(res.r)}, ${HOW[res.how] || res.how}`}>
            {res.bad.length > 0 && <p><strong>Phá quy tắc: </strong>{res.bad.map(x => BAD[x].toLowerCase()).join('; ')}.</p>}
            <p>{res.setupOk ? (res.stopOk ? 'Điểm vào và dừng lỗ đúng quy tắc.' : 'Điểm vào đúng, nhưng dừng lỗ không nằm 0,2–0,5 ATR ngoài nhịp hồi.') : 'Lúc vào chưa đủ điều kiện:'} {res.r > 0 && !res.setupOk && 'Lệnh lãi không biến điểm vào sai thành đúng.'} {res.r <= 0 && res.valid && !res.bad.length && 'Thua mà đúng quy tắc vẫn là một lệnh tốt.'}</p>
            {!res.setupOk && m && <Checks m={m} />}
            <p>Máy quản lý cùng điểm vào theo quy tắc: <strong className="num">{rFmt(res.p)}</strong> ({HOW[res.planHow]}). {Math.abs(res.r - res.p) < 0.15 ? 'Gần như nhau.' : res.r > res.p ? 'Lần này bạn hơn máy; một lệnh chưa nói lên điều gì.' : 'Xem lại chỗ bạn làm khác kế hoạch.'}</p>
          </Verdict>
        )}
      </div>
    </section>
  );
}

function Curve({ log }) {
  let a = 0, p = 0;
  const y = [0, ...log.map(t => (a += t.r))], z = [0, ...log.map(t => (p += t.p))], all = [...y, ...z], lo = Math.min(...all), hi = Math.max(...all), W = 640, H = 180, n = y.length - 1;
  const X = i => 40 + i / n * (W - 130), Y = v => 12 + (hi - v) / (hi - lo || 1) * (H - 24), pts = s => s.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  let ya = Y(y[n]) + 4, yb = Y(z[n]) + 4;
  if (Math.abs(ya - yb) < 16) { const mid = (ya + yb) / 2, up = ya <= yb; ya = mid + (up ? -8 : 8); yb = mid + (up ? 8 : -8); }
  return (
    <svg className="curve" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tổng R: bạn ${rFmt(a)}, máy ${rFmt(p)} sau ${n} lệnh`}>
      <line className="zero" x1="40" x2={W - 90} y1={Y(0)} y2={Y(0)} /><text x="34" y={Y(0) + 4} textAnchor="end">0R</text>
      <polyline className="l2" points={pts(z)} /><polyline className="l1" points={pts(y)} />
      <text className="b" x={W - 84} y={ya}>Bạn {rFmt(a, 1)}</text><text x={W - 84} y={yb}>Máy {rFmt(p, 1)}</text>
    </svg>
  );
}

function Log() {
  const log = replayLog(), last = log.slice(-10), k = skills()[2], n = {};
  if (!log.length) return <p className="empty">Chưa có lệnh nào. Bấm "Tới nến kích hoạt tiếp theo", kiểm tra đủ năm điều kiện, rồi quyết định vào hay đi tiếp.</p>;
  for (const t of log) for (const b of t.bad || []) n[b] = (n[b] || 0) + 1;
  const mean = a => (a.length ? a.reduce((s, t) => s + t.r, 0) / a.length : NaN), good = log.filter(t => t.valid), poor = log.filter(t => !t.valid);
  return (
    <section className="sec">
      <h2>Kết quả của bạn</h2>
      <p className="sub">{k.text}. {k.ok ? 'Năng lực kỷ luật: đạt.' : k.test}</p>
      {log.length >= 3 && <Curve log={log} />}
      <dl className="given"><div><dt>Lệnh đúng setup</dt><dd>{good.length} lệnh, trung bình {rFmt(mean(good))}</dd></div><div><dt>Lệnh sai setup</dt><dd>{poor.length} lệnh, trung bình {rFmt(mean(poor))}</dd></div>{Object.entries(n).map(([b, c]) => <div key={b}><dt>{BAD[b]}</dt><dd>{c} lần</dd></div>)}</dl>
      <div className="table-wrap"><table><thead><tr><th scope="col">Lệnh</th><th scope="col">Kết quả</th><th scope="col">Máy</th><th scope="col">Setup</th><th scope="col">Kỷ luật</th></tr></thead>
        <tbody>{[...last].reverse().map(t => <tr key={t.at}><td>{t.dir === 1 ? 'Long' : 'Short'}, {t.n} nến</td><td className={`num ${t.r > 0 ? 't-target' : 't-stop'}`}>{rFmt(t.r)}</td><td className="num">{rFmt(t.p)}</td><td>{t.valid ? 'Đúng' : 'Sai'}</td><td>{t.bad?.length ? t.bad.map(b => BAD[b]).join('; ') : 'Giữ đúng'}</td></tr>)}</tbody></table></div>
      <p className="honest">Máy chạy đúng bộ quy tắc trên toàn bộ dữ liệu này được 358 lệnh, thắng 37%, trung bình +0,085R, sai số chuẩn 0,095R. Con số đó chưa đủ để nói quy tắc có lợi thế. Phòng luyện dạy bạn giữ kế hoạch, không dạy một hệ thống kiếm tiền.</p>
    </section>
  );
}
