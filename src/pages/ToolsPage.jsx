import { Link, useSearchParams } from 'react-router-dom';
import { lessonNum, lessonUrl } from '../lib/course.js';
import { TOOLS } from '../components/Tools.jsx';
import { Checklist } from '../components/LessonBlocks.jsx';
import { PRE_TRADE } from '../data/preTrade.js';
import { useTitle } from '../lib/ui.jsx';

const ORDER = { 'position-size': 'c6-b1', 'order-plan': 'c5-b12', liquidation: 'c5-b3', rr: 'c6-b2', expectancy: 'c6-b2', drawdown: 'c6-b3', funding: 'c5-b4', dca: 'c4-b1' };
export default function ToolsPage() {
  useTitle('Công cụ tính');
  const [q, setQ] = useSearchParams(), cur = ORDER[q.get('c')] ? q.get('c') : 'position-size', T = TOOLS[cur], id = ORDER[cur];
  return (
    <main id="main" className="wrap page">
      <header className="page-h"><h1>Công cụ tính</h1><p>Số bạn nhập được nhớ trên trình duyệt này. Kết quả là ước tính để lập kế hoạch; giá thanh lý và phí cuối cùng luôn theo số sàn hiển thị.</p></header>
      <nav className="tabs" aria-label="Chọn công cụ">{Object.keys(ORDER).map(k => <button key={k} type="button" aria-pressed={cur === k} onClick={() => setQ({ c: k }, { replace: true })}>{TOOLS[k].title}</button>)}</nav>
      <T.C key={cur} />
      <p className="sub">Cách dùng con số này ở <Link to={lessonUrl(id)}>bài {lessonNum(id)}</Link>. Muốn tự tính nhanh không cần công cụ, vào <Link to="/luyen-tap/tinh-lenh">phòng tính lệnh</Link>.</p>
      <section className="sec"><Checklist title="Checklist trước khi bấm lệnh" items={PRE_TRADE} storeKey="tools:pretrade" doneText="Đủ 12 mục. Vào đúng khối lượng đã tính, rồi ghi nhật ký." /></section>
    </main>
  );
}
