import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CALC, SCENARIOS } from '../data/exam.js';
import ChartTask, { Verdict } from '../components/ChartTask.jsx';
import { AskField, Steps } from '../components/Exercise.jsx';
import { Question } from '../components/Quiz.jsx';
import { checkAsk } from '../lib/exercise.js';
import { C, lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { examLog, moduleState, saveExam } from '../lib/progress.js';
import { read, useStore, write } from '../lib/store.js';
import { newSeed, rng } from '../lib/rng.js';
import { useTitle } from '../lib/ui.jsx';

const N = 10, SECT = [['Biểu đồ', 'Long, short hay đứng ngoài'], ['Tính toán', 'Một lần nộp, sai lệch cho phép khoảng 1%'], ['Tình huống', 'Chọn cách xử lý đúng nhất']];
const CALC_AT = ['c6-b1', 'c6-b2', 'c5-b3', 'c5-b4', 'c6-b3', 'c6-b3', 'c6-b2', 'c7-b2', 'c4-b1', 'c5-b2', 'c5-b12', 'c6-b5', 'c5-b7'];

function Calc({ d, onDone }) {
  const [v, setV] = useState(''), [res, setRes] = useState(null);
  function submit(e) { e.preventDefault(); if (res || !v.trim()) return; const r = checkAsk(d.ask, v); if (r.state === 'empty') return; setRes(r); onDone(r.state === 'ok'); }
  return <form onSubmit={submit} noValidate><p className="q-text">{d.q}</p><div className="asks"><AskField ask={{ ...d.ask }} value={v} onChange={setV} res={res} disabled={!!res} /></div>{!res ? <div className="part-act"><button type="submit" className="btn primary" disabled={!v.trim()}>Nộp câu này</button></div> : <Verdict ok={res.state === 'ok'}><Steps steps={d.steps} /></Verdict>}</form>;
}

export default function Exam() {
  useStore();
  useTitle('Bài thi cuối khóa');
  const cur = read('exam', {}).cur || null, log = examLog(), lastTry = log.at(-1);
  const setCur = c => write('exam', { ...read('exam', {}), cur: c });
  const [view, setView] = useState(null), [pick, setPick] = useState();
  const paper = useMemo(() => {
    if (!cur) return null;
    const r = rng(cur.seed), ci = r.shuffle(CALC.map((_, i) => i)).slice(0, N), si = r.shuffle(SCENARIOS.map((_, i) => i)).slice(0, N);
    return { calc: ci.map((i, k) => ({ ...CALC[i](rng(cur.seed + 31 * (k + 1))), topic: CALC_AT[i] })), scen: si.map(i => SCENARIOS[i]) };
  }, [cur?.seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const open = C.filter(m => !moduleState(m).done);

  function grade(a) {
    const s = [0, 1, 2].map(k => a.slice(k * N, k * N + N).filter(Boolean).length), tot = s.reduce((x, y) => x + y, 0), pass = tot >= 24 && s.every(x => x >= 7);
    const miss = a.map((ok, i) => (ok ? null : i < N ? 'c5-b5' : i < 2 * N ? paper.calc[i - N].topic : paper.scen[i - 2 * N].topic)).filter(Boolean);
    saveExam({ s, tot, pass, miss: [...new Set(miss)] });
    setCur(null); setView(null);
  }
  if (!cur) return (
    <main id="main" className="wrap page work narrow">
      <header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>Bài thi cuối khóa</h1><p>30 câu, khoảng 40 phút: 10 biểu đồ, 10 tính toán, 10 tình huống. Đạt khi đúng từ 24 câu và không phần nào dưới 7.</p></header>
      {lastTry && (
        <section className={`result ${lastTry.pass ? 'ok' : 'no'}`}><h2>{lastTry.tot}/30, {lastTry.pass ? 'đạt' : 'chưa đạt'}</h2>
          <table className="plain"><tbody>{SECT.map(([t], k) => <tr key={t}><th scope="row">{t}</th><td className="num">{lastTry.s[k]}/10</td><td>{lastTry.s[k] < 7 ? 'Dưới mức 7' : 'Qua'}</td></tr>)}</tbody></table>
          {lastTry.miss?.length > 0 && <><p>Các bài nên xem lại:</p><ul>{lastTry.miss.map(id => <li key={id}><Link to={lessonUrl(id)}>Bài {lessonNum(id)}: {lessonInfo(id).title}</Link></li>)}</ul></>}</section>
      )}
      <section className="part"><div className="part-body">
        <ul className="plain-list"><li>Mỗi câu nộp một lần, biết đúng sai ngay.</li><li>Dùng máy tính cầm tay, không mở bài học hay công cụ.</li><li>Đóng trang giữa chừng thì vào lại vẫn tiếp tục đúng câu đang làm.</li><li>Lần thi sau là đề khác.</li></ul>
        {open.length > 0 && <p className="callout note">Còn {open.length} module chưa xong. Bạn vẫn thi được để biết mình ở đâu, nhưng nên học xong trước.</p>}
        <div className="part-act"><button type="button" className="btn primary" onClick={() => setCur({ seed: newSeed(), a: [] })}>{lastTry ? 'Thi lại với đề mới' : 'Bắt đầu thi'}</button></div>
      </div></section>
    </main>
  );
  const a = cur.a, i = Math.min(view ?? a.length, 29), k = Math.floor(i / N), at = i % N, answered = i < a.length;
  const done = ok => { setView(i); setCur({ ...cur, a: [...a, !!ok] }); };
  return (
    <main id="main" className="wrap page work">
      <header className="page-h"><h1>{SECT[k][0]}, câu {at + 1}/10</h1><p>{SECT[k][1]}. Câu {i + 1}/30, đúng {a.filter(Boolean).length}.</p>
        <p className="dots" role="img" aria-label={`Đã làm ${a.length} trong 30 câu`}>{Array.from({ length: 30 }, (_, n) => <i key={n} className={a[n] === undefined ? (n === i ? 'cur' : '') : a[n] ? 'ok' : 'no'} />)}</p></header>
      <section className="part"><div className="part-body">
        {k === 0 && <ChartTask key={i} task="decide" seed={cur.seed + i * 101} onDone={done} />}
        {k === 1 && <Calc key={i} d={paper.calc[at]} onDone={done} />}
        {k === 2 && <Question key={i} q={paper.scen[at]} seed={cur.seed + i} picked={pick} onPick={o => { setPick(o); done(o === paper.scen[at].answer); }} />}
        {answered && <div className="part-act"><button type="button" className="btn primary" onClick={() => { setPick(undefined); if (a.length === 30) grade(a); else setView(null); }}>{a.length === 30 ? 'Xem kết quả' : 'Câu tiếp'}</button></div>}
      </div></section>
    </main>
  );
}
