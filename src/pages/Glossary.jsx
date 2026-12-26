import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GLOSSARY from '../data/glossary.js';
import { C, lessonInfo, lessonNum, lessonUrl } from '../lib/course.js';
import { useTitle } from '../lib/ui.jsx';

// Bỏ dấu để gõ "dung lo" vẫn tìm ra "Dừng lỗ"
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
export default function Glossary() {
  useTitle('Thuật ngữ');
  const [q, setQ] = useState(''), [mod, setMod] = useState('');
  const items = useMemo(() => {
    const t = norm(q.trim()), hit = g => (norm(g.term).startsWith(t) || norm(g.en).startsWith(t) ? 0 : norm(`${g.term} ${g.en}`).includes(t) ? 1 : 2);
    return GLOSSARY.map(g => ({ ...g, info: lessonInfo(g.lesson) })).filter(g => (!mod || g.info?.track.id === mod) && (!t || norm(`${g.term} ${g.en} ${g.def}`).includes(t))).sort((a, b) => (t ? hit(a) - hit(b) : 0) || a.term.localeCompare(b.term, 'vi'));
  }, [q, mod]);
  return (
    <main id="main" className="wrap page narrow">
      <header className="page-h"><h1>Thuật ngữ</h1><p>{GLOSSARY.length} từ dùng trong khóa. Gõ không dấu hoặc tiếng Anh đều tìm được.</p></header>
      <div className="fields"><label className="field"><span>Tìm</span><input type="search" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" placeholder="funding, dung lo, mark price" /></label><label className="field"><span>Module</span><select value={mod} onChange={e => setMod(e.target.value)}><option value="">Tất cả</option>{C.map(m => <option key={m.id} value={m.id}>{m.no}. {m.name}</option>)}</select></label></div>
      <p className="sub" role="status">{items.length} kết quả</p>
      {items.length ? <dl className="gl">{items.map(g => <div key={g.term}><dt>{g.term}{g.en && g.en !== g.term && <span lang="en">{g.en}</span>}</dt><dd>{g.def} {g.info && <Link to={lessonUrl(g.info.id)}>Bài {lessonNum(g.info)}</Link>}</dd></div>)}</dl> : <p className="empty">Không có từ nào khớp "{q}". Thử từ ngắn hơn{mod ? ' hoặc chọn lại tất cả module' : ''}.</p>}
    </main>
  );
}
