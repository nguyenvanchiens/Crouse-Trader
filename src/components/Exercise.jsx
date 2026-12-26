// Các loại bài tập. Mỗi loại tự chấm, giải thích vì sao sai và báo kết quả qua onResult(ok, { seen }).
// Dùng chung cho bài học, ôn tập và dự án. Định dạng dữ liệu: src/data/exercises/SCHEMA.md
import { useId, useMemo, useState } from 'react';
import { Html } from './Visuals.jsx';
import MarketChart from './MarketChart.jsx';
import ChartTask, { Verdict } from './ChartTask.jsx';
import { ICheck, IClose } from './Icons.jsx';
import { checkAsk, checkOrder, checkWrite, passText, scoreCase, sortNeed } from '../lib/exercise.js';
import { ema } from '../lib/market.js';
import { newSeed, rng } from '../lib/rng.js';
import { f } from '../lib/num.js';

const mixed = (list, seed) => rng(seed).shuffle(list);

export function AskField({ ask, value, onChange, res, disabled }) {
  const id = useId(), bad = res && res.state !== 'ok';
  return (
    <div className={`ask${res ? (bad ? ' no' : ' ok') : ''}`}>
      <label htmlFor={id}><Html html={ask.label} /></label>
      <span className="ask-in">
        <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} disabled={disabled} onChange={e => onChange(e.target.value)} aria-invalid={bad || undefined} aria-describedby={res ? `${id}-r` : undefined} />
        {ask.unit && <span className="unit">{ask.unit}</span>}
        {res && <span className="ask-i">{bad ? <IClose /> : <ICheck />}</span>}
      </span>
      {res && <p id={`${id}-r`} className="ask-r">{res.state === 'ok' ? 'Đúng.' : res.state === 'empty' ? 'Chưa điền số.' : <Html html={res.why} />}</p>}
    </div>
  );
}
export function Given({ rows }) {
  return <dl className="given">{rows.map(([k, v], i) => <div key={i}><Html as="dt" html={k} /><Html as="dd" html={v} /></div>)}</dl>;
}
export function QChart({ chart }) {
  const c = chart.candles, cl = c.map(b => b.c);
  return <MarketChart candles={c} h={250} levels={(chart.levels || []).map((l, i) => ({ id: i, ...l }))} fit={(chart.levels || []).map(l => l.p)} emas={(chart.ema || []).map((n, i) => ({ v: ema(cl, n), label: `EMA ${n}`, tone: i ? 'b' : 'a' }))} />;
}
export const Steps = ({ steps }) => <ol className="solve">{steps.map((s, i) => <Html as="li" key={i} html={s} />)}</ol>;

