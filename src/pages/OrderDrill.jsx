import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AskField, Given, Steps } from '../components/Exercise.jsx';
import { Verdict } from '../components/ChartTask.jsx';
import { checkAsk } from '../lib/exercise.js';
import { orderAsks, orderCase, orderGiven, orderSteps, VERDICTS, VWHY } from '../lib/orderDrill.js';
import { drills, saveDrill, skills } from '../lib/progress.js';
import { useStore } from '../lib/store.js';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { newSeed, rng } from '../lib/rng.js';
import { useTitle } from '../lib/ui.jsx';

const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// Một phiếu tính lệnh. onDone(ok, giây) gọi một lần.
export function OrderSheet({ seed, onDone, timed = true }) {
  const c = useMemo(() => orderCase(rng(seed)), [seed]), asks = useMemo(() => orderAsks(c), [c]);
  const [vals, setVals] = useState({}), [v, setV] = useState(null), [res, setRes] = useState(null), [t, setT] = useState(0), t0 = useRef(Date.now());
  useEffect(() => { if (!timed || res) return; const i = setInterval(() => setT((Date.now() - t0.current) / 1000), 500); return () => clearInterval(i); }, [timed, res]);
  const full = asks.every(a => (vals[a.id] || '').trim()) && v, ok = res && Object.values(res).every(x => x.state === 'ok') && v === c.want;
  function submit(e) {
    e.preventDefault();
    if (!full || res) return;
    const r = Object.fromEntries(asks.map(a => [a.id, checkAsk(a, vals[a.id])])), sec = (Date.now() - t0.current) / 1000;
    setRes(r); setT(sec);
    onDone(Object.values(r).every(x => x.state === 'ok') && v === c.want, sec);
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="sheet-h"><p>Đặt dừng lỗ cách {c.up ? 'đáy' : 'đỉnh'} nhịp hồi 0,3 ATR, tính cả phí hai chiều.</p>{timed && <span className={`clock num${t > 180 ? ' late' : ''}`} role="timer">{mmss(t)}</span>}</div>
      <Given rows={orderGiven(c)} />
      <div className="asks n2">{asks.map(a => <AskField key={a.id} ask={a} value={vals[a.id] || ''} res={res?.[a.id]} disabled={!!res} onChange={x => setVals(o => ({ ...o, [a.id]: x }))} />)}</div>
      <fieldset className="q"><legend>Quyết định</legend><div className="opts">{VERDICTS.map(([k, n]) => <button key={k} type="button" disabled={!!res} aria-pressed={v === k} className={`opt${res ? (k === c.want ? ' ok' : k === v ? ' no' : '') : v === k ? ' sel' : ''}`} onClick={() => setV(k)}>{n}</button>)}</div></fieldset>
      {!res && <div className="part-act"><button className="btn primary" type="submit" disabled={!full}>{full ? 'Chấm phiếu lệnh' : 'Điền đủ các ô để chấm'}</button></div>}
      {res && <Verdict ok={ok} title={ok ? `Đúng cả sáu mục${timed ? ` trong ${mmss(t)}` : ''}` : 'Phiếu lệnh chưa đạt'}>{timed && ok && t > 180 && <p>Đúng nhưng quá 3 phút, chưa tính vào chuỗi. Lập sẵn thứ tự: dừng lỗ, 1R, khối lượng, rồi mới tới đòn bẩy.</p>}<p>{VWHY[c.want]}</p><Steps steps={orderSteps(c)} /></Verdict>}
    </form>
  );
}

export default function OrderDrill() {
  useStore();
  useTitle('Tính trọn một lệnh');
  const [seed, setSeed] = useState(newSeed), [done, setDone] = useState(false), k = skills()[1], x = drills('order').slice(-5);
  return (
    <main id="main" className="wrap page work narrow">
      <header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>Tính trọn một lệnh</h1><p>Dùng máy tính cầm tay, không mở công cụ tính của trang. Cách làm ở <Link to={lessonUrl('c6-b1')}>bài {lessonNum('c6-b1')}</Link> và <Link to={lessonUrl('c5-b3')}>bài {lessonNum('c5-b3')}</Link>.</p></header>
      <div className="score"><p className="dots" role="img" aria-label={k.text}>{Array.from({ length: 5 }, (_, i) => <i key={i} className={x[i] ? (x[i].ok && x[i].t <= 180 ? 'ok' : 'no') : ''} />)}</p><p>{k.text}. Cần 5 đề đúng liên tiếp, mỗi đề không quá 3 phút.</p></div>
      <section className="part"><div className="part-body">
        <OrderSheet key={seed} seed={seed} onDone={(ok, t) => { saveDrill('order', { ok, t: Math.round(t) }); setDone(true); }} />
        {done && <div className="part-act"><button type="button" className="btn primary" onClick={() => { setSeed(newSeed()); setDone(false); window.scrollTo(0, 0); }}>Đề tiếp</button></div>}
      </div></section>
    </main>
  );
}
