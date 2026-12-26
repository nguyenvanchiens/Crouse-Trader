import { Link } from 'react-router-dom';
import { useStore } from '../lib/store.js';
import { dueNow, drills, examBest, examLog, lessonState, nextDueAt, replayLog, reviews, skills } from '../lib/progress.js';
import { useTitle } from '../lib/ui.jsx';
import { ICheck } from '../components/Icons.jsx';

export function SkillRow({ s, link = true }) {
  const w = Math.min(100, s.n / s.need * 100);
  return (
    <li className={s.ok ? 'ok' : ''}>
      <div className="sk-h"><strong>{s.name}</strong>{s.ok ? <span className="state ok"><ICheck />Đạt</span> : <span className="state">Chưa đạt</span>}</div>
      <p>{s.test}</p>
      <div className="bar" role="img" aria-label={`${s.n}/${s.need} lượt`}><i style={{ width: `${w}%` }} /></div>
      <p className="sk-f"><span>{s.text}</span>{link && <Link to={s.url}>{s.where}</Link>}</p>
    </li>
  );
}

export default function Practice() {
  useStore();
  useTitle('Luyện tập');
  const due = dueNow(), n = Object.keys(reviews()).length, nd = nextDueAt(), tr = drills('trend').slice(-20), log = replayLog();
  const taught = id => lessonState(id).started;
  const ROOMS = [
    { to: '/luyen-tap/cau-truc', t: 'Gắn nhãn cấu trúc', d: 'Tăng, giảm hay không rõ trên nến ngày thật. Mỗi biểu đồ khoảng 20 giây.', s: tr.length ? `Đúng ${tr.filter(x => x.ok).length}/${tr.length} lượt gần nhất` : 'Chưa luyện', need: 'c2-b2' },
    { to: '/luyen-tap/quyet-dinh', t: 'Long, short hay đứng ngoài', d: 'Hai khung D1 và H4, đủ năm điều kiện mới được vào. Đứng ngoài đúng cũng được điểm.', s: skills()[0].text, need: 'c5-b5' },
    { to: '/luyen-tap/tinh-lenh', t: 'Tính trọn một lệnh', d: 'Dừng lỗ, khối lượng, đòn bẩy thật, thanh lý, phí, rồi quyết định vào hay bỏ. Có bấm giờ.', s: skills()[1].text, need: 'c5-b7' },
    { to: '/luyen-tap/phong-luyen', t: 'Phòng luyện lệnh', d: 'Chạy từng nến H4 của thị trường thật đã giấu tên. Bạn tự vào, tự quản lý, rồi so với máy chạy đúng quy tắc.', s: log.length ? `${log.length} lệnh đã chạy` : 'Chưa có lệnh nào', need: 'c5-b9' },
    { to: '/luyen-tap/kiem-chung', t: 'Phòng kiểm chứng', d: 'Thử một hệ thống trên 12 mã, khóa quy tắc, mở dữ liệu chưa nhìn, so với vào lệnh ngẫu nhiên.', s: skills()[4].text, need: 'c7-b2' },
    { to: '/luyen-tap/thi', t: 'Bài thi cuối khóa', d: '30 câu: 10 biểu đồ, 10 tính toán, 10 tình huống. Cần 80%, không phần nào dưới 70%.', s: examBest() ? 'Đã đạt' : examLog().length ? `Đã thi ${examLog().length} lần` : 'Chưa thi', need: 'c7-b4' }
  ];
  return (
    <main id="main" className="wrap page">
      <header className="page-h"><h1>Luyện tập</h1><p>Đọc thì quên, làm thì nhớ. Các phòng dưới đây dùng nến thật của ba thị trường lớn từ 2020 tới 2026, đã giấu tên và đổi thang giá.</p></header>
      <section className={`review-box${due ? ' has' : ''}`}>
        <div><h2>{due ? `${due} mục cần ôn hôm nay` : n ? 'Hôm nay không có mục nào cần ôn' : 'Phần ôn tập còn trống'}</h2>
          <p>{due ? 'Câu hỏi và đề tính của các bài bạn đã học, trộn lẫn chủ đề. Khoảng 5 phút.' : n ? `Lượt ôn tiếp theo: ${new Date(nd).toLocaleString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' })}. Để quên bớt rồi nhớ lại thì mới nhớ lâu.` : 'Làm xong bài kiểm tra đầu tiên, hai câu sẽ tự vào lịch ôn sau 1, 3, 7, 16 và 35 ngày.'}</p></div>
        {due > 0 && <Link className="btn primary" to="/luyen-tap/on-tap">Ôn {Math.min(due, 10)} mục</Link>}
      </section>
      <ul className="rooms">
        {ROOMS.map(r => <li key={r.to}><Link to={r.to}><h2>{r.t}</h2><p>{r.d}</p><p className="r-s">{r.s}{!taught(r.need) && '. Nên học bài liên quan trước'}</p></Link></li>)}
      </ul>
      <section className="sec"><h2>Năm năng lực cần chứng minh</h2><p className="sub">Đo bằng kết quả gần nhất, nên lần sau làm kém đi thì mất dấu đạt.</p><ul className="skills">{skills().map(s => <SkillRow key={s.id} s={s} />)}</ul></section>
    </main>
  );
}
