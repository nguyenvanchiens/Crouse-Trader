import { Link } from 'react-router-dom';
import { C, duration, flat, fmtMin, lessonNum, lessonUrl, totalMinutes, trackMinutes } from '../lib/course.js';
import { courseDone, examBest, lessonState, moduleState, nextStep, passedCount, projectOk, skills } from '../lib/progress.js';
import { useStore } from '../lib/store.js';
import PROJECTS from '../data/projects.js';
import { PRE_TRADE } from '../data/preTrade.js';
import { Checklist } from '../components/LessonBlocks.jsx';
import { OrderPlan } from '../components/Tools.jsx';
import { StateIcon } from './Learn.jsx';
import { ICheck } from '../components/Icons.jsx';
import { useTitle } from '../lib/ui.jsx';

const DEMO = [
  'Mở tài khoản demo futures (Binance Demo Trading hoặc demo của sàn bạn dùng)',
  'Đã vào ít nhất 30 lệnh demo, lệnh nào cũng có dừng lỗ ngay khi mở',
  'Ghi đủ 30 lệnh vào Nhật ký, tỷ lệ làm đúng quy tắc từ 90% trở lên',
  'Đã xem lại nhật ký và sửa ít nhất một quy tắc dựa trên dữ liệu'
];
const FIRST = [
  'Rủi ro 0,25–0,5% vốn mỗi lệnh trong 20 lệnh đầu, thấp hơn mức bình thường.',
  'Chỉ vào setup hạng A đúng như đã tập trên demo. Không có thì không vào.',
  'Isolated, one-way, giá thanh lý xa ít nhất 3 lần khoảng dừng lỗ.',
  'Đặt dừng lỗ và chốt lời ngay khi mở lệnh. Dừng lỗ là stop-market, kích hoạt theo Mark Price.',
  'Không mở lệnh từ 30 phút trước tới 30 phút sau CPI, bảng lương; FOMC tới 30 phút sau khi họp báo bắt đầu.',
  'Sau lệnh, dù thắng hay thua, ghi nhật ký rồi nghỉ đến hết ngày.'
];
const L = ({ id, children }) => <Link to={lessonUrl(id)}>{children || `bài ${lessonNum(id)}`}</Link>;

export default function Program() {
  useStore();
  useTitle('Lộ trình');
  const nx = nextStep(), ok = passedCount(), sk = skills(), fin = [[!!examBest(), 'Bài thi cuối khóa', '30 câu, đạt từ 80%', '/luyen-tap/thi'], [projectOk('ho-so'), 'Hồ sơ trader', 'Dự án tổng hợp có thang điểm, tải về được', '/du-an/ho-so'], [sk.every(s => s.ok), 'Năm năng lực', `${sk.filter(s => s.ok).length}/5 đang đạt, đo bằng kết quả gần nhất`, '/hoc-cua-toi#nang-luc']];
  return (
    <main id="main" className="wrap page program">
      <header className="page-h"><h1>Lộ trình</h1><p>Học theo thứ tự này. Bài được tính đạt khi qua phần bài tập và đúng ít nhất 3 trong 4 câu kiểm tra; module xong khi đạt thêm dự án. Khoảng {fmtMin(Math.round(totalMinutes() / 60) * 60)} đọc, chưa kể thời gian làm bài.</p></header>
      <section className="now">
        <div><p className="mini">Bạn đang ở đây</p><h2><mark>{nx.title}</mark></h2><p>{nx.why}</p></div>
        <Link className="btn primary" to={nx.url}>{nx.cta}</Link>
        <div className="bar" role="img" aria-label={`Đạt ${ok}/${flat.length} bài`}><i style={{ width: `${ok / flat.length * 100}%` }} /></div><p className="mini">Đạt {ok}/{flat.length} bài</p>
      </section>
      <ol className="mods">
        {C.map(m => {
          const st = moduleState(m), P = PROJECTS[m.id], here = nx.module?.id === m.id;
          return (
            <li key={m.id} id={m.id}>
              <details open={here || st.started && !st.done}>
                <summary><span className="rn">{st.done ? <ICheck /> : m.no}</span><span className="ms"><strong>{m.title}</strong><span>{m.name}. {m.lessons.length} bài, {fmtMin(trackMinutes(m))}</span></span><span className="mr num">{st.passed}/{st.total}</span></summary>
                <p>{m.desc}</p><p><strong>Xong module này:</strong> {m.outcome}</p>
                <ul className="ls">
                  {m.lessons.map(l => <li key={l.id} className={nx.lesson?.id === l.id ? 'here' : ''}><Link to={lessonUrl(l.id)}><StateIcon id={l.id} /><span><span>{lessonNum(l.id)} {l.title}</span><small>{l.can}</small></span><span className="lm">{lessonState(l.id).weak ? 'Cần ôn' : `${duration(l.id)} phút`}</span></Link></li>)}
                  <li className="pj"><Link to={`/du-an/${m.id}`}><span className={`si ${st.project ? 'ok' : ''}`}>{st.project && <ICheck />}</span><span><span>Dự án: {P.title}</span><small>{P.out}</small></span></Link></li>
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
      <section className="sec"><h2>Cuối khóa</h2><p className="sub">{courseDone() ? <>Bạn đã đủ điều kiện. <Link to="/chung-nhan">Xem chứng nhận</Link></> : 'Chứng nhận mở khi xong cả tám module và ba mục dưới đây.'}</p>
        <ul className="ls">{fin.map(([d, t, s, u]) => <li key={t}><Link to={u}><span className={`si ${d ? 'ok' : ''}`}>{d && <ICheck />}</span><span><span>{t}</span><small>{s}</small></span></Link></li>)}</ul></section>

      <section className="sec prose" id="ra-thi-truong">
        <h2>Ra thị trường</h2>
        <p>Xong khóa mới là đủ điều kiện để bắt đầu tập với giao diện thật. Bước này kéo dài vài tháng và tính theo số lệnh, không tính theo ngày.</p>
        <h3>Trước hết là 30 lệnh demo</h3>
        <p>Mục tiêu là làm đúng quy trình mọi lần, chưa phải là lãi. Đọc lại <L id="c7-b3" /> và <L id="c7-b4" /> trước khi bắt đầu.</p>
        <Checklist title="Cổng qua giai đoạn demo" items={DEMO} storeKey="roadmap:6" doneText="Kỷ luật đã đạt. Lợi thế thì chưa kết luận được từ 30 lệnh." waitText="Đủ bốn mục mới nghĩ tới tiền thật." />
        <h3>Lệnh thật đầu tiên</h3>
        {!courseDone() && <aside className="callout warn"><p>Bạn chưa hoàn thành khóa học. Đọc trước thì được, nhưng chưa nên vào lệnh thật.</p></aside>}
        <ol>{FIRST.map(x => <li key={x}>{x}</li>)}</ol>
        <p>Lập lệnh bằng con số trước:</p><OrderPlan />
        <p>Rồi đi qua checklist, thiếu một mục là không vào:</p>
        <Checklist title="Checklist trước khi bấm lệnh" items={PRE_TRADE} storeKey="tools:pretrade" doneText="Đủ 12 mục. Vào đúng khối lượng đã tính, rồi ghi nhật ký." />
        <p>Vào lệnh theo quy trình ở <L id="c5-b9" />, rồi ghi vào <Link to="/nhat-ky">Nhật ký</Link>. Tiêu chí tăng vốn hoặc quay lại demo nằm ở <L id="c7-b4" />.</p>
      </section>
    </main>
  );
}