function Num({ part, support, onResult, passed }) {
  const [seed, setSeed] = useState(newSeed);
  const d = useMemo(() => part.make(rng(seed)), [part, seed]);
  const sample = useMemo(() => (support >= 3 ? part.make(rng(77)) : null), [part, support]);
  const [vals, setVals] = useState({}), [res, setRes] = useState(null), [hint, setHint] = useState(0), [miss, setMiss] = useState(0), [seen, setSeen] = useState(false);
  const done = res && d.asks.every(a => res[a.id].state === 'ok');
  function again() { setSeed(newSeed()); setVals({}); setRes(null); setHint(0); setMiss(0); setSeen(false); }
  function submit(e) {
    e.preventDefault();
    const r = Object.fromEntries(d.asks.map(a => [a.id, checkAsk(a, vals[a.id])]));
    setRes(r);
    if (Object.values(r).some(x => x.state === 'empty')) return;
    const ok = Object.values(r).every(x => x.state === 'ok');
    if (!ok) setMiss(m => m + 1);
    onResult(ok && !seen, { seen });
  }
  const canHint = d.hints?.length > hint && (support >= 2 || (support === 1 && miss > 0));
  return (
    <form onSubmit={submit} noValidate>
      {sample && !passed && (
        <details className="sample"><summary>Xem một đề tương tự đã giải</summary><Html as="div" className="q-text" html={sample.q} />{sample.given && <Given rows={sample.given} />}<Steps steps={sample.steps} /></details>
      )}
      <Html as="div" className="q-text" html={d.q} />
      {d.given && <Given rows={d.given} />}
      {d.chart && <QChart chart={d.chart} />}
      <div className={`asks n${Math.min(3, d.asks.length)}`}>
        {d.asks.map(a => <AskField key={a.id} ask={a} value={vals[a.id] || ''} res={res?.[a.id]} disabled={done || seen} onChange={v => { setVals(o => ({ ...o, [a.id]: v })); if (res) setRes(null); }} />)}
      </div>
      {hint > 0 && <ol className="hints">{d.hints.slice(0, hint).map((h, i) => <Html as="li" key={i} html={h} />)}</ol>}
      {done && <Verdict ok title="Đúng cả rồi"><Steps steps={d.steps} /></Verdict>}
      {seen && !done && <div className="solution"><strong>Lời giải đề này</strong><Steps steps={d.steps} /><p>Đề đã xem lời giải không được tính đạt. Làm một đề khác với số mới.</p></div>}
      <div className="part-act">
        {!done && !seen && <button className="btn primary" type="submit">Chấm bài</button>}
        {(done || seen) && <button className={`btn${seen ? ' primary' : ''}`} type="button" onClick={again}>{done ? 'Luyện thêm một đề' : 'Làm đề khác'}</button>}
        {!done && !seen && canHint && <button className="btn" type="button" onClick={() => setHint(h => h + 1)}>{hint ? 'Gợi ý tiếp' : 'Xem gợi ý'}</button>}
        {!done && !seen && miss >= (support >= 2 ? 1 : 2) && <button className="link-btn" type="button" onClick={() => setSeen(true)}>Xem lời giải</button>}
      </div>
    </form>
  );
}

function Sort({ part, onResult }) {
  const [seed, setSeed] = useState(newSeed), items = useMemo(() => mixed(part.items.map((x, i) => ({ ...x, i })), seed), [part, seed]);
  const [a, setA] = useState({}), [graded, setG] = useState(false);
  const good = items.filter(x => a[x.i] === x.g).length, ok = good >= sortNeed(part), full = Object.keys(a).length === items.length;
  const name = Object.fromEntries(part.groups);
  return (
    <div>
      <ul className="sort">
        {items.map(x => {
          const right = a[x.i] === x.g;
          return (
            <li key={x.i} className={graded ? (right ? 'ok' : 'no') : ''}>
              <Html as="p" html={x.t} />
              <div className="seg" role="group" aria-label="Chọn nhóm">
                {part.groups.map(([k, t]) => <button key={k} type="button" disabled={graded} aria-pressed={a[x.i] === k} onClick={() => setA(o => ({ ...o, [x.i]: k }))}>{t}</button>)}
              </div>
              {graded && <p className="why">{right ? <ICheck /> : <IClose />}<span>{!right && <strong>{name[x.g]}. </strong>}<Html html={x.why} /></span></p>}
            </li>
          );
        })}
      </ul>
      {graded && <Verdict ok={ok} title={`Đúng ${good}/${items.length}`}>{!ok && <p>Cần ít nhất {sortNeed(part)}. Đọc lời giải thích ở các mục sai rồi xếp lại.</p>}</Verdict>}
      <div className="part-act">
        {!graded ? <button type="button" className="btn primary" disabled={!full} onClick={() => { setG(true); onResult(ok, {}); }}>{full ? 'Chấm bài' : `Còn ${items.length - Object.keys(a).length} mục chưa xếp`}</button>
          : <button type="button" className={`btn${ok ? '' : ' primary'}`} onClick={() => { setSeed(newSeed()); setA({}); setG(false); }}>Xếp lại từ đầu</button>}
      </div>
    </div>
  );
}

