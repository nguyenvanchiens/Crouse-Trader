// Một câu hỏi trên nến thật: chọn tình huống, cho trả lời, chấm và giải thích ngay trên biểu đồ.
import { useMemo, useState } from 'react';
import MarketChart from './MarketChart.jsx';
import { Loading, LoadError } from './Visuals.jsx';
import { ICheck, IClose } from './Icons.jsx';
import { useLoad } from '../lib/content.js';
import { MARKETS, loadMarket } from '../lib/marketData.js';
import { RULES, atr } from '../lib/market.js';
import { DECIDE_MIX, WIN, checkZone, pickWeighted, sampleDecide, sampleTrend, scaleFor, windowOf, zonesOf } from '../lib/sampling.js';
import { DIR, LABEL, WHY, checklist, trendText } from '../lib/explain.js';
import { rng } from '../lib/rng.js';
import { f, price } from '../lib/num.js';

// Bài chọn đỉnh đáy hiện ít nến hơn để từng nến đủ to khi bấm bằng ngón tay
const winOf = task => (task === 'swing' ? 40 : WIN.d1);
const TREND_MIX = [['1', 34], ['-1', 33], ['0', 33]];

export function Verdict({ ok, children, title }) {
  return (
    <div className={`verdict ${ok ? 'ok' : 'no'}`} role="status">
      <strong>{ok ? <ICheck /> : <IClose />}{title || (ok ? 'Đúng' : 'Chưa đúng')}</strong>
      <div>{children}</div>
    </div>
  );
}
export function Checks({ m }) {
  return (
    <ul className="checks">
      {checklist(m).map(c => <li key={c.t} className={c.ok ? 'ok' : 'no'}><span className="ci">{c.ok ? <ICheck /> : <IClose />}</span><strong>{c.t}</strong><span>{c.d}</span></li>)}
    </ul>
  );
}

const shiftPts = (pts, from, k, name) => pts.map((s, i) => ({ i: s.i - from, p: s.p * k, label: `${name} ${i + 1}`, pos: s.kind === 'H' ? 'above' : 'below' }));

// Hai khung D1 và H4 tại thời điểm nến H4 thứ j đóng
export function TwoFrames({ M, j, k, scale, m, reveal, extra = [], onLevel, h = 270, end, from }) {
  const d1 = useMemo(() => windowOf(M.d1, k, WIN.d1, scale), [M, k, scale]);
  const h4 = useMemo(() => windowOf(M.h4, end ?? j, WIN.h4 + ((end ?? j) - j), scale), [M, j, end, scale]);
  const sl = (v, w) => v.slice(w.from, w.end + 1).map(x => x * scale);
  const s = m?.s, st = m?.ctx.s;
  const levels = [...extra];
  if (reveal && s) {
    levels.push({ id: 'stop', p: s.stop * scale, label: 'Dừng lỗ theo quy tắc', tone: 'stop' }, { id: 'obs', p: s.obs * scale, label: s.dir === 1 ? 'Đỉnh gần nhất' : 'Đáy gần nhất', tone: 'target' });
  }
  return (
    <div className="frames">
      <MarketChart tf="D1" candles={d1.c} h={h} emas={[{ v: sl(M.e50D, d1), label: 'EMA 50', tone: 'a' }]}
        marks={reveal && st ? [...shiftPts(st.H, d1.from, scale, 'Đỉnh'), ...shiftPts(st.L, d1.from, scale, 'Đáy')] : []}
        levels={reveal && st?.level && !st.broken ? [{ id: 'flip', p: st.level * scale, label: 'Đóng qua đây là nhãn sai', tone: 'ink' }] : []} />
      <MarketChart tf="H4" candles={h4.c} h={h} atr={M.atrH[j] * scale} slots={WIN.h4} from={from}
        emas={[{ v: sl(M.e20H, h4), label: 'EMA 20', tone: 'b' }, { v: sl(M.e50H, h4), label: 'EMA 50', tone: 'a' }]}
        levels={levels} onLevel={onLevel} fit={levels.map(l => l.p)} />
    </div>
  );
}

