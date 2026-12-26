import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { C, flat, lessonInfo, lessonNum, lessonUrl, ytEmbed, ytThumb, ytWatch } from '../lib/course.js';
import { loadLesson, preload, useLoad } from '../lib/content.js';
import { notes, prefs, useStore } from '../lib/store.js';
import { last, lessonState, markRead, moduleState, nextStep, partDraft, partState, savePart, savePartDraft, saveQuiz } from '../lib/progress.js';
import { supportOf } from '../lib/exercise.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import { Html, Loading, LoadError } from '../components/Visuals.jsx';
import { Brand, SaveWarning, ThemeToggle } from '../components/Layout.jsx';
import LessonBlocks from '../components/LessonBlocks.jsx';
import Part from '../components/Exercise.jsx';
import Quiz from '../components/Quiz.jsx';
import { ICheck, IClose, IMenu, IPlay, IText } from '../components/Icons.jsx';

const STEPS = [['bai-hoc', 'Đọc'], ['bai-tap', 'Bài tập'], ['kiem-tra', 'Kiểm tra']];
const SIDE = [['nguon', 'Nguồn'], ['ghi-chu', 'Ghi chú']];

function Video({ v }) {
  const [on, setOn] = useState(false);
  return (
    <figure className="video">
      <div className="v-frame">
        {on ? <iframe src={ytEmbed(v.id)} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          : <button type="button" aria-label={`Phát video: ${v.title}`} onClick={() => setOn(true)}><img src={ytThumb(v.id)} alt="" loading="lazy" /><span className="play"><IPlay /></span></button>}
      </div>
      <figcaption>Video xem thêm, không bắt buộc: {v.title}, kênh {v.channel}{v.lang === 'vi' ? '' : ', tiếng Anh, có thể bật phụ đề tự động'}. <a href={ytWatch(v.id)} target="_blank" rel="noopener">Mở trên YouTube</a></figcaption>
    </figure>
  );
}

export function StateIcon({ id }) {
  const s = lessonState(id), t = s.passed ? 'đã đạt' : s.started ? 'đang học' : 'chưa học';
  return <span className={`si ${s.passed ? 'ok' : s.started ? 'mid' : ''}`} role="img" aria-label={t}>{s.passed && <ICheck />}</span>;
}

function Sidebar({ info, open, onClose }) {
  const cur = useRef(null), [mods, setMods] = useState(() => new Set([info.track.id]));
  useEffect(() => { setMods(s => new Set(s).add(info.track.id)); }, [info.track.id]);
  useEffect(() => { if (open) { cur.current?.scrollIntoView({ block: 'center' }); cur.current?.querySelector('a')?.focus({ preventScroll: true }); } }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = e => { if (e.key === 'Escape') onClose(); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open, onClose]);
  return (
    <>
      {open && <div className="scrim" onClick={onClose} />}
      <aside className={`side${open ? ' open' : ''}`} id="side" aria-label="Các bài trong khóa">
        <div className="side-h"><strong>Các bài trong khóa</strong><button type="button" className="icon-btn" aria-label="Đóng" onClick={onClose}><IClose /></button></div>
        {C.map(m => {
          const st = moduleState(m), isOpen = mods.has(m.id);
          return (
            <section key={m.id}>
              <button type="button" className="side-m" aria-expanded={isOpen} onClick={() => setMods(s => { const n = new Set(s); if (!n.delete(m.id)) n.add(m.id); return n; })}><span>{m.no}. {m.name}</span><span className="num">{st.passed}/{st.total}</span></button>
              {isOpen && (
                <ul>
                  {m.lessons.map(l => <li key={l.id} ref={l.id === info.id ? cur : undefined}><Link to={lessonUrl(l.id)} aria-current={l.id === info.id ? 'page' : undefined} onClick={onClose}><StateIcon id={l.id} /><span>{lessonNum(l.id)} {l.title}</span></Link></li>)}
                  <li><Link to={`/du-an/${m.id}`} onClick={onClose}><span className={`si ${st.project ? 'ok' : ''}`}>{st.project && <ICheck />}</span><span>Dự án module {m.no}</span></Link></li>
                </ul>
              )}
            </section>
          );
        })}
      </aside>
    </>
  );
}

function Notes({ id }) {
  const [text, setText] = useState(() => notes.get(id)), [st, setSt] = useState(''), timer = useRef(), val = useRef(null);
  // rời bài khi chưa kịp lưu: lưu nốt
  useEffect(() => () => { clearTimeout(timer.current); if (val.current !== null) notes.set(id, val.current); }, [id]);
  return (
    <>
      <h2>Ghi chú của bạn</h2>
      <p className="sub">Tự lưu trên trình duyệt này. Xem lại tất cả ở trang <Link to="/hoc-cua-toi#ghi-chu">Của tôi</Link>.</p>
      <label className="vh" htmlFor="note">Ghi chú</label>
      <textarea id="note" className="note" value={text} placeholder="Quy tắc bạn rút ra, điều còn thắc mắc, một lệnh cũ mà bài này giải thích được" onChange={e => { const v = e.target.value; setText(v); val.current = v; setSt('Đang lưu'); clearTimeout(timer.current); timer.current = setTimeout(() => { notes.set(id, v); val.current = null; setSt('Đã lưu'); }, 500); }} />
      <p className="sub" role="status">{st}</p>
    </>
  );
}