function Order({ part, onResult }) {
  const [seed] = useState(newSeed), items = useMemo(() => mixed(part.items, seed), [part, seed]);
  const [ids, setIds] = useState([]), [bad, setBad] = useState(null);
  const by = Object.fromEntries(part.items.map(x => [x.id, x.t])), rest = items.filter(x => !ids.includes(x.id)), ok = bad && !bad.length;
  const wrong = new Set((bad || []).flatMap(b => [b.a, b.b]));
  const move = (i, d) => { const n = [...ids]; [n[i], n[i + d]] = [n[i + d], n[i]]; setIds(n); setBad(null); };
  return (
    <div>
      {rest.length > 0 && <><p className="mini">Bấm từng việc theo thứ tự phải làm.</p><div className="pool">{rest.map(x => <button key={x.id} type="button" className="btn" onClick={() => setIds(o => [...o, x.id])}><Html html={x.t} /></button>)}</div></>}
      {ids.length > 0 && (
        <ol className="ordered">
          {ids.map((id, i) => (
            <li key={id} className={bad ? (wrong.has(id) ? 'no' : 'ok') : ''}>
              <Html html={by[id]} />
              {!ok && <span className="mv"><button type="button" aria-label="Đưa lên một bậc" disabled={!i} onClick={() => move(i, -1)}>↑</button><button type="button" aria-label="Đưa xuống một bậc" disabled={i === ids.length - 1} onClick={() => move(i, 1)}>↓</button></span>}
            </li>
          ))}
        </ol>
      )}
      {bad && <Verdict ok={ok} title={ok ? 'Đúng thứ tự' : `${bad.length} chỗ sai trước sau`}>{!ok && <ul>{bad.map(b => <Html as="li" key={b.a + b.b} html={b.why} />)}</ul>}</Verdict>}
      <div className="part-act">
        {!ok && <button type="button" className="btn primary" disabled={rest.length > 0} onClick={() => { const b = checkOrder(part, ids); setBad(b); onResult(!b.length, {}); }}>{rest.length ? `Còn ${rest.length} việc` : 'Chấm thứ tự'}</button>}
        {ids.length > 0 && <button type="button" className="link-btn" onClick={() => { setIds([]); setBad(null); }}>Xếp lại từ đầu</button>}
      </div>
    </div>
  );
}

function Pick({ part, onResult }) {
  const [seed, setSeed] = useState(newSeed), items = useMemo(() => mixed(part.items.map((x, i) => ({ ...x, i })), seed), [part, seed]);
  const [on, setOn] = useState({}), [graded, setG] = useState(false), [miss, setMiss] = useState(0), [seen, setSeen] = useState(false);
  const extra = items.filter(x => on[x.i] && !x.ok).length, left = items.filter(x => !on[x.i] && x.ok).length, ok = !extra && !left, all = (graded && ok) || seen;
  return (
    <div>
      <ul className="picks">
        {items.map(x => {
          const show = all || (graded && on[x.i]), right = seen ? !!x.ok : !!on[x.i] === !!x.ok;
          return (
            <li key={x.i} className={show ? (seen ? (x.ok ? 'ok' : '') : right ? 'ok' : 'no') : ''}>
              <label><input type="checkbox" checked={!!on[x.i]} disabled={all} onChange={() => { setOn(o => ({ ...o, [x.i]: !o[x.i] })); setG(false); }} /><Html html={x.t} /></label>
              {show && <p className="why">{x.ok ? <ICheck /> : <IClose />}<span><strong>{x.ok ? 'Phải chọn. ' : 'Không chọn. '}</strong><Html html={x.why} /></span></p>}
            </li>
          );
        })}
      </ul>
      {graded && !seen && <Verdict ok={ok} title={ok ? 'Chọn đúng và đủ' : 'Chưa đủ'}>{!ok && <p>{extra ? `Chọn thừa ${extra} dòng, xem giải thích ngay dưới dòng đó. ` : ''}{left ? `Còn thiếu ${left} dòng.` : ''}</p>}</Verdict>}
      <div className="part-act">
        {!all && <button type="button" className="btn primary" disabled={!Object.values(on).some(Boolean)} onClick={() => { setG(true); if (!ok) setMiss(m => m + 1); onResult(ok, {}); }}>Chấm bài</button>}
        {!all && miss >= 2 && <button type="button" className="link-btn" onClick={() => setSeen(true)}>Xem đáp án</button>}
        {all && <button type="button" className={`btn${seen ? ' primary' : ''}`} onClick={() => { setSeed(newSeed()); setOn({}); setG(false); setSeen(false); setMiss(0); }}>Làm lại</button>}
      </div>
    </div>
  );
}

