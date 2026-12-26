import { Link } from 'react-router-dom';
import { BRAND, C, COURSE_TITLE, flat } from '../lib/course.js';
import { courseDone, examBest, moduleState, nextStep, oldCompletedAt, project, projectOk, SKILLS, skills } from '../lib/progress.js';
import { learner, useStore } from '../lib/store.js';
import { BrandMark } from '../components/Visuals.jsx';
import { ICheck } from '../components/Icons.jsx';
import { useTitle } from '../lib/ui.jsx';

// Mã nhận dạng: băm FNV-1a từ tên và thời điểm. Chỉ để phân biệt các bản in, không phải chữ ký xác thực.
function code(name, at) {
  let h = 2166136261;
  for (const ch of name + at) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return `SL-${(h >>> 0).toString(36).toUpperCase().padStart(7, '0')}`;
}
export default function Certificate() {
  useStore();
  useTitle('Chứng nhận');
  const done = courseDone(), old = oldCompletedAt(), nx = nextStep(), me = learner.get() || {}, name = me.name || `Người học ${BRAND}`, ex = examBest();
  const need = [...C.map(m => [moduleState(m).done, `Module ${m.no}: ${m.name}`, `${moduleState(m).passed}/${m.lessons.length} bài, ${projectOk(m.id) ? 'đã' : 'chưa'} đạt dự án`]), [!!ex, 'Bài thi cuối khóa', ex ? `${ex.tot}/30` : 'Chưa đạt'], [projectOk('ho-so'), 'Hồ sơ trader', projectOk('ho-so') ? 'Đã hoàn thành' : 'Chưa hoàn thành'], ...skills().map(s => [s.ok, s.name, s.text])];
  const at = done ? Math.max(project('ho-so').ok, ex.at) : old;
  if (!done && !old) return <main id="main" className="wrap page narrow"><header className="page-h"><h1>Chứng nhận</h1><p>Chứng nhận chỉ mở khi bạn chứng minh được từng mục dưới đây. Không có đường tắt bằng cách bấm hoàn thành.</p></header><ul className="checks">{need.map(([ok, t, d]) => <li key={t} className={ok ? 'ok' : 'wait'}><span className="ci">{ok && <ICheck />}</span><strong>{t}</strong><span>{d}</span></li>)}</ul><div className="part-act"><Link className="btn primary" to={nx.url}>{nx.cta}</Link></div></main>;
  return (
    <main id="main" className="wrap page">
      <div className="part-act no-print"><button type="button" className="btn primary" onClick={() => print()}>In hoặc lưu PDF</button>{!me.name && <Link to="/hoc-cua-toi">Thêm tên của bạn</Link>}{!done && <p>Bạn đã đọc hết bản cũ của khóa. Bản mới yêu cầu làm được, nên giấy này chỉ xác nhận việc đọc. <Link to={nx.url}>{nx.cta}</Link></p>}</div>
      <article className="cert"><header><BrandMark /><span>{BRAND}</span><small>Mã {code(name, at)}</small></header>
        <p>{done ? 'Chứng nhận hoàn thành' : 'Xác nhận đã đọc (bản 2026-09)'}</p><h1>{name}</h1><p className="lede">{COURSE_TITLE}</p>
        {done ? <><p>Đã đạt {flat.length} bài, {C.length} dự án module, bài thi {ex.tot}/30, hồ sơ tổng hợp và chứng minh năm năng lực:</p><ul>{SKILLS.map(s => <li key={s.id}>{s.name}</li>)}</ul></> : <p>Đã đọc đủ {flat.length} bài của bản đầu tiên. Bản này chưa kiểm tra năng lực thực hành.</p>}
        <footer><span>Ngày {new Date(at).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })}</span><span>Kết quả do trình duyệt người học ghi lại, không phải chứng chỉ hành nghề hay giấy phép tư vấn đầu tư.</span></footer></article>
    </main>
  );
}
