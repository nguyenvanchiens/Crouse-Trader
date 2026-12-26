import { useState } from 'react';
import { Link } from 'react-router-dom';
import { C, flat, fmtMin, lessonNum, lessonUrl, totalMinutes, totalParts, totalSources, trackMinutes } from '../lib/course.js';
import { learner, useStore } from '../lib/store.js';
import { lessonState, nextStep, SKILLS } from '../lib/progress.js';
import { useTitle, useUI } from '../lib/ui.jsx';
import ChartTask from '../components/ChartTask.jsx';
import { PositionSize } from '../components/Tools.jsx';
import { newSeed } from '../lib/rng.js';

const FACTS = [
  { n: '74–89%', t: 'tài khoản nhỏ lẻ giao dịch CFD có đòn bẩy tại EU thường thua lỗ, theo phân tích của các cơ quan quản lý.', s: 'ESMA, 2018', u: 'https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors' },
  { n: '97%', t: 'người day trade hợp đồng tương lai ở Brazil kiên trì trên 300 ngày bị lỗ. Khoảng 1% kiếm hơn mức lương tối thiểu.', s: 'Chague, De-Losso, Giovannetti, 2019', u: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3423101' },
  { n: 'Dưới 1%', t: 'day trader Đài Loan giai đoạn 1992–2006 có lợi nhuận vượt trội, lặp lại được sau phí.', s: 'Barber, Lee, Liu, Odean, 2014', u: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=529063' },
  { n: '19 tỷ USD', t: 'vị thế đòn bẩy bị thanh lý trong khoảng 24 giờ ngày 10/10/2025, hơn 1,6 triệu tài khoản.', s: 'CoinGecko', u: 'https://www.coingecko.com/learn/october-10-crypto-crash-explained' }
];
const RULES = [
  ['Dừng lỗ có trước, khối lượng có sau.', 'Dừng lỗ nằm ở nơi ý tưởng sai. Khối lượng tính từ khoảng cách đó, không từ số tiền bạn muốn kiếm.'],
  ['Mỗi lệnh chỉ mất 0,5–1% tài khoản.', 'Mười lệnh thua liên tiếp vẫn còn hơn 90% vốn, đủ để sửa sai và đi tiếp.'],
  ['Đòn bẩy chỉ quyết định ký quỹ và giá thanh lý.', 'Rủi ro nằm ở giá trị vị thế so với vốn, không ở con số trên thanh trượt.'],
  ['Không đủ điều kiện thì không có lệnh.', 'Đứng ngoài là một quyết định. Lỡ thì bỏ, không đuổi giá.'],
  ['Ghi mọi lệnh, nhất là lệnh thua.', 'Không đo thì không biết mình đang mất tiền vì đâu.']
];
const n = id => lessonNum(id), A = ({ id, children }) => <Link to={lessonUrl(id)}>{children || `bài ${n(id)}`}</Link>;
const FAQ = [
  ['Tôi chưa biết gì về crypto, học được không?', <>Được. Module 1 bắt đầu từ cách giá được tạo ra và sàn vận hành ra sao. Bạn chỉ cần cộng trừ nhân chia và một máy tính cầm tay.</>],
  ['Có gọi kèo hay khuyên mua coin nào không?', <>Không. Giá trong ví dụ là giả định, biểu đồ luyện tập là dữ liệu quá khứ đã giấu tên. Mục tiêu là bạn tự ra quyết định theo quy trình của mình.</>],
  ['Học xong có chắc kiếm được tiền không?', <>Không. Khóa học dạy và kiểm tra bạn làm đúng quy trình, giữ rủi ro nhỏ và tự kiểm chứng một hệ thống. Hệ thống mẫu ở <A id="c7-b1" /> khi backtest trên BTC, ETH 2020–2026 chỉ gần hòa vốn sau phí. Bộ quy tắc của phòng luyện cũng chưa chứng minh được lợi thế. Lợi nhuận chỉ đến nếu bạn tìm và kiểm chứng được một lợi thế thật (<A id="c7-b2" />).</>],
  ['Vì sao đọc xong bài mà chưa được tính đạt?', <>Bài chỉ đạt khi bạn làm qua các phần bài tập và trả lời đúng ít nhất 3 trong 4 câu kiểm tra. Đọc hiểu và làm được là hai việc khác nhau.</>],
  ['Có nên giao dịch futures ngay không?', <>Chưa. Học hết module 6, làm ít nhất 30 lệnh demo có ghi nhật ký, rồi mới dùng tiền thật với rủi ro 0,25–0,5% mỗi lệnh. Tiêu chí từng bước ở <A id="c7-b4" /> và mục <Link to="/lo-trinh#ra-thi-truong">Ra thị trường</Link>.</>],
  ['Tôi chỉ đánh lệnh 10–20 USDT ký quỹ, có ổn không?', <>Có thể, nếu bạn hiểu rủi ro thật bằng ký quỹ × đòn bẩy × khoảng dừng lỗ. Với lệnh nhỏ, phí là thứ đáng lo nhất: dừng lỗ quá sát với lệnh market có thể mất 20–40% số tiền rủi ro cho phí. <A id="c5-b12" /> có quy trình từng bước cho lệnh nhỏ, <A id="c5-b13" /> cho lệnh lớn hơn.</>],
  ['Giao dịch crypto ở Việt Nam có hợp pháp không?', <>Việt Nam đang thí điểm thị trường tài sản mã hóa theo Nghị quyết 05/2025/NQ-CP. Tóm tắt các văn bản tới 26/12/2026 ở <A id="c1-b6" />. Khóa học không phải tư vấn pháp lý.</>],
  ['Dữ liệu học của tôi lưu ở đâu?', <>Trên trình duyệt bạn đang dùng, không gửi đi đâu. Đổi máy hoặc xóa dữ liệu trình duyệt thì mất, nên hãy tải bản sao lưu ở trang <Link to="/hoc-cua-toi#sao-luu">Của tôi</Link>.</>]
];

export default function Home() {
  useStore();
  useTitle();
  const { start } = useUI(), nx = nextStep(), on = learner.isEnrolled();
  const [seed, setSeed] = useState(newSeed), [ans, setAns] = useState(null);
  const cta = on ? <Link className="btn primary lg" to={nx.url}>{nx.cta}</Link> : <button type="button" className="btn primary lg" onClick={start}>Bắt đầu học miễn phí</button>;
  return (
    <main id="main" className="home">
      <section className="hero wrap">
        <div className="hero-t">
          <h1>Nến này vừa đóng. Bạn vào lệnh hay đứng ngoài?</h1>
          <p className="lede">Khóa học giao dịch crypto Spot và Futures bằng tiếng Việt. Bạn học bằng cách ra quyết định trên biểu đồ thật, tính lệnh bằng số thật, và chỉ qua bài khi làm được.</p>
          <div className="hero-a">{cta}<Link className="btn lg" to="/lo-trinh">Xem lộ trình</Link></div>
        </div>
        <div className="part hero-w"><div className="part-body">
          <ChartTask key={seed} task="decide" seed={seed} h={240} onDone={ok => setAns(ok)} />
          {ans !== null
            ? <div className="part-act"><button type="button" className="btn" onClick={() => { setSeed(newSeed()); setAns(null); }}>Thử biểu đồ khác</button><p className="mini">Năm điều kiện này được dạy từ <A id="c2-b2" /> tới <A id="c5-b5" />.</p></div>
            : <p className="mini">Nến thật từ 2020–2026, đã giấu tên. Đoán cũng được, phần giải thích sẽ cho bạn biết quy tắc nhìn vào đâu.</p>}
        </div></div>
      </section>

      <section className="wrap sec"><h2>Học xong, bạn phải tự làm được năm việc này</h2>
        <p className="sub">Mỗi việc có bài dạy và bài kiểm tra riêng. Chưa làm được thì khóa học chưa coi là xong.</p>
        <ol className="can">{SKILLS.map(s => <li key={s.id}><strong>{s.name}</strong><p>{s.test}</p></li>)}</ol></section>

      <section className="wrap sec" id="chuong-trinh"><h2>Lộ trình</h2>
        <p className="sub">{C.length} module, {flat.length} bài, {totalParts} phần bài tập, khoảng {fmtMin(Math.round(totalMinutes() / 60) * 60)} đọc. Cuối mỗi module là một dự án.</p>
        <ol className="route">{C.map(m => {
          const ok = m.lessons.filter(l => lessonState(l.id).passed).length;
          return <li key={m.id} className={nx.module?.id === m.id && on ? 'here' : ''}><Link to={`/lo-trinh#${m.id}`}><span className="rn">{m.no}</span><span><strong>{m.name}</strong><span>{m.outcome}</span></span><span className="rm">{ok ? `${ok}/${m.lessons.length} bài đạt` : `${m.lessons.length} bài, ${fmtMin(trackMinutes(m))}`}</span></Link></li>;
        })}</ol></section>

      <section className="wrap sec"><h2>Vài con số trước khi nạp tiền</h2>
        <dl className="facts">{FACTS.map(x => <div key={x.n}><dt>{x.n}</dt><dd>{x.t} <a href={x.u} target="_blank" rel="noopener">{x.s}</a></dd></div>)}</dl></section>

      <section className="wrap sec"><h2>Bạn nên vào lệnh bao nhiêu?</h2>
        <p className="sub">Phép tính dùng nhiều nhất trong khóa. Nhập vốn, mức rủi ro và dừng lỗ của một lệnh bạn đang nghĩ tới. <Link to="/cong-cu">Xem các công cụ khác</Link></p><PositionSize /></section>

      <section className="wrap sec"><h2>Năm nguyên tắc không thương lượng</h2><ul className="rules">{RULES.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul></section>

      <section className="wrap sec"><h2>Pháp lý tại Việt Nam, tính tới 26/12/2026</h2>
        <ul className="law">
          <li><strong>Nghị quyết 05/2025/NQ-CP:</strong> thí điểm thị trường tài sản mã hóa 5 năm, giao dịch qua tổ chức được Bộ Tài chính cấp phép, bằng đồng Việt Nam.</li>
          <li><strong>Nghị định 284/2026/NĐ-CP</strong>, hiệu lực từ 01/09/2026: giao dịch ngoài tổ chức được cấp phép có thể bị phạt 15–25 triệu đồng với cá nhân (tổ chức gấp đôi). Chế tài áp dụng sau 6 tháng kể từ khi tổ chức đầu tiên được cấp phép; theo tin tới ngày 19/12/2026 thì chưa tổ chức nào được cấp.</li>
          <li><strong>Thông tư 32/2026/TT-BTC:</strong> thuế thu nhập cá nhân 0,1% trên giá chuyển nhượng từng lần.</li>
        </ul>
        <p className="sub">Các văn bản này chưa nói tới hợp đồng tương lai. Đọc <A id="c1-b6" /> trước khi quyết định.</p></section>

      <section className="wrap sec"><h2>Câu hỏi thường gặp</h2><div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

      <section className="wrap sec last"><h2>{on ? nx.title : 'Bài đầu tiên: vì sao đa số thua'}</h2><p className="sub">{on ? nx.why : `Khoảng ${fmtMin(flat[0].meta.min)} đọc và hai phần bài tập. Không cần nạp tiền, không cần tài khoản. Các số liệu trong khóa dẫn từ ${totalSources} nguồn.`}</p>{cta}</section>
    </main>
  );
}
