import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BRAND, C } from '../lib/course.js';
import { learner, saveFailed, theme, useStore } from '../lib/store.js';
import { dueNow, nextStep } from '../lib/progress.js';
import { useUI } from '../lib/ui.jsx';
import { BrandMark } from './Visuals.jsx';
import { IBook, ICalc, IJournal, IMoon, ISun, ITarget, IUser } from './Icons.jsx';

export function ThemeToggle() {
  useStore();
  return <button className="icon-btn" type="button" aria-label="Đổi giao diện sáng hoặc tối" onClick={() => theme.toggle()}>{theme.current() === 'dark' ? <ISun /> : <IMoon />}</button>;
}
export const Brand = () => <Link className="brand" to="/" aria-label={`${BRAND}, trang chủ`}><BrandMark /><span>{BRAND}</span></Link>;

const NAV = [
  { to: '/lo-trinh', t: 'Học', Icon: IBook, also: ['/bai-hoc', '/du-an'] },
  { to: '/luyen-tap', t: 'Luyện tập', Icon: ITarget },
  { to: '/nhat-ky', t: 'Nhật ký', Icon: IJournal },
  { to: '/cong-cu', t: 'Công cụ', Icon: ICalc },
  { to: '/hoc-cua-toi', t: 'Của tôi', Icon: IUser }
];
function Items({ icons }) {
  const { pathname } = useLocation(), due = dueNow();
  return NAV.map(({ to, t, Icon, also }) => (
    <NavLink key={to} to={to} className={({ isActive }) => (isActive || also?.some(p => pathname.startsWith(p)) ? 'on' : '')}>
      {icons && <Icon />}<span>{t}</span>{to === '/luyen-tap' && due > 0 && <b className="due" aria-label={`${due} mục cần ôn`}>{due > 99 ? '99+' : due}</b>}
    </NavLink>
  ));
}

export function SaveWarning() {
  useStore();
  return saveFailed() ? <p className="save-warn" role="alert">Trình duyệt không cho lưu dữ liệu, tiến độ sẽ mất khi đóng tab. Tắt chế độ riêng tư hoặc giải phóng dung lượng.</p> : null;
}

export function Header() {
  useStore();
  const { start } = useUI(), { pathname } = useLocation(), nx = nextStep();
  return (
    <>
      <a className="skip" href="#main">Bỏ qua, tới nội dung chính</a>
      <SaveWarning />
      <header className="top"><div className="wrap">
        <Brand />
        <nav aria-label="Điều hướng chính"><Items /></nav>
        <div className="top-r">
          <ThemeToggle />
          {pathname !== '/' && (learner.isEnrolled() ? <Link className="btn primary sm" to={nx.url}>{nx.cta}</Link> : <button type="button" className="btn primary sm" onClick={start}>Bắt đầu học</button>)}
        </div>
      </div></header>
    </>
  );
}
export function BottomNav() {
  useStore();
  return <nav className="bottom" aria-label="Điều hướng"><Items icons /></nav>;
}

const SRC = [
  ['https://www.binance.com/en/support/faq/detail/360033525271', 'Binance: quy trình thanh lý'],
  ['https://www.bis.org/publ/bisbull69.pdf', 'BIS Bulletin 69'],
  ['https://chartschool.stockcharts.com/', 'StockCharts ChartSchool'],
  ['https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-5-2025-nq-cp-ve-trien-khai-thi-diem-thi-truong-tai-san-ma-hoa-tai-viet-nam-119250909184045221.htm', 'Nghị quyết 05/2025/NQ-CP']
];
export function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <div className="foot-g">
        <div><Brand /><p>Khóa học giao dịch crypto bằng tiếng Việt, đặt quản trị rủi ro trước dự đoán. Nội dung cập nhật tháng 12/2026.</p></div>
        <div><h2>Khóa học</h2><ul>{C.map(m => <li key={m.id}><Link to={`/lo-trinh#${m.id}`}>{m.no}. {m.name}</Link></li>)}</ul></div>
        <div><h2>Dùng thêm</h2><ul><li><Link to="/thuat-ngu">Thuật ngữ</Link></li><li><Link to="/luyen-tap/thi">Bài thi cuối khóa</Link></li><li><Link to="/chung-nhan">Chứng nhận</Link></li><li><Link to="/lo-trinh#ra-thi-truong">Ra thị trường</Link></li></ul></div>
        <div><h2>Nguồn gốc</h2><ul>{SRC.map(([u, t]) => <li key={u}><a href={u} target="_blank" rel="noopener">{t}</a></li>)}</ul></div>
      </div>
      <p className="legal-note"><strong>Tuyên bố miễn trừ.</strong> Nội dung chỉ nhằm mục đích giáo dục, không phải tư vấn đầu tư, pháp lý hay thuế. Giao dịch tài sản mã hóa và hợp đồng tương lai có rủi ro cao, bạn có thể mất toàn bộ vốn. Khung pháp lý tại Việt Nam đang thay đổi, hãy kiểm tra văn bản mới nhất trước khi giao dịch.</p>
    </div></footer>
  );
}
export default function Layout() {
  return <><Header /><Outlet /><Footer /><BottomNav /></>;
}
