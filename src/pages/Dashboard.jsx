import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { C, flat, lessonNum, lessonUrl } from '../lib/course.js';
import { exportAll, importAll, journal, learner, notes, resetProgress, useStore } from '../lib/store.js';
import { courseDone, dueNow, lessonState, moduleState, nextStep, passedCount, skills, startedCount } from '../lib/progress.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import { SkillRow } from './Practice.jsx';
import { rOf } from '../lib/trades.js';
import { rFmt } from '../lib/num.js';

export default function Dashboard() {
  useStore();
  useTitle('Của tôi');
  const { toast } = useUI(), me = learner.get(), [name, setName] = useState(me?.name || ''), [err, setErr] = useState(''), file = useRef(null);
  const nx = nextStep(), ok = passedCount(), due = dueNow(), sk = skills(), ns = notes.all(), withNote = flat.filter(l => ns[l.id]);
  const weak = flat.filter(l => { const s = lessonState(l.id); return s.weak || (s.quiz && !s.quizOk); }), old = flat.filter(l => lessonState(l.id).legacy).length;
  const rs = journal.all().map(rOf).filter(Number.isFinite), exp = rs.reduce((a, b) => a + b, 0) / rs.length;

  function save() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(exportAll())], { type: 'application/json' }));
    a.download = `so-lenh-sao-luu-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Đã tải bản sao lưu');
  }
  async function load(e) {
    const fl = e.target.files[0]; e.target.value = '';
    if (!fl) return;
    if (startedCount() && !confirm('Dữ liệu trong bản sao lưu sẽ thay cho dữ liệu cùng loại trên trình duyệt này. Tiếp tục?')) return;
    const m = importAll(await fl.text());
    setErr(m || ''); if (!m) { setName(learner.get()?.name || ''); toast('Đã khôi phục dữ liệu'); }
  }
  function reset() {
    if (!confirm('Xóa tiến độ, bài làm, kết quả luyện tập, dự án và ghi chú trên trình duyệt này? Không lấy lại được nếu chưa sao lưu. Nhật ký lệnh được giữ lại.')) return;
    resetProgress(); toast('Đã xóa tiến độ học');
  }
  return (
    <main id="main" className="wrap page dash">
      <header className="page-h"><h1>{me?.name ? `Chào ${me.name}` : 'Của tôi'}</h1><p>Đạt {ok}/{flat.length} bài, {C.filter(m => moduleState(m).done).length}/{C.length} module, {sk.filter(s => s.ok).length}/5 năng lực.{old > 0 && ` ${old} bài bạn đã đọc ở bản cũ vẫn được ghi nhận; làm bài tập và kiểm tra để được tính đạt.`}</p></header>
      <section className="now"><div><p className="mini">Bước tiếp theo</p><h2><mark>{nx.title}</mark></h2><p>{nx.why}</p></div><Link className="btn primary" to={nx.url}>{nx.cta}</Link></section>

      <div className="two">
        <section className="sec"><h2>Còn yếu ở đâu</h2>
          {due > 0 && <p><Link className="btn" to="/luyen-tap/on-tap">Ôn {due} mục đã đến hạn</Link></p>}
          {weak.length ? <ul className="ls">{weak.slice(0, 6).map(l => { const s = lessonState(l.id); return <li key={l.id}><Link to={lessonUrl(l.id, s.quizOk ? 'bai-hoc' : 'kiem-tra')}><span><span>{lessonNum(l)} {l.title}</span><small>{!s.quizOk ? `Kiểm tra mới đúng ${s.quiz.score}/${s.quiz.total}` : 'Quên khi ôn lại, nên đọc lại'}</small></span></Link></li>; })}</ul>
            : <p className="empty">{ok ? 'Chưa có bài nào bị quên khi ôn. Các bài yếu sẽ hiện ở đây.' : 'Sau vài bài kiểm tra đầu tiên, các bài bạn hay sai sẽ hiện ở đây.'}</p>}
        </section>
        <section className="sec"><h2>Tiến độ từng module</h2>
          <ul className="mp">{C.map(m => { const s = moduleState(m); return <li key={m.id}><Link to={`/lo-trinh#${m.id}`}><span>{m.no}. {m.name}</span><span className="num">{s.passed}/{s.total}{s.project ? ', xong dự án' : ''}</span></Link><div className="bar" role="img" aria-label={`${s.passed}/${s.total} bài đạt`}><i style={{ width: `${s.passed / s.total * 100}%` }} /></div></li>; })}</ul></section>
      </div>

      <section className="sec" id="nang-luc"><h2>Năm năng lực</h2><p className="sub">Đây là thước đo của khóa học. Bài học và dự án chỉ là đường tới đó.</p><ul className="skills">{sk.map(s => <SkillRow key={s.id} s={s} />)}</ul></section>

      <div className="two">
        <section className="sec"><h2>Nhật ký lệnh</h2><p>{rs.length ? `${rs.length} lệnh đã ghi, trung bình ${rFmt(exp)} mỗi lệnh.` : 'Chưa có lệnh nào. Ghi cả lệnh demo để biết bạn thật sự giao dịch ra sao.'}</p><Link className="btn" to="/nhat-ky">Mở nhật ký</Link></section>
        <section className="sec"><h2>Chứng nhận</h2><p>{courseDone() ? 'Đã đủ điều kiện.' : 'Mở khi xong tám module, bài thi, hồ sơ trader và cả năm năng lực.'}</p>
          <form className="inline-form" onSubmit={e => { e.preventDefault(); learner.setName(name); toast('Đã lưu tên'); }}><label className="field"><span>Tên trên chứng nhận</span><input value={name} onChange={e => setName(e.target.value)} maxLength={60} autoComplete="name" /></label><button type="submit" className="btn">Lưu tên</button></form><p><Link to="/chung-nhan">Xem trang chứng nhận</Link></p></section>
      </div>

      <section className="sec" id="ghi-chu"><h2>Ghi chú</h2>
        {withNote.length ? <ul className="notes">{withNote.map(l => <li key={l.id}><Link to={lessonUrl(l.id, 'ghi-chu')}>{lessonNum(l)} {l.title}</Link><p>{ns[l.id].length > 280 ? `${ns[l.id].slice(0, 280)}…` : ns[l.id]}</p></li>)}</ul> : <p className="empty">Chưa có ghi chú. Mỗi bài có mục Ghi chú để bạn viết lại quy tắc bằng lời của mình.</p>}</section>

      <section className="sec" id="sao-luu"><h2>Sao lưu dữ liệu</h2><p>Mọi thứ chỉ nằm trên trình duyệt này. Tải bản sao lưu trước khi đổi máy hoặc xóa dữ liệu trình duyệt.</p>
        <div className="part-act"><button type="button" className="btn" onClick={save}>Tải bản sao lưu</button><button type="button" className="btn" onClick={() => file.current.click()}>Khôi phục từ file</button><input ref={file} type="file" accept="application/json,.json" className="vh" tabIndex="-1" aria-label="Chọn file sao lưu" onChange={load} /></div>
        {err && <p className="err" role="alert">{err}</p>}
        <p><button type="button" className="link-btn danger" onClick={reset}>Xóa tiến độ học trên trình duyệt này</button></p></section>
    </main>
  );
}
