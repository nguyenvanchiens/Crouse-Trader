import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadLesson, useLoad } from '../lib/content.js';
import { answerReview, nextStep, reviews } from '../lib/progress.js';
import { pickDue } from '../lib/srs.js';
import { lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { newSeed } from '../lib/rng.js';
import { useTitle } from '../lib/ui.jsx';
import { Html, Loading, LoadError } from '../components/Visuals.jsx';
import { PartBody } from '../components/Exercise.jsx';
import { Question } from '../components/Quiz.jsx';

export default function Review() {
  useTitle('Ôn tập');
  const [keys] = useState(() => pickDue(reviews()).filter(k => lessonInfo(k.split(':')[0]))), [i, setI] = useState(0), [log, setLog] = useState([]);
  const seed = useMemo(newSeed, []);
  const load = useLoad(async () => Object.fromEntries(await Promise.all([...new Set(keys.map(k => k.split(':')[0]))].map(async id => [id, await loadLesson(id)]))), []);
  const [pick, setPick] = useState(), nx = nextStep();
  const answer = ok => { if (log[i] !== undefined) return; answerReview(keys[i], ok); setLog(o => { const n = [...o]; n[i] = ok; return n; }); };
  const wrong = keys.filter((_, k) => log[k] === false);
  let body;
  if (!keys.length) body = <div className="empty"><p>Chưa có mục nào tới hạn. Lịch ôn tự thêm hai câu sau mỗi bài kiểm tra.</p><Link className="btn primary" to={nx.url}>{nx.cta}</Link></div>;
  else if (load.status === 'loading') body = <Loading h={300} />;
  else if (load.status === 'error') body = <LoadError what="câu hỏi ôn" onRetry={load.retry} />;
  else if (i >= keys.length) body = (
    <div className="result ok"><h2>Ôn xong {keys.length} mục, nhớ đúng {log.filter(Boolean).length}</h2>
      {wrong.length ? <><p>Các mục quên sẽ quay lại sớm. Nên đọc lại:</p><ul>{[...new Set(wrong.map(k => k.split(':')[0]))].map(id => <li key={id}><Link to={lessonUrl(id)}>Bài {lessonNum(id)}: {lessonInfo(id).title}</Link></li>)}</ul></> : <p>Mục nhớ đúng sẽ quay lại sau khoảng nghỉ dài hơn.</p>}
      <div className="part-act"><Link className="btn primary" to={nx.url}>{nx.cta}</Link><Link className="btn" to="/luyen-tap">Về Luyện tập</Link></div></div>
  );
  else {
    const [id, kind, ref] = keys[i].split(':'), { data, ex } = load.value[id], q = kind === 'q' ? data.quiz[ref] : null, part = kind === 'x' ? ex?.parts.find(p => p.id === ref) : null;
    const done = log[i] !== undefined || (!q && !part);
    body = (
      <section className="part">
        <header><div><h3>{part ? part.title : 'Câu hỏi'}</h3><p className="crit">Mục {i + 1}/{keys.length}, từ <Link to={lessonUrl(id)}>bài {lessonNum(id)}</Link></p></div></header>
        <div className="part-body">
          {q && <Question q={q} seed={seed + i} picked={pick} onPick={o => { setPick(o); answer(o === q.answer); }} />}
          {part && <>{part.q && part.kind !== 'num' && <Html as="div" className="q-text" html={part.q} />}<PartBody key={keys[i]} part={part} support={0} passed onResult={answer} /></>}
          {!q && !part && <p>Mục này đã được thay trong bản cập nhật của khóa. Bỏ qua.</p>}
          {done && <div className="part-act"><button type="button" className="btn primary" onClick={() => { setPick(undefined); if (log[i] === undefined) answer(true); setI(i + 1); }}>{i + 1 < keys.length ? 'Mục tiếp' : 'Xem kết quả'}</button></div>}
        </div>
      </section>
    );
  }
  return <main id="main" className="wrap page work narrow"><header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>Ôn tập</h1><p>Lần trả lời đầu tiên quyết định lịch ôn, kể cả khi bạn sửa lại đúng sau đó.</p></header>{body}</main>;
}