function Case({ part, onResult }) {
  const [round, setRound] = useState(newSeed), [picks, setPicks] = useState([]), [at, setAt] = useState(0);
  const steps = useMemo(() => part.steps.map((s, i) => ({ s: s.s, opts: mixed(s.opts.map((o, k) => ({ ...o, k })), round + i) })), [part, round]);
  const cur = steps[at], p = picks[at], chosen = p === undefined ? null : part.steps[at].opts[p], end = at === steps.length - 1;
  const [fin, setFin] = useState(null);
  function choose(k) {
    const n = [...picks]; n[at] = k; setPicks(n);
    if (part.steps[at].opts[k].fatal || end) { const r = scoreCase(part, n); setFin(r); onResult(r.pass, {}); }
  }
  return (
    <div>
      {part.intro && <Html as="p" className="case-intro" html={part.intro} />}
      <p className="mini">Bước {at + 1}/{steps.length}</p>
      <Html as="p" className="case-s" html={cur.s} />
      <div className="opts">
        {cur.opts.map(o => (
          <button key={o.k} type="button" className={`opt${chosen ? (o.k === p ? (o.good ? ' ok' : ' no') : o.good && !chosen.good ? ' was' : '') : ''}`} disabled={!!chosen} onClick={() => choose(o.k)}><Html html={o.t} /></button>
        ))}
      </div>
      {chosen && <Verdict ok={!!chosen.good} title={chosen.good ? 'Nên làm vậy' : chosen.fatal ? 'Phương án này làm mất tiền hoặc tài khoản' : 'Chưa phải cách tốt nhất'}><Html as="p" html={chosen.why} /></Verdict>}
      {fin && <p className={`case-end ${fin.pass ? 'ok' : 'no'}`}><strong>{fin.pass ? `Đạt: ${fin.good}/${steps.length} bước đúng.` : fin.fatal ? 'Chưa đạt vì có một lựa chọn chí mạng.' : `Chưa đạt: đúng ${fin.good}, cần ${part.need ?? steps.length}.`}</strong></p>}
      <div className="part-act">
        {chosen && !fin && <button type="button" className="btn primary" onClick={() => setAt(at + 1)}>Bước tiếp</button>}
        {fin && <button type="button" className={`btn${fin.pass ? '' : ' primary'}`} onClick={() => { setPicks([]); setAt(0); setFin(null); setRound(newSeed()); }}>Làm lại từ đầu</button>}
      </div>
    </div>
  );
}

function ChartSet({ part, onResult }) {
  const [base, setBase] = useState(newSeed), [log, setLog] = useState([]), [i, setI] = useState(0);
  const ans = log[i] !== undefined, end = log.length === part.n, good = log.filter(Boolean).length, fin = end && i === part.n - 1;
  function done(ok) {
    const n = [...log, ok]; setLog(n);
    if (n.length === part.n) onResult(n.filter(Boolean).length >= part.need, {});
  }
  return (
    <div>
      <p className="dots" aria-label={`Biểu đồ ${i + 1}/${part.n}, đúng ${good}`}>
        {Array.from({ length: part.n }, (_, k) => <i key={k} className={log[k] === undefined ? (k === i ? 'cur' : '') : log[k] ? 'ok' : 'no'} />)}
        <span>Biểu đồ {i + 1}/{part.n}, đúng {good}</span>
      </p>
      <ChartTask key={base + i} task={part.task} seed={base + i * 17} onDone={done} />
      {fin && <p className={`case-end ${good >= part.need ? 'ok' : 'no'}`}><strong>{good >= part.need ? `Đạt: đúng ${good}/${part.n}.` : `Chưa đạt: đúng ${good}, cần ${part.need}. Lượt sau là các biểu đồ khác.`}</strong></p>}
      <div className="part-act">
        {ans && !end && <button type="button" className="btn primary" onClick={() => setI(i + 1)}>Biểu đồ tiếp</button>}
        {fin && <button type="button" className={`btn${good >= part.need ? '' : ' primary'}`} onClick={() => { setBase(newSeed()); setLog([]); setI(0); }}>Làm lượt mới</button>}
      </div>
    </div>
  );
}