function build(M, task, r) {
  if (task === 'decide' || task === 'stop') {
    const want = task === 'stop' ? r.pick(['long', 'short']) : pickWeighted(r, DECIDE_MIX);
    const m = sampleDecide(M, r, want) || sampleDecide(M, r, 'context');
    return { m, scale: scaleFor(r, M.h4[m.j].c) };
  }
  for (let n = 0; n < 60; n++) {
    const want = Number(pickWeighted(r, TREND_MIX)), x = sampleTrend(M, r, task === 'flip' ? r.pick([1, -1]) : want);
    if (!x) continue;
    if (task === 'zone') { const kind = r.pick(['H', 'L']); if (!zonesOf(M, x.k, kind).length) continue; x.kind = kind; }
    // cả bốn điểm phải nằm trong cửa sổ đang hiện
    if ([...x.s.H, ...x.s.L].some(p => p.i < x.k - winOf(task) + 3)) continue;
    return { m: x, scale: scaleFor(r, M.d1[x.k].c) };
  }
  return null;
}

// onDone(ok, detail) gọi đúng một lần cho mỗi hạt giống
export default function ChartTask({ task, seed, onDone, h }) {
  const r0 = useMemo(() => rng(seed), [seed]);
  const mk = useMemo(() => r0.pick(MARKETS), [r0]);
  const load = useLoad(() => loadMarket(mk), [mk]);
  if (load.status === 'loading') return <Loading h={360}>Đang tải nến thật…</Loading>;
  if (load.status === 'error') return <LoadError what="dữ liệu nến" onRetry={load.retry} />;
  return <Task key={seed + task} M={load.value} task={task} seed={seed} onDone={onDone} h={h} />;
}

function Task({ M, task, seed, onDone, h = 290 }) {
  const q = useMemo(() => build(M, task, rng(seed * 7 + 3)), [M, task, seed]);
  const [ans, setAns] = useState(null);
  const done = (ok, detail) => { setAns({ ok, ...detail }); onDone?.(ok, detail); };
  if (!q) return <LoadError what="tình huống phù hợp" />;
  const p = { M, q, ans, done, h };
  return task === 'decide' ? <Decide {...p} /> : task === 'stop' ? <Stop {...p} /> : <Daily {...p} task={task} />;
}

function Decide({ M, q, ans, done, h }) {
  const { m, scale } = q, [out, setOut] = useState(false);
  const answer = (dir, why) => done(dir === m.dir, { dir, want: m.dir, why: m.why, said: why });
  const reasons = [['context', 'D1 không cho phép'], ['trigger', 'Chưa có nến kích hoạt'], ['room', 'Không đủ 2R tới vật cản'], ['pullback', 'Nhịp hồi chưa đủ sâu']];
  return (
    <>
      <TwoFrames M={M} j={m.j} k={m.k} scale={scale} m={m} reveal={!!ans} h={h} />
      {!ans && !out && (
        <div className="answers three" role="group" aria-label="Quyết định của bạn">
          <button type="button" className="btn a-long" onClick={() => answer(1)}>Long</button>
          <button type="button" className="btn a-short" onClick={() => answer(-1)}>Short</button>
          <button type="button" className="btn" onClick={() => setOut(true)}>Đứng ngoài</button>
        </div>
      )}
      {!ans && out && (
        <div className="answers" role="group" aria-label="Lý do đứng ngoài">
          <p>Vì sao đứng ngoài?</p>
          {reasons.map(([k, t]) => <button key={k} type="button" className="btn" onClick={() => answer(0, k)}>{t}</button>)}
          <button type="button" className="link-btn" onClick={() => setOut(false)}>Chọn lại</button>
        </div>
      )}
      {ans && (
        <Verdict ok={ans.ok} title={ans.ok ? `Đúng: ${DIR[m.dir].toLowerCase()}` : `Theo quy tắc: ${DIR[m.dir].toLowerCase()}`}>
          <p>{m.dir ? 'Cả năm điều kiện đều đạt.' : `${WHY[m.why]}. ${ans.dir ? 'Thiếu một điều kiện là đủ để không vào.' : ''}`}{ans.dir === 0 && m.dir === 0 && ans.said !== m.why ? ` Bạn đứng ngoài đúng, nhưng lý do là "${WHY[m.why].toLowerCase()}", không phải "${WHY[ans.said].toLowerCase()}".` : ''}</p>
          <Checks m={m} />
        </Verdict>
      )}
    </>
  );
}

