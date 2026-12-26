import { useState } from 'react';
import { Link } from 'react-router-dom';
import ChartTask from '../components/ChartTask.jsx';
import { drills, saveDrill } from '../lib/progress.js';
import { useStore } from '../lib/store.js';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { newSeed } from '../lib/rng.js';
import { WHY } from '../lib/explain.js';
import { useTitle } from '../lib/ui.jsx';

const K = {
  trend: { t: 'Gắn nhãn cấu trúc', d: 'Nhìn hai đỉnh và hai đáy swing gần nhất trên D1. Cấu trúc là gì?', l: 'c2-b2', name: { 1: 'tăng', '-1': 'giảm', 0: 'không rõ' } },
  decide: { t: 'Long, short hay đứng ngoài', d: 'Nến H4 cuối vừa đóng. Theo quy tắc của khóa, bạn làm gì ngay lúc này?', l: 'c5-b5', name: { 1: 'long', '-1': 'short', 0: 'đứng ngoài' } }
};
// Lỗi lặp lại nhiều nhất trong các lượt gần đây
function pattern(kind, x) {
  const m = {}, name = K[kind].name;
  for (const d of x) if (!d.ok) { const k = kind === 'decide' && d.want === 0 ? `vào lệnh khi phải đứng ngoài (${(WHY[d.why] || '').toLowerCase()})` : d.said === 0 || d.dir === 0 ? `bỏ qua khi đáp án là ${name[d.want]}` : `chọn ${name[d.said ?? d.dir]} khi đáp án là ${name[d.want]}`; m[k] = (m[k] || 0) + 1; }
  const [k, n] = Object.entries(m).sort((a, b) => b[1] - a[1])[0] || [];
  return n > 1 ? `Lỗi lặp lại nhiều nhất: ${k}, ${n} lần.` : null;
}

export default function Drill({ kind }) {
  useStore();
  const k = K[kind];
  useTitle(k.t);
  const [seed, setSeed] = useState(newSeed), [done, setDone] = useState(false);
  const x = drills(kind).slice(-20), ok = x.filter(d => d.ok).length, pat = pattern(kind, x);
  return (
    <main id="main" className="wrap page work">
      <header className="page-h"><p className="back"><Link to="/luyen-tap">Luyện tập</Link></p><h1>{k.t}</h1><p>{k.d} Quy tắc ở <Link to={lessonUrl(k.l)}>bài {lessonNum(k.l)}</Link>.</p></header>
      <div className="score"><p className="dots" role="img" aria-label={`Đúng ${ok} trong ${x.length} lượt gần nhất`}>{Array.from({ length: 20 }, (_, i) => <i key={i} className={x[i] ? (x[i].ok ? 'ok' : 'no') : ''} />)}</p><p>{x.length ? `Đúng ${ok}/${x.length} lượt gần nhất.` : 'Hai mươi lượt gần nhất hiện ở đây.'}{kind === 'decide' && ' Cần 16/20.'} {pat}</p></div>
      <section className="part"><div className="part-body">
        <ChartTask key={seed} task={kind} seed={seed} h={300} onDone={(ok2, d) => { saveDrill(kind, { ok: ok2, ...d }); setDone(true); }} />
        {done && <div className="part-act"><button type="button" className="btn primary" autoFocus onClick={() => { setSeed(newSeed()); setDone(false); }}>Biểu đồ tiếp</button></div>}
      </div></section>
      {kind === 'decide' && <p className="honest">Đúng quy tắc không có nghĩa là lệnh sẽ thắng. Máy chạy đúng bộ quy tắc này trên cùng dữ liệu: 358 lệnh, thắng 37%, trung bình +0,085R với sai số chuẩn 0,095R, nên chưa chứng minh được lợi thế. Phòng này rèn khả năng làm theo quy tắc.</p>}
    </main>
  );
}