function SizeControl() {
  const { size } = prefs.get(), next = { s: 'm', m: 'l', l: 's' }[size], name = { s: 'nhỏ', m: 'vừa', l: 'lớn' };
  return <button type="button" className="icon-btn" aria-label={`Cỡ chữ đang ${name[size]}, bấm để đổi sang ${name[next]}`} title="Đổi cỡ chữ" onClick={() => prefs.set({ size: next })}><IText /></button>;
}

export default function Learn() {
  useStore();
  const { id } = useParams(), info = lessonInfo(id);
  if (!info) return <Navigate to="/khong-tim-thay" replace />;
  return <Lesson key={id} info={info} />;
}

function Lesson({ info }) {
  const { id, track: m, meta } = info, num = lessonNum(info);
  const [params, setParams] = useSearchParams(), [side, setSide] = useState(false), { toast } = useUI();
  const tab = [...STEPS, ...SIDE].some(([k]) => k === params.get('tab')) ? params.get('tab') : 'bai-hoc';
  const load = useLoad(() => loadLesson(id), [id]), s = lessonState(id), next = flat[info.pos + 1], prev = flat[info.pos - 1];
  const nav = useRef(null), endRef = useRef(null), was = useRef(s.passed);
  useTitle(`${num} ${info.title}`);
  useEffect(() => { last.set(id); if (next) preload(next.id); }, [id, next]);
  useEffect(() => { if (s.passed && !was.current) { was.current = true; toast(`Bài ${num} đã đạt`); } }, [s.passed, num, toast]);

  // Đọc tới cuối bài thì ghi nhận là đã đọc (chưa phải là đạt)
  const ready = load.status === 'ok' && tab === 'bai-hoc';
  useEffect(() => {
    if (!ready || !endRef.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) markRead(id); });
    io.observe(endRef.current);
    return () => io.disconnect();
  }, [ready, id]);

  function go(k) {
    if (k !== 'bai-hoc') markRead(id);
    setParams(k === 'bai-hoc' ? {} : { tab: k });
    const y = nav.current.offsetTop - 56;
    if (scrollY > y) scrollTo({ top: y });
  }
  const { data, ex } = load.value || {}, exLeft = s.exTotal - s.exDone;
  const stepOk = { 'bai-hoc': s.started && s.stage !== 'bai-hoc', 'bai-tap': s.exTotal > 0 && s.exOk, 'kiem-tra': s.quizOk };
  const label = { 'bai-tap': s.exTotal ? `${s.exDone}/${s.exTotal}` : null, 'kiem-tra': s.quiz ? `${Math.round(s.best * meta.quiz)}/${meta.quiz}` : null };
  const nx = nextStep(), lastOfModule = info.index === m.lessons.length - 1;
  const onward = lastOfModule && !moduleState(m).project ? { url: `/du-an/${m.id}`, t: `Làm dự án module ${m.no}` } : next ? { url: lessonUrl(next.id), t: `Bài tiếp: ${lessonNum(next)}` } : { url: nx.url, t: nx.cta };

  let main;
  if (s.passed && tab !== 'bai-tap') main = <Link className="btn primary" to={onward.url}>{onward.t}</Link>;
  else if (tab === 'bai-hoc' || SIDE.some(([k]) => k === tab)) main = <button type="button" className="btn primary" onClick={() => go(s.exOk ? 'kiem-tra' : 'bai-tap')}>{s.exOk ? 'Làm bài kiểm tra' : 'Làm bài tập'}</button>;
  else if (tab === 'bai-tap') main = s.exOk ? <button type="button" className="btn primary" onClick={() => go('kiem-tra')}>{s.quizOk ? 'Xem bài kiểm tra' : 'Làm bài kiểm tra'}</button> : <span className="left">Còn {exLeft} phần chưa đạt</span>;
  else main = s.exOk ? <span className="left">Cần đúng 3 trong 4 câu</span> : <button type="button" className="btn primary" onClick={() => go('bai-tap')}>Còn {exLeft} phần bài tập</button>;

  return (
    <div className={`learn size-${prefs.get().size}`}>
      <a className="skip" href="#main">Bỏ qua, tới nội dung bài</a>
      <SaveWarning />
      <header className="top learn-top"><div className="wrap">
        <Brand />
        <Link className="crumb" to={`/lo-trinh#${m.id}`}>Module {m.no}: {m.name}</Link>
        <div className="top-r">
          <SizeControl /><ThemeToggle />
          <button type="button" className="icon-btn" aria-controls="side" aria-expanded={side} aria-label="Mở danh sách bài" onClick={() => setSide(o => !o)}><IMenu /></button>
        </div>
      </div></header>
      <Sidebar info={info} open={side} onClose={() => setSide(false)} />
      <main id="main" className="lesson">
        <header className="lesson-h">
          <h1><span className="ln">{num}</span> {info.title}</h1>
          <Html as="p" className="lede" html={meta.sum} />
          <p className="meta">Đọc khoảng {meta.min} phút. Bài {info.index + 1}/{m.lessons.length} của module.{meta.updated ? ` Cập nhật ${meta.updated.split('-').reverse().join('/')}.` : ''}{s.legacy ? ' Bạn đã đọc bài này ở bản cũ; làm bài tập và kiểm tra để được tính đạt.' : ''}</p>
        </header>
        <nav className="steps-nav" ref={nav} aria-label="Các bước của bài">
          <div>
            {STEPS.map(([k, t], i) => <button key={k} type="button" aria-current={tab === k ? 'step' : undefined} onClick={() => go(k)}><span className={`si${stepOk[k] ? ' ok' : ''}`}>{stepOk[k] ? <ICheck /> : i + 1}</span>{t}{label[k] && <span className="num cnt">{label[k]}</span>}</button>)}
            <span className="gap" />
            {SIDE.map(([k, t]) => <button key={k} type="button" className="alt" aria-current={tab === k ? 'true' : undefined} onClick={() => go(k)}>{t}</button>)}
          </div>
        </nav>

        {load.status === 'loading' && <Loading h="50vh">Đang tải bài…</Loading>}
        {load.status === 'error' && <LoadError what="nội dung bài" onRetry={load.retry} />}
        {load.status === 'ok' && (
          <div className={`panel p-${tab}`}>
            {tab === 'bai-hoc' && (
              <article className="prose">
                {data.goals && <section className="goals"><h2>Học xong bài này bạn làm được</h2><ul>{data.goals.map((g, i) => <Html as="li" key={i} html={g} />)}</ul></section>}
                <LessonBlocks blocks={data.blocks} lessonId={id} />
                {data.keyPoints && <section className="keep"><h2>Cần nhớ</h2><ul>{data.keyPoints.map((k, i) => <Html as="li" key={i} html={k} />)}</ul></section>}
                {data.practice?.length > 0 && <section className="keep"><h2>Làm thêm ngoài trang này</h2><ol>{data.practice.map((k, i) => <Html as="li" key={i} html={k} />)}</ol></section>}
                {data.video && <Video v={data.video} />}
                <div ref={endRef} />
              </article>
            )}
            {tab === 'bai-tap' && (
              <section className="exs">
                {ex ? <>
                  <p className="ex-goal"><Html html={ex.goal} /></p>
                  {ex.parts.map((p, i) => <Part key={p.id} part={p} no={i + 1} total={ex.parts.length} support={supportOf(m.no, p)} state={partState(id, p.id)} draft={partDraft(id, p.id)} onDraft={d => savePartDraft(id, p.id, d)} onResult={(ok, x) => savePart(id, p.id, { ok, seen: x.seen, review: p.kind === 'num' || p.kind === 'pick' || p.kind === 'case' })} />)}
                </> : <p className="empty">Bài này không có bài tập riêng. Sang bài kiểm tra.</p>}
              </section>
            )}
            {tab === 'kiem-tra' && (
              <section className="exs">
                <p className="ex-goal">Đúng ít nhất 3 trong {meta.quiz} câu. {s.quiz ? `Lần tốt nhất: ${Math.round(s.best * meta.quiz)}/${meta.quiz}.` : 'Giải thích hiện ngay sau khi chọn.'}</p>
                <Quiz quiz={data.quiz} onFinish={r => saveQuiz(id, r)} onReread={() => go('bai-hoc')} next={s.exOk ? <Link className="btn primary" to={onward.url}>{onward.t}</Link> : <button type="button" className="btn primary" onClick={() => go('bai-tap')}>Làm nốt {exLeft} phần bài tập</button>} />
              </section>
            )}
            {tab === 'nguon' && (
              <section className="exs"><h2>Nguồn tham khảo</h2>
                {data.sources?.length ? <ul className="sources">{data.sources.map(r => <li key={r.url}><a href={r.url} target="_blank" rel="noopener">{r.title}</a>{r.note && <Html as="p" html={r.note} />}</li>)}</ul> : <p className="empty">Bài này dùng phép tính và quy tắc của khóa, không trích số liệu bên ngoài.</p>}
              </section>
            )}
            {tab === 'ghi-chu' && <section className="exs"><Notes id={id} /></section>}
          </div>
        )}
      </main>
      <div className="act-bar"><div>
        {prev ? <Link className="btn ghost" to={lessonUrl(prev.id)} aria-label={`Bài trước: ${prev.title}`}>Bài trước</Link> : <span />}
        <span className="where">{s.passed ? 'Bài đã đạt' : { 'bai-hoc': 'Đang đọc', 'bai-tap': 'Đang làm bài tập', 'kiem-tra': 'Đang kiểm tra' }[tab] || ''}</span>
        {main}
      </div></div>
    </div>
  );
}