function Stop({ M, q, ans, done, h }) {
  const { m, scale } = q, s = m.s, A = s.atr;
  const [p, setP] = useState((s.entry - s.dir * 0.35 * A) * scale);
  const buf = s.dir * (s.ext - p / scale) / A, dist = s.dir * (s.entry - p / scale) / A;
  function grade() {
    const ok = buf >= 0.15 && buf <= 0.6;
    done(ok, { buf });
  }
  const up = s.dir === 1;
  const extra = [{ id: 'entry', p: s.entry * scale, label: `Vào ${DIR[s.dir].toLowerCase()}`, tone: 'entry' }, { id: 'mine', p, label: 'Dừng lỗ của bạn', tone: 'stop', drag: !ans }];
  return (
    <>
      <TwoFrames M={M} j={m.j} k={m.k} scale={scale} m={m} reveal={!!ans} extra={extra} onLevel={(_, x) => setP(x)} h={h} />
      {!ans && <div className="answers"><p>Khoảng dừng lỗ đang là <strong className="num">{f(dist, 2)} ATR</strong></p><button type="button" className="btn primary" disabled={dist <= 0} onClick={grade}>Chấm vị trí dừng lỗ</button></div>}
      {ans && (
        <Verdict ok={ans.ok}>
          <p>{ans.ok ? `Dừng lỗ nằm ngoài ${up ? 'đáy' : 'đỉnh'} nhịp hồi ${f(buf, 2)} ATR, trong khoảng đệm 0,2–0,5 ATR.`
            : buf < 0 ? `Dừng lỗ nằm bên trong nhịp hồi, chưa qua ${up ? 'đáy' : 'đỉnh'}. Giá quay lại kiểm tra ${up ? 'đáy' : 'đỉnh'} là bạn bị loại dù ý tưởng chưa sai.`
              : buf < 0.15 ? `Dừng lỗ sát ${up ? 'đáy' : 'đỉnh'} nhịp hồi (${f(buf, 2)} ATR). Một râu nến bình thường cũng quét được. Chừa 0,2–0,5 ATR.`
                : `Dừng lỗ xa hơn mức cần thiết (${f(buf, 2)} ATR ngoài ${up ? 'đáy' : 'đỉnh'}). Ý tưởng đã sai từ trước đó, bạn chỉ mất thêm R:R.`}</p>
        </Verdict>
      )}
    </>
  );
}

