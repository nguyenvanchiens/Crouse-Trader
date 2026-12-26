// Ngữ cảnh giao diện dùng chung: thông báo nhanh, hộp thoại bắt đầu, liên kết nội bộ trong nội dung bài
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BRAND } from './course.js';
import { learner } from './store.js';
import { nextStep } from './progress.js';
import { IClose } from '../components/Icons.jsx';

const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);
export function useTitle(t) { useEffect(() => { document.title = t ? `${t} | ${BRAND}` : `${BRAND} | Khóa học giao dịch crypto Spot và Futures có kỷ luật`; }, [t]); }

export function UIProvider({ children }) {
  const [msg, setMsg] = useState(null), timer = useRef(), dialog = useRef(null);
  const [name, setName] = useState(''), [ack, setAck] = useState(false);
  const navigate = useNavigate();

  const toast = useCallback(text => { setMsg(text); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(null), 3200); }, []);
  const start = useCallback(() => {
    if (learner.isEnrolled() || !dialog.current?.showModal) navigate(nextStep().url);
    else { setAck(false); dialog.current.showModal(); }
  }, [navigate]);

  // Liên kết nội bộ nằm trong nội dung soạn sẵn: chuyển trang không tải lại
  useEffect(() => {
    const go = e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="/"]');
      if (!a || a.target || a.hasAttribute('download')) return;
      e.preventDefault();
      navigate(a.getAttribute('href'));
    };
    document.addEventListener('click', go);
    return () => document.removeEventListener('click', go);
  }, [navigate]);

  function submit(e) {
    e.preventDefault();
    if (!ack) return;
    learner.enroll(name);
    dialog.current.close();
    navigate(nextStep().url);
  }
  return (
    <UICtx.Provider value={{ toast, start }}>
      {children}
      <div className={`toast${msg ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>
      <dialog className="modal" ref={dialog} aria-labelledby="start-title">
        <form onSubmit={submit}>
          <button className="icon-btn modal-x" type="button" aria-label="Đóng" onClick={() => dialog.current.close()}><IClose /></button>
          <h2 id="start-title">Trước khi bắt đầu</h2>
          <p>Miễn phí, không cần tài khoản. Tiến độ, bài làm và nhật ký lưu trên trình duyệt này; trang Của tôi có nút sao lưu.</p>
          <label className="field"><span>Tên trên chứng nhận (có thể bỏ trống)</span><input value={name} onChange={e => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>
          <label className="ack"><input type="checkbox" checked={ack} onChange={e => setAck(e.target.checked)} /><span>Tôi hiểu đây là khóa học giáo dục, không phải lời khuyên đầu tư. Giao dịch crypto, nhất là futures có đòn bẩy, có thể làm mất toàn bộ số tiền đã bỏ vào.</span></label>
          <button className="btn primary block" type="submit" disabled={!ack}>Vào học</button>
        </form>
      </dialog>
    </UICtx.Provider>
  );
}