function Write({ part, onResult, draft, onDraft }) {
  const [vals, setVals] = useState(() => draft?.v || {}), [err, setErr] = useState(null), [self, setSelf] = useState(() => draft?.s || []);
  const clean = err && Object.values(err).every(e => !e.length), all = part.self.every((_, i) => self[i]);
  const save = (v, s) => onDraft?.({ v, s });
  const id = useId();
  return (
    <div>
      {part.fields.map(fd => (
        <div className={`wfield${err ? (err[fd.id].length ? ' no' : ' ok') : ''}`} key={fd.id}>
          <label htmlFor={id + fd.id}><Html html={fd.label} /></label>
          <textarea id={id + fd.id} rows={fd.rows || 2} placeholder={fd.ph} value={vals[fd.id] || ''} aria-invalid={(err && err[fd.id].length > 0) || undefined}
            onChange={e => { const v = { ...vals, [fd.id]: e.target.value }; setVals(v); setErr(null); save(v, self); }} />
          {err && err[fd.id].length > 0 && <ul className="ferr">{err[fd.id].map(m => <li key={m}>{m}</li>)}</ul>}
        </div>
      ))}
      {!clean && <div className="part-act"><button type="button" className="btn primary" onClick={() => setErr(checkWrite(part, vals))}>Soát bài viết</button></div>}
      {clean && (
        <div className="self">
          <p><strong>Máy chỉ soát được độ dài, con số và từ mơ hồ.</strong> Nội dung đúng hay chưa thì bạn tự chấm. So với bản mẫu rồi đánh dấu từng tiêu chí.</p>
          <details open><summary>Bản mẫu đạt yêu cầu</summary><Html as="div" className="model" html={part.model} /></details>
          <ul className="picks">{part.self.map((s, i) => <li key={i}><label><input type="checkbox" checked={!!self[i]} onChange={() => { const n = part.self.map((_, k) => (k === i ? !self[k] : !!self[k])); setSelf(n); save(vals, n); }} /><Html html={s} /></label></li>)}</ul>
          <div className="part-act"><button type="button" className="btn primary" disabled={!all} onClick={() => onResult(true, {})}>{all ? 'Nộp bài viết' : 'Đánh dấu đủ tiêu chí để nộp'}</button></div>
        </div>
      )}
    </div>
  );
}

const BODY = { num: Num, sort: Sort, order: Order, pick: Pick, case: Case, chart: ChartSet, write: Write };
export const PartBody = props => { const B = BODY[props.part.kind]; return <B {...props} />; };

// Một phần bài tập có khung, tiêu chí đạt và trạng thái
export default function Part({ part, no, total, support = 0, state, onResult, draft, onDraft }) {
  const ok = !!state?.ok, [open, setOpen] = useState(!ok);
  return (
    <section className={`part${ok ? ' passed' : ''}`} aria-label={part.title}>
      <header>
        <div><h3>{total > 1 ? `Phần ${no}. ` : ''}{part.title}</h3><p className="crit">{passText(part)}</p></div>
        {ok && <span className="state ok"><ICheck />Đạt</span>}
        {!ok && state?.n > 0 && <span className="state">Đã thử {f(state.n)} lần</span>}
      </header>
      {ok && !open ? <div className="part-act"><button type="button" className="btn" onClick={() => setOpen(true)}>Luyện lại phần này</button></div> : (
        <div className="part-body">
          {part.q && part.kind !== 'num' && <Html as="div" className="q-text" html={part.q} />}
          <PartBody part={part} support={support} passed={ok} onResult={onResult} draft={draft} onDraft={onDraft} />
        </div>
      )}
    </section>
  );
}
