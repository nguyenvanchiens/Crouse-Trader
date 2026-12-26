import { useMemo, useState } from 'react';
import { Html } from './Visuals.jsx';
import { ICheck, IClose } from './Icons.jsx';
import { newSeed, rng } from '../lib/rng.js';
import { QUIZ_PASS } from '../lib/progress.js';

// Một câu hỏi: lựa chọn đã xáo, chọn xong chấm ngay và giải thích
export function Question({ q, no, seed, picked, onPick, exam }) {
  const opts = useMemo(() => rng(seed).shuffle(q.options.map((t, i) => ({ t, i }))), [q, seed]);
  const done = picked !== undefined && !exam;
  return (
    <fieldset className="q">
      <legend>{no && <span className="qn">Câu {no}</span>}<Html html={q.q} /></legend>
      <div className="opts">
        {opts.map(o => (
          <button key={o.i} type="button" disabled={done} aria-pressed={picked === o.i} className={`opt${done ? (o.i === q.answer ? ' ok' : o.i === picked ? ' no' : '') : picked === o.i ? ' sel' : ''}`} onClick={() => onPick(o.i)}>
            <Html html={o.t} />{done && o.i === q.answer && <ICheck />}{done && o.i === picked && o.i !== q.answer && <IClose />}
          </button>
        ))}
      </div>
      {done && <div className="explain" role="status"><strong>{picked === q.answer ? 'Đúng.' : 'Chưa đúng.'}</strong> <Html html={q.explain || ''} /></div>}
    </fieldset>
  );
}

// Bài kiểm tra: từ 75% là đạt, làm lại thì thứ tự câu và lựa chọn đều đổi
export default function Quiz({ quiz, onFinish, onReread, next }) {
  const [seed, setSeed] = useState(newSeed), [picks, setPicks] = useState({});
  const order = useMemo(() => rng(seed).shuffle(quiz.map((_, i) => i)), [quiz, seed]);
  const need = Math.ceil(quiz.length * QUIZ_PASS), n = Object.keys(picks).length, good = quiz.filter((q, i) => picks[i] === q.answer).length, fin = n === quiz.length, ok = good >= need;
  function pick(i, o) {
    const p = { ...picks, [i]: o };
    setPicks(p);
    if (Object.keys(p).length === quiz.length) onFinish(quiz.map((q, k) => p[k] === q.answer));
  }
  return (
    <div className="quiz">
      {order.map((i, k) => <Question key={`${seed}-${i}`} q={quiz[i]} no={k + 1} seed={seed + i} picked={picks[i]} onPick={o => pick(i, o)} />)}
      {fin && (
        <div className={`result ${ok ? 'ok' : 'no'}`} role="status">
          <h3>{ok ? <ICheck /> : <IClose />}{good}/{quiz.length} câu đúng, {ok ? 'đạt' : `cần ít nhất ${need}`}</h3>
          <p>{ok ? (good === quiz.length ? 'Hai câu trong bài sẽ quay lại ở phần ôn tập sau vài ngày để kiểm tra bạn còn nhớ.' : 'Câu làm sai sẽ quay lại ở phần ôn tập.') : 'Đọc lại phần liên quan tới câu sai rồi làm lại. Thứ tự câu và lựa chọn sẽ đổi.'}</p>
          <div className="part-act">
            {!ok && <button type="button" className="btn primary" onClick={() => { setPicks({}); setSeed(newSeed()); }}>Làm lại bài kiểm tra</button>}
            {!ok && <button type="button" className="btn" onClick={onReread}>Đọc lại bài</button>}
            {ok && next}
          </div>
        </div>
      )}
    </div>
  );
}