function Daily({ M, q, ans, done, task, h }) {
  const { m, scale } = q, { k, s, ctx } = m;
  const w = useMemo(() => windowOf(M.d1, k, winOf(task), scale), [M, k, scale, task]);
  const A = useMemo(() => atr(M.d1.slice(0, k + 1), RULES.atr)[k], [M, k]);
  const close = M.d1[k].c * scale;
  const [picks, setPicks] = useState([]);
  const [lv, setLv] = useState({ flip: close, a: close + 1.2 * A * scale, b: close + 0.4 * A * scale });
  const truth = [...shiftPts(s.H, w.from, scale, 'Đỉnh'), ...shiftPts(s.L, w.from, scale, 'Đáy')];
  let ui = null, levels = [], zones = [], marks = ans ? truth : [], expl = null;

  if (task === 'trend') {
    ui = (
      <div className="answers three" role="group" aria-label="Nhãn cấu trúc D1">
        {[1, -1, 0].map(v => <button key={v} type="button" className="btn" onClick={() => done(v === s.label, { said: v, want: s.label })}>{LABEL[v]}</button>)}
      </div>
    );
    if (s.level && !s.broken) levels = ans ? [{ id: 'f', p: s.level * scale, label: 'Đóng qua đây là nhãn sai', tone: 'ink' }] : [];
    expl = <p>{trendText(s)}</p>;
  }
  if (task === 'flip') {
    const off = Math.abs(lv.flip / scale - s.level) / A;
    levels = [{ id: 'flip', p: lv.flip, label: 'Mức bạn chọn', tone: 'entry', drag: !ans }, ...(ans ? [{ id: 'f', p: s.level * scale, label: 'Mức đúng', tone: 'ink' }] : [])];
    ui = <div className="answers"><p>Nhãn hiện tại: <strong>{LABEL[s.label].toLowerCase()}</strong>. Kéo đường ngang tới mức mà nến D1 đóng qua thì nhãn hết đúng.</p><button type="button" className="btn primary" onClick={() => done(off <= 0.35, { off })}>Chấm</button></div>;
    expl = <p>{s.label === 1 ? 'Cấu trúc tăng hỏng khi một nến D1 đóng dưới đáy swing gần nhất, không phải dưới đáy thấp nhất trên màn hình và không phải khi râu nến chọc qua.' : 'Cấu trúc giảm hỏng khi một nến D1 đóng trên đỉnh swing gần nhất, không phải trên đỉnh cao nhất trên màn hình và không phải khi râu nến chọc qua.'}</p>;
  }
  if (task === 'swing') {
    const want = [...s.H, ...s.L].map(x => `${x.kind}${x.i - w.from}`), got = picks.map(x => x.kind + x.i), miss = want.filter(x => !got.includes(x));
    ui = <div className="answers"><p>Đã chọn <strong className="num">{picks.length}/4</strong>. Bấm lại vào một điểm để bỏ chọn.</p><button type="button" className="btn primary" disabled={picks.length !== 4} onClick={() => done(!miss.length, { miss: miss.length })}>Chấm bốn điểm</button></div>;
    expl = <p>{miss.length ? `Còn ${miss.length} điểm chưa đúng. ` : ''}Đỉnh swing có giá cao nhất cao hơn hẳn hai nến mỗi bên; đáy swing thì ngược lại. Hai nến cuối cùng chưa thể xác nhận vì chưa đủ nến bên phải.</p>;
  }
  if (task === 'zone') {
    const up = m.kind === 'H', z = checkZone(M, k, m.kind, lv.a / scale, lv.b / scale), best = zonesOf(M, k, m.kind)[0];
    levels = ans ? [] : [{ id: 'a', p: lv.a, label: 'Cạnh vùng', tone: 'entry', drag: true }, { id: 'b', p: lv.b, label: 'Cạnh vùng', tone: 'entry', drag: true }];
    zones = [{ a: lv.a, b: lv.b, tone: 'mine', label: ans ? 'Vùng của bạn' : '' }, ...(ans && !ans.ok ? [{ a: best.lo * scale, b: best.hi * scale, tone: 'zone', label: 'Một vùng đạt yêu cầu' }] : [])];
    marks = ans ? (ans.ok ? z.touches : best.pts).map((x, i) => ({ i: x.i - w.from, p: x.p * scale, label: String(i + 1), pos: x.kind === 'H' ? 'above' : 'below' })) : [];
    ui = <div className="answers"><p>Tìm một vùng có ít nhất 2 {up ? 'đỉnh' : 'đáy'} swing cùng dừng lại. Vùng đang dày <strong className="num">{f(z.widthAtr, 2)} ATR</strong>. Nhắm không quá 1; bài này chấm nới tới 1,5.</p><button type="button" className="btn primary" onClick={() => done(z.enough && z.narrow && !z.thin, { z: { t: z.touches.length, w: z.widthAtr } })}>Chấm vùng</button></div>;
    expl = <p>{z.enough && z.narrow && !z.thin ? `Vùng chứa ${z.touches.length} lần phản ứng, dày ${f(z.widthAtr, 2)} ATR.` : !z.narrow ? 'Vùng quá dày: vẽ rộng thì lúc nào giá cũng "ở trong vùng", không còn chỗ đặt dừng lỗ hợp lý.' : z.thin ? 'Vùng quá mỏng, gần như một đường. Giá hiếm khi dừng đúng một con số.' : `Chỉ có ${z.touches.length} ${up ? 'đỉnh' : 'đáy'} swing trong vùng, hoặc chúng quá gần nhau (dưới 5 nến) nên thật ra là một.`}</p>;
  }
  const emas = [{ v: M.e50D.slice(w.from, w.end + 1).map(x => x * scale), label: 'EMA 50', tone: 'a' }];
  return (
    <>
      <MarketChart tf="D1" candles={w.c} h={h + 30} emas={task === 'trend' ? emas : []} levels={levels} zones={zones} marks={marks} picked={ans ? [] : picks} fit={levels.map(l => l.p)}
        onLevel={(id, p) => setLv(o => ({ ...o, [id]: p }))}
        onTap={task === 'swing' && !ans ? x => setPicks(o => (o.some(y => y.i === x.i && y.kind === x.kind) ? o.filter(y => !(y.i === x.i && y.kind === x.kind)) : o.length < 4 ? [...o, x] : o)) : undefined} />
      {ans ? <Verdict ok={ans.ok} title={task === 'trend' ? (ans.ok ? `Đúng: ${LABEL[s.label].toLowerCase()}` : `Nhãn đúng: ${LABEL[s.label].toLowerCase()}`) : undefined}>{expl}{task === 'trend' && ctx.s.label !== 0 && <p>Giá đóng {price(ctx.close * scale)}, EMA 50 ở {price(ctx.ema * scale)}.</p>}</Verdict> : ui}
    </>
  );
}
