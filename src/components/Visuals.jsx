import { Component } from 'react';
import { linkTokens } from '../lib/course.js';

// Logo, vòng tiến độ và HTML inline

// Logo: một cây nến với vạch kế hoạch cắt ngang (dừng lỗ bên dưới, mục tiêu bên trên)
export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="5" fill="currentColor" />
      <path d="M16 6.5v19" stroke="var(--sheet)" strokeWidth="2" strokeLinecap="round" />
      <rect x="11.5" y="10.5" width="9" height="10" rx="1.5" fill="var(--hl)" />
      <path d="M6 23.5h20" stroke="var(--sheet)" strokeWidth="1.6" strokeDasharray="2.2 2" />
    </svg>
  );
}

export function Ring({ pct, size = 40, stroke = 4 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, h = size / 2;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={h} cy={h} r={r} fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth={stroke} />
      <circle cx={h} cy={h} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${h} ${h})`} />
    </svg>
  );
}

// HTML inline đã biên soạn sẵn trong dữ liệu (strong, em, code, a). [[c6-b1]] đổi thành liên kết bài.
export function Html({ as: Tag = 'span', html, ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: linkTokens(html ?? '') }} />;
}

// Trạng thái tải và lỗi dùng chung
export function Loading({ children = 'Đang tải…', h }) {
  return <div className="loading" style={h ? { minHeight: h } : undefined} role="status"><span className="spin" aria-hidden="true" />{children}</div>;
}
export function LoadError({ what = 'dữ liệu', onRetry }) {
  return (
    <div className="load-error" role="alert">
      <p><strong>Không tải được {what}.</strong> Kiểm tra kết nối mạng rồi thử lại. Tiến độ của bạn không bị ảnh hưởng.</p>
      {onRetry && <button type="button" className="btn" onClick={onRetry}>Tải lại</button>}
    </div>
  );
}

// Trang lỗi khi một màn hình hỏng hoặc không tải được mã: phần còn lại của trang vẫn dùng được
export class Boundary extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <main id="main" className="wrap page"><div className="load-error" role="alert">
        <p><strong>Trang này gặp lỗi.</strong> Dữ liệu học của bạn vẫn còn trên trình duyệt. Tải lại trang; nếu vẫn lỗi, mở trang Của tôi để xuất bản sao lưu.</p>
        <button type="button" className="btn primary" onClick={() => location.reload()}>Tải lại trang</button>
      </div></main>
    );
  }
}
