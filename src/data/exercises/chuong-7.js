// Bài tập module 8: Hệ thống. Định dạng: SCHEMA.md
import { f, sign, floorStep } from '../../lib/num.js';

const FEE = 0.0005;
const hh = x => `${String(Math.floor(x)).padStart(2, '0')}:${x % 1 ? '30' : '00'}`;

export default {
  'c7-b1': {
    goal: 'Đọc một bộ quy tắc và ra đúng một con số, tìm chỗ còn mơ hồ, rồi viết hệ thống của chính bạn.',
    parts: [
      {
        kind: 'num', id: 'run', title: 'Chạy tay hệ thống mẫu trên một tín hiệu',
        make: r => {
          const long = r.bool(), btc = r.bool(), p = btc ? r.int(50000, 90000, 500) : r.int(1800, 3600, 20), A = btc ? r.int(600, 1200, 50) : r.int(28, 60, 2);
          const skip = r.bool(0.35), k = skip ? r.pick([2.8, 3, 3.3]) : r.pick([1.3, 1.6, 1.9, 2.2, 2.5]), g = Math.round(k * A), dir = long ? 1 : -1, ext = p - dir * g, buf = A / 2, stop = ext - dir * buf, dist = g + buf;
          const cap = r.pick(btc ? [6000, 8000] : [1000, 2000, 3000]), R = cap * 0.01, per = dist + (p + stop) * FEE, q = floorStep(R / per, 0.001), ok = dist <= 3 * A, s = btc ? 'BTC' : 'ETH';
          return {
            q: `Hệ thống mẫu, tín hiệu ${long ? 'long' : 'short'} ${s}: nến H4 đóng ở ${f(p)}, ${long ? 'đáy' : 'đỉnh'} nhịp hồi ${f(ext)}, ATR(14) H4 = ${f(A)}. Vốn ${f(cap)} USDT, rủi ro 1%, phí 0,05% mỗi chiều, bước 0,001.`,
            asks: [
              { id: 's', label: 'Giá dừng lỗ', unit: 'USDT', ans: stop, tol: 0.00005, traps: [[ext, 'Bạn quên vùng đệm. Hệ thống mẫu trừ (short thì cộng) thêm 0,5 × ATR.'], [ext - dir * 0.3 * A, 'Bạn dùng đệm 0,3 ATR của phòng luyện. Bản hệ thống mẫu ghi 0,5 ATR.'], [ext + dir * buf, 'Đệm đặt nhầm phía: dừng lỗ phải nằm ngoài nhịp hồi.']] },
              { id: 'k', label: 'Khoảng dừng lỗ bằng bao nhiêu lần ATR', ans: dist / A, abs: 0.02, traps: [[g / A, 'Bạn đo tới đáy (đỉnh), chưa tính vùng đệm.']] },
              { id: 'q', label: 'Khối lượng (quy tắc bắt bỏ lệnh thì ghi 0)', unit: s, ans: ok ? q : 0, tol: 0.001, traps: ok ? [[floorStep(R / dist, 0.001), 'Bạn quên phí hai chiều.'], [floorStep(R / (g + (p + ext) * FEE), 0.001), 'Bạn tính trên khoảng cách chưa có đệm ATR, nên lệnh to hơn hệ thống cho phép.'], [R / per, 'Chưa làm tròn xuống theo bước 0,001.'], [0, 'Lệnh này không vượt 3 ATR nên quy tắc không bắt bỏ.']] : [[q, `Khoảng dừng lỗ ${f(dist / A)} ATR, lớn hơn 3 ATR. Quy tắc bắt bỏ lệnh, dù phép tính khối lượng đúng.`], [floorStep(R / dist, 0.001), 'Quy tắc 3 ATR bắt bỏ lệnh này trước khi tính khối lượng.']] }
            ],
            hints: ['Dừng lỗ có vùng đệm, và có một điều kiện bắt bỏ lệnh.'],
            steps: [`Đệm: 0,5 × ${f(A)} = ${f(buf)}`, `Dừng lỗ: ${f(ext)} ${long ? '−' : '+'} ${f(buf)} = ${f(stop)}`, `Khoảng dừng lỗ: ${f(dist)} = ${f(dist / A)} ATR`, ok ? `Không quá 3 ATR. Khối lượng: ${f(R)} ÷ (${f(dist)} + ${f((p + stop) * FEE)}) = ${f(R / per, 5)} → ${f(q, 3)} ${s}` : 'Lớn hơn 3 ATR: bỏ lệnh, khối lượng 0. Không bóp dừng lỗ cho vừa.']
          };
        }
      },
      {
        kind: 'pick', id: 'vague', title: 'Tìm những dòng hai người sẽ hiểu khác nhau', q: 'Bản quy tắc của một người học. Chọn hết các dòng chưa trả lời được bằng đúng hoặc sai trên biểu đồ.',
        items: [
          { t: 'Chỉ giao dịch BTCUSDT và ETHUSDT, khung D1 và H4', why: 'Đủ rõ.' },
          { t: 'Long khi nến D1 đóng trên EMA 50 và cấu trúc D1 tăng theo hai đỉnh, hai đáy swing gần nhất', why: 'Đủ rõ: swing đã có định nghĩa 2 nến mỗi bên.' },
          { t: 'Vào khi nến H4 bật lên từ hỗ trợ với lực mua áp đảo', ok: true, why: '"Bật lên" và "áp đảo" không có ngưỡng. Sửa: nến H4 đóng trên đỉnh nến H4 trước.' },
          { t: 'Dừng lỗ dưới đáy nhịp hồi 0,3 × ATR(14) H4', why: 'Đủ rõ, miễn là nhịp hồi có định nghĩa điểm bắt đầu.' },
          { t: 'Nếu dừng lỗ xa quá thì bỏ', ok: true, why: 'Xa quá là bao nhiêu? Sửa: lớn hơn 3 × ATR(14) H4 thì bỏ.' },
          { t: 'Chốt 50% ở 2R, phần còn lại dời dừng lỗ về hòa vốn', why: 'Đủ rõ.' },
          { t: 'Phần còn lại giữ tới khi xu hướng yếu đi', ok: true, why: '"Yếu đi" mỗi người thấy một lúc. Sửa: thoát khi nến H4 đóng dưới đáy swing H4 gần nhất.' },
          { t: 'Hạn chế vào lệnh gần giờ tin', ok: true, why: '"Hạn chế" và "gần" đều mở. Sửa: không mở lệnh từ 30 phút trước tới 30 phút sau CPI.' }
        ]
      },
      {
        kind: 'write', id: 'own', title: 'Viết hệ thống v1.0 của bạn', q: 'Mỗi ô là một phần của hệ thống. Người lạ đọc xong phải chỉ ra cùng một nến vào, cùng một giá dừng lỗ. Bản này sẽ dùng cho bài kiểm chứng và lộ trình.',
        fields: [
          { id: 'market', label: 'Thị trường và khung thời gian', rows: 2, ph: 'Mã …, khung …', min: 15, novague: true, checks: [{ re: /(BTC|ETH|SOL|BNB|USDT|mã|coin)/i, msg: 'Chưa ghi tên mã.' }, { re: /(D1|H4|H1|W1|ngày|giờ)/i, msg: 'Chưa ghi khung thời gian.' }] },
          { id: 'trend', label: 'Khi nào được long, khi nào được short, khi nào không giao dịch', rows: 3, ph: 'Long khi … Short khi … Còn lại …', min: 40, number: true, novague: true, checks: [{ re: /(đóng|đóng cửa)/i, msg: 'Chưa nói dùng giá đóng của nến nào.' }] },
          { id: 'entry', label: 'Tín hiệu vào lệnh', rows: 3, ph: 'Nến … đóng … thì vào bằng lệnh …', min: 40, novague: true, checks: [{ re: /(nến|đóng)/i, msg: 'Tín hiệu phải gắn với một cây nến đã đóng.' }] },
          { id: 'stop', label: 'Dừng lỗ, và khi nào bỏ vì quá xa', rows: 2, ph: 'Dưới … trừ …; bỏ nếu …', min: 30, number: true, novague: true, checks: [{ re: /(bỏ|không vào)/i, msg: 'Chưa ghi trường hợp phải bỏ lệnh.' }] },
          { id: 'size', label: 'Rủi ro mỗi lệnh, số lệnh mở, tổng rủi ro', rows: 2, ph: '…% mỗi lệnh, tối đa … lệnh, tổng …R', min: 20, number: true, novague: true, checks: [{ re: /(%|R\b)/, msg: 'Ghi mức rủi ro bằng % hoặc R.' }] },
          { id: 'exit', label: 'Chốt lời, dời dừng lỗ, thoát theo thời gian', rows: 3, ph: 'Chốt …% ở …R; …', min: 30, number: true, novague: true },
          { id: 'no', label: 'Khi nào không giao dịch dù có tín hiệu', rows: 3, ph: 'Tin …; đã thua …; funding …', min: 30, number: true, novague: true, checks: [{ re: /(tin|CPI|FOMC)/i, msg: 'Chưa có quy tắc quanh giờ tin.' }, { re: /(thua|lỗ)/i, msg: 'Chưa có quy tắc dừng sau khi thua.' }] }
        ],
        model: 'Mã: BTCUSDT, ETHUSDT; D1 chọn hướng, H4 vào lệnh. Long khi cấu trúc D1 tăng (2 đỉnh và 2 đáy swing gần nhất cao dần, chưa nến D1 nào đóng dưới đáy gần nhất) và nến D1 đóng trên EMA 50; short đối xứng; còn lại đứng ngoài. Vào market khi nến H4 đóng trên đỉnh nến H4 trước, sau nhịp hồi sâu ít nhất 2 ATR(14) H4. Dừng lỗ dưới đáy nhịp hồi 0,3 ATR(14) H4; bỏ nếu khoảng dừng lỗ trên 3 ATR hoặc tới đỉnh gần nhất dưới 2R. Rủi ro 0,5% mỗi lệnh, tối đa 2 lệnh, tổng 2R. Chốt 50% ở 2R, dời phần còn lại về hòa vốn rồi theo đáy swing H4; đóng sau 12 nến H4 nếu chưa chạm 1R. Không mở lệnh từ 30 phút trước tới 30 phút sau CPI, bảng lương; dừng ngày sau 2 lệnh thua liên tiếp hoặc −2R; không long khi funding từ 0,05% mỗi 8 giờ. Đây là bản mẫu về cách viết, chưa chứng minh có lợi thế.',
        self: ['Mỗi câu trả lời được bằng đúng hoặc sai khi nhìn một cây nến đã đóng.', 'Tôi đã thử với một biểu đồ cũ và chỉ ra được đúng một nến vào, một giá dừng lỗ.', 'Có tên và số phiên bản; sửa bất kỳ con số nào thì thành phiên bản mới.']
      }
    ]
  },

  'c7-b2': {
    goal: 'Tính được cận dưới và ngưỡng sau khi thử nhiều bộ, rồi kết luận giữ hay bỏ một hệ thống trên dữ liệu chưa xem.',
    parts: [
      {
        kind: 'num', id: 'ci', title: 'Hệ thống này qua được bước nào',
        make: r => {
          const n = r.pick([64, 100, 121, 144, 196, 256, 324, 400]), sd = r.f(1.3, 1.9, 1), g = r.f(0.18, 0.5, 2), stop = r.pick([1, 1.25, 2, 2.5, 4]), fee = r.pick([0.12, 0.14, 0.2]), k = r.pick([4, 5, 8, 10, 20]);
          const c = fee / stop, m = g - c, se = sd / Math.sqrt(n), lo = m - 2 * se, need = (2 * sd / m) ** 2;
          return {
            q: `Backtest ${n} lệnh: trung bình ${sign(g)}R <strong>trước</strong> chi phí, độ lệch chuẩn ${f(sd)}R. Phí và trượt giá hai chiều tổng ${f(fee)}% giá trị lệnh, dừng lỗ trung bình cách ${f(stop)}%. Đây là bộ đẹp nhất trong ${k} bộ tham số đã thử.`,
            asks: [
              { id: 'm', label: 'Kỳ vọng sau chi phí', unit: 'R', ans: m, abs: 0.004, traps: [[g, 'Đây là trước chi phí.'], [g - c / 2, 'Bạn mới trừ một chiều. Đề đã cho tổng hai chiều, chỉ cần chia cho khoảng dừng lỗ.'], [g - fee, 'Bạn trừ thẳng số %. Đổi ra R bằng cách chia cho khoảng dừng lỗ.']] },
              { id: 'lo', label: 'Cận dưới của khoảng 95%', unit: 'R', ans: lo, abs: 0.012, traps: [[m - 2 * sd, 'Bạn quên chia cho √n.'], [m - se, 'Bạn mới trừ một lần sai số chuẩn.'], [g - 2 * se, 'Bạn dùng kỳ vọng trước chi phí.']] },
              { id: 'n', label: 'Số lệnh cần để cận dưới chạm 0, nếu các con số giữ nguyên', unit: 'lệnh', ans: need, tol: 0.05, traps: [[need / 4, 'Bạn quên số 2: công thức là (2 × SD ÷ TB)².'], [2 * sd / m, 'Bạn chưa bình phương.'], [(2 * sd / g) ** 2, 'Bạn dùng kỳ vọng trước chi phí. Chi phí làm số lệnh cần tăng lên.']] },
              { id: 'p', label: 'Bốc thăm phải hơn hệ thống dưới bao nhiêu % thì mới đạt', unit: '%', ans: 5 / k, traps: [[5, `Đó là ngưỡng khi chỉ thử một bộ. Bạn đã thử ${k} bộ.`], [5 * k, 'Bạn nhân thay vì chia. Thử càng nhiều, ngưỡng càng phải chặt.']] }
            ],
            hints: ['Đi đúng thứ tự: chi phí ra R, kỳ vọng ròng, sai số chuẩn, rồi số lần thử.'],
            steps: [`Chi phí: ${f(fee)} ÷ ${f(stop)} = ${f(c, 3)}R`, `Sau chi phí: ${f(g)} − ${f(c, 3)} = ${sign(m, 3)}R`, `Sai số chuẩn: ${f(sd)} ÷ √${n} = ${f(se, 3)}R; cận dưới ${f(m, 3)} − ${f(2 * se, 3)} = ${sign(lo, 3)}R`, `Số lệnh cần: (2 × ${f(sd)} ÷ ${f(m, 3)})² ≈ ${f(need, 0)}`, `Ngưỡng bốc thăm: 5% ÷ ${k} = ${f(5 / k)}%`, `${lo > 0 ? 'Qua bước 2.' : 'Trượt bước 2: khoảng 95% chứa 0.'} Và vì đây là bộ đẹp nhất trong ${k} bộ, con số này còn là số trong mẫu: phải khóa quy tắc rồi thử trên dữ liệu chưa xem.`]
          };
        }
      },
      {
        kind: 'case', id: 'verdict', title: 'Giữ, bỏ, hay chưa kết luận', intro: 'Bốn quyết định trong một dự án kiểm chứng. Mọi số đã trừ chi phí.',
        steps: [
          { s: 'Bạn thử 16 bộ tham số trên 2020–2023. Bộ tốt nhất: 41 lệnh, +1,1R mỗi lệnh. Làm gì tiếp?', opts: [
            { t: 'Chạy demo bộ này ngay, vì +1,1R thừa sức bù mọi sai số', why: 'Bộ đẹp nhất trong 16 bộ gần như chắc chắn được may rủi thổi lên. Bạn sẽ mất nhiều tháng demo cho một con số chưa kiểm.' },
            { t: 'Viết bộ này ra giấy, khóa lại, chạy đúng một lần trên 2024–2026', good: true, why: 'Phần 2020–2023 đã dùng để chọn nên không dùng để chấm được nữa.' },
            { t: 'Thử thêm 30 bộ quanh nó cho tới khi vượt +1,5R', why: 'Càng thử càng khớp với nhiễu. Bạn đang làm con số đẹp hơn và ít đáng tin hơn.' }] },
          { s: 'Ngoài mẫu: 58 lệnh, +0,21R, SD 1,6R. Đọc thế nào?', opts: [
            { t: 'Đạt, vì vẫn dương trên dữ liệu chưa từng xem', why: 'Sai số chuẩn 1,6 ÷ √58 = 0,21R. Khoảng 95% từ −0,21R đến +0,63R, chứa 0.' },
            { t: 'Trượt hẳn, vì giảm từ +1,1R xuống +0,21R', why: 'Giảm mạnh là chuyện thường khi ra ngoài mẫu. Khoảng 95% vẫn có phần dương nên chưa thể nói là không có lợi thế.' },
            { t: 'Chưa kết luận được, khoảng 95% từ −0,21R đến +0,63R', good: true, why: 'Muốn cận dưới lên trên 0 ở mức +0,21R cần khoảng 230 lệnh.' }] },
          { s: 'Bạn chạy cùng bộ đó trên 10 mã khác. Gộp lại 240 lệnh, +0,24R, sai số chuẩn 0,10R. Bốc thăm 200 lần thì 31 lần bằng hoặc hơn hệ thống.', opts: [
            { t: 'Chưa đạt: cận dưới +0,04R, nhưng bốc thăm hơn 15,5%', good: true, why: '31 ÷ 200 = 15,5%, vượt xa 5%. Phần lãi có thể đến từ thị trường tăng, không từ tín hiệu vào.' },
            { t: 'Đạt, vì cận dưới đã lên trên 0 với 240 lệnh', why: 'Mới qua một phép thử. Vào lệnh bừa trong cùng giai đoạn cũng cho kết quả ngang thế 15,5% số lần.' },
            { t: 'Đạt, vì hệ thống hơn bốc thăm 84,5% số lần', why: '84,5% nghe cao, nhưng ngưỡng là hơn 95%. Cứ 6 lần mua bừa thì có một lần ngang bạn.' }] },
          { s: 'Bạn nhận ra: chỉ giữ phía long thì kết quả đẹp hơn hẳn. Dùng nhận xét này thế nào?', opts: [
            { t: 'Bỏ phía short rồi báo kết quả mới của 240 lệnh trên', why: 'Bạn vừa chọn thêm một quy tắc sau khi nhìn kết quả. Số mới lại là số trong mẫu.' },
            { t: 'Ghi thành phiên bản mới, đếm thêm một lần thử, chờ dữ liệu mới để kiểm', good: true, why: 'Nhận định rút từ dữ liệu đã xem chỉ là giả thuyết. Muốn kiểm phải có dữ liệu chưa xem.' },
            { t: 'Bỏ qua, vì hệ thống đã khóa thì không được sửa nữa', why: 'Được sửa, miễn là thành phiên bản mới và kiểm lại từ đầu trên dữ liệu khác.' }] }
        ], need: 4
      },
      {
        kind: 'write', id: 'lab', title: 'Kiểm chứng một hệ thống thật và viết kết luận', q: 'Mở <a href="/luyen-tap/kiem-chung">Phòng kiểm chứng</a>. Chọn bộ tham số trên giai đoạn trước 2024, ghi lại trước khi xem phần sau. Rồi chạy giai đoạn từ 2024 và so với vào lệnh ngẫu nhiên.',
        fields: [
          { id: 'lock', label: 'Quy tắc đã khóa, và đã thử bao nhiêu bộ', rows: 2, ph: 'Phá đỉnh … ngày, thoát … ngày, dừng lỗ … ATR, mã …; đã thử … bộ', min: 35, number: true, checks: [{ re: /ATR/i, msg: 'Chưa ghi khoảng dừng lỗ theo ATR.' }, { re: /(bộ|biến thể|lần)/i, msg: 'Chưa ghi số bộ đã thử.' }] },
          { id: 'out', label: 'Kết quả từ 2024: số lệnh, kỳ vọng, sai số chuẩn, cận dưới', rows: 2, ph: '… lệnh, …R, sai số chuẩn …R, cận dưới …R', min: 30, number: true, checks: [{ re: /cận dưới/i, msg: 'Chưa có cận dưới = kỳ vọng − 2 × sai số chuẩn.' }, { re: /\d+ lệnh/i, msg: 'Chưa ghi số lệnh.' }] },
          { id: 'rand', label: 'Tỷ lệ bốc thăm bằng hoặc hơn, và ngưỡng phải đạt', rows: 2, ph: '…%, ngưỡng 5% ÷ … = …%', min: 15, number: true, checks: [{ re: /%/, msg: 'Ghi bằng %.' }] },
          { id: 'end', label: 'Kết luận: đạt, bỏ, hay chưa đủ dữ liệu. Vì sao', rows: 2, ph: 'Kết luận … vì …', min: 30, checks: [{ re: /(đạt|bỏ|chưa đủ|chưa kết luận)/i, msg: 'Chưa có kết luận rõ một trong ba.' }, { re: /vì/i, msg: 'Chưa nêu lý do.' }] }
        ],
        model: 'Phá đỉnh 55 ngày, thoát 20 ngày, dừng lỗ 2 ATR(20), 12 mã, cả hai chiều; thử 1 bộ, lấy từ quy tắc có sẵn. Từ 2024 đến 26/09/2026: 174 lệnh, +0,34R, sai số chuẩn 0,20R, cận dưới 0,34 − 0,39 = −0,05R. Bốc thăm bằng hoặc hơn 4–7% tùy lần chạy, ngưỡng 5%. Kết luận: chưa đủ, vì cận dưới còn dưới 0 và tỷ lệ bốc thăm nằm ngay ngưỡng. Việc tiếp theo: ghi sổ tín hiệu mới, chưa dùng tiền thật.',
        self: ['Tôi đã ghi quy tắc trước khi xem kết quả từ 2024.', 'Tôi chỉ chạy phần từ 2024 một lần cho bộ đã khóa, hoặc đã ghi rõ số lần chạy.', 'Kết luận khớp với hai con số: cận dưới và tỷ lệ bốc thăm.']
      }
    ]
  },

  'c7-b3': {
    goal: 'Đi trọn một phiên có tin lớn: đổi giờ, đánh dấu vùng cấm, soát lệnh, và biết lúc nào đứng ngoài.',
    parts: [
      {
        kind: 'num', id: 'ban', title: 'Đổi giờ tin và tính vùng cấm',
        make: r => {
          const E = r.pick([
            ['CPI', '10/03/2027', 8.5, 12], ['CPI', '13/04/2027', 8.5, 11], ['CPI', '14/09/2027', 8.5, 11], ['CPI', '10/11/2027', 8.5, 12],
            ['bảng lương', '05/03/2027', 8.5, 12], ['bảng lương', '05/11/2027', 8.5, 11], ['bảng lương', '03/12/2027', 8.5, 12],
            ['FOMC', '27/01/2027', 14, 12], ['FOMC', '17/03/2027', 14, 11], ['FOMC', '28/07/2027', 14, 11], ['FOMC', '17/11/2027', 14, 12]]);
          const [name, day, et, off] = E, fomc = name === 'FOMC', t = (et + off) % 24, other = (et + (off === 12 ? 11 : 12)) % 24, from = t - 0.5, to = t + (fomc ? 1 : 0.5);
          const clock = x => [Math.floor(x) * 100 + (x % 1 ? 30 : 0), `Đúng giờ, nhưng hãy ghi dạng số: ${hh(x)} là ${f(x)}.`];
          const T = (x, list) => [clock(x), ...list].filter(([v]) => Math.abs(v - x) > 0.01);
          return {
            q: `${fomc ? 'Fed ra quyết định lãi suất' : `Mỹ công bố ${name}`} ngày ${day} (ngày bên Mỹ) lúc ${fomc ? '2:00 chiều' : '8:30 sáng'} giờ miền Đông${fomc ? ', họp báo bắt đầu sau đó 30 phút' : ''}. Năm 2027, Mỹ theo giờ mùa hè từ 14/03 tới 06/11. Ghi giờ Việt Nam dạng số: 19:30 là 19,5.`,
            asks: [
              { id: 't', label: 'Giờ công bố', unit: 'giờ', ans: t, tol: 0.0005, traps: T(t, [[other, off === 12 ? 'Bạn dùng giờ mùa hè. Ngày này Mỹ đang theo giờ mùa đông, chênh 12 tiếng.' : 'Bạn dùng giờ mùa đông. Ngày này Mỹ đang theo giờ mùa hè, chênh 11 tiếng.'], [et, 'Đây vẫn là giờ Mỹ.']]) },
              { id: 'a', label: 'Bắt đầu vùng cấm mở lệnh', unit: 'giờ', ans: from, tol: 0.0005, traps: T(from, [[t - 1, 'Quy tắc của khóa là 30 phút trước, không phải 60.'], [t, 'Vùng cấm bắt đầu trước giờ tin, không phải đúng giờ tin.']]) },
              { id: 'b', label: 'Hết vùng cấm', unit: 'giờ', ans: to, tol: 0.0005, traps: T(to, fomc ? [[t + 0.5, 'Đó là lúc họp báo mới bắt đầu. Phải chờ thêm 30 phút.'], [t + 1.5, 'Bạn cộng dư. Họp báo sau quyết định 30 phút, rồi thêm 30 phút.']] : [[t + 1, 'Với CPI và bảng lương chỉ cần 30 phút sau. Mốc họp báo chỉ có ở FOMC.'], [t, 'Vùng cấm còn kéo dài 30 phút sau giờ tin.']]) }
            ],
            hints: ['Ngày này nằm trong hay ngoài khoảng 14/03 đến 06/11?'],
            steps: [`Mỹ đang theo giờ mùa ${off === 12 ? 'đông' : 'hè'}: cộng ${off} tiếng`, `Giờ công bố: ${hh(et)} + ${off} → ${hh(t)}${fomc ? ' ngày hôm sau ở Việt Nam' : ' cùng ngày'}`, `Bắt đầu cấm: ${hh(from)}`, fomc ? `Họp báo lúc ${hh(t + 0.5)}, thêm 30 phút → hết cấm lúc ${hh(to)}` : `Hết cấm: ${hh(to)}`]
          };
        }
      },
      {
        kind: 'order', id: 'flow', title: 'Xếp thứ tự một phiên giao dịch', q: 'Từ lúc ngồi vào bàn tới lúc xong một lệnh.',
        items: [
          { id: 'self', t: 'Tự kiểm tra: ngủ, cảm xúc, có đang trong thời gian nghỉ không' },
          { id: 'news', t: 'Ghi tin 24 giờ tới và vùng cấm theo giờ Việt Nam' },
          { id: 'd1', t: 'Đọc D1: cấu trúc và giá đóng so với EMA 50' },
          { id: 'zone', t: 'Đánh dấu vùng trên H4, đặt cảnh báo, đóng biểu đồ' },
          { id: 'sig', t: 'Cảnh báo kêu: chờ nến H4 đóng, đối chiếu tín hiệu' },
          { id: 'size', t: 'Xác định dừng lỗ, tính khối lượng, đo khoảng tới vật cản' },
          { id: 'list', t: 'Đi checklist trước lệnh, thiếu một mục thì bỏ' },
          { id: 'send', t: 'Đặt lệnh vào kèm dừng lỗ và chốt lời' },
          { id: 'log', t: 'Lệnh đóng: ghi nhật ký, chấm điểm tuân thủ' }
        ],
        before: [
          ['self', 'd1', 'Nếu không đủ điều kiện giao dịch hôm nay thì không cần mở biểu đồ.'], ['news', 'sig', 'Phải biết vùng cấm trước khi có tín hiệu, không phải tra lúc đang muốn vào.'],
          ['d1', 'zone', 'D1 quyết định hướng, rồi mới biết cần tìm vùng nào trên H4.'], ['zone', 'sig', 'Vùng vẽ sau khi có tín hiệu là vùng vẽ để hợp lý hóa lệnh.'],
          ['sig', 'size', 'Chưa có nến tín hiệu thì chưa có giá vào và đáy nhịp hồi để đặt dừng lỗ.'], ['size', 'list', 'Checklist có các mục cần số: khối lượng, đòn bẩy thật, R tới vật cản.'],
          ['list', 'send', 'Checklist làm sau khi đã đặt lệnh thì không chặn được gì.'], ['send', 'log', 'Chưa có lệnh thì chưa có kết quả để ghi.']
        ]
      },
      {
        kind: 'case', id: 'cpi', title: 'Phiên tối có CPI', intro: 'Ngày 13/04/2027. Vốn 3.000 USDT, rủi ro 1%. Sáng nay bạn đã đóng một lệnh −0,9R. Cấu trúc D1 của ETH tăng, giá trên EMA 50.',
        steps: [
          { s: '19:00, nến H4 đóng cho tín hiệu long ETH đủ mọi điều kiện về giá. CPI công bố lúc 19:30.', opts: [
            { t: 'Vào ngay lúc 19:01, vì còn 29 phút nữa mới có tin', why: '19:00 đến 20:00 là vùng cấm. Lệnh vừa mở sẽ ăn trọn cú giật, dừng lỗ có thể trượt xa.' },
            { t: 'Bỏ tín hiệu này, đặt cảnh báo và chờ nến H4 đóng lúc 23:00', good: true, why: 'Đúng quy tắc. Tín hiệu mất đi là chi phí bình thường của việc đứng ngoài giờ tin.' },
            { t: 'Vào nửa khối lượng để giảm rủi ro quanh giờ tin', why: 'Quy tắc là không mở lệnh, không phải mở lệnh nhỏ hơn.' }] },
          { s: '20:05, CPI đã ra, ETH bật 2,5% khỏi vùng, nến 5 phút xanh liên tục. Bạn đã hết vùng cấm.', opts: [
            { t: 'Vào theo đà bằng market, đặt dừng lỗ dưới nến 5 phút', why: 'Hết vùng cấm không có nghĩa là có tín hiệu. Hệ thống đọc nến H4 đã đóng, không đọc nến 5 phút.' },
            { t: 'Vào ở giá này với tín hiệu lúc 19:00, vì D1 vẫn tăng', why: 'Tín hiệu lúc 19:00 đã bỏ. Vào bây giờ thì khoảng dừng lỗ và R:R đều khác.' },
            { t: 'Không làm gì, vì chưa có nến H4 nào đóng sau tin', good: true, why: 'Nến H4 đang chạy tới 23:00 mới đóng.' }] },
          { s: '23:00, nến H4 đóng, có tín hiệu mới. Vào 2.460, dừng lỗ 2.400, đỉnh gần nhất 2.560. Khoảng dừng lỗ 2,1 ATR.', opts: [
            { t: 'Bỏ: tới đỉnh gần nhất chỉ còn khoảng 1,7R', good: true, why: '(2.560 − 2.460) ÷ (2.460 − 2.400) = 1,67R, dưới 2R.' },
            { t: 'Vào: đủ xu hướng, kích hoạt và dừng lỗ dưới 3 ATR', why: 'Thiếu một mục: khoảng tới vật cản phải từ 2R. Checklist thiếu một mục là bỏ.' },
            { t: 'Vào, dời dừng lỗ lên 2.415 để tỷ lệ thành hơn 2R', why: 'Bóp dừng lỗ vào trong nhịp hồi để đẹp phép tính. Điểm sai của ý tưởng vẫn ở 2.400.' }] },
          { s: 'Giả sử đỉnh gần nhất là 2.600 nên lệnh hợp lệ. Khối lượng tối đa bao nhiêu? (R = 30 USDT, phí 0,05% mỗi chiều)', opts: [
            { t: '0,5 ETH, vì 30 ÷ 60 = 0,5', why: 'Quên phí. Mỗi ETH mất 60 + 2,43 = 62,43 USDT, 0,5 ETH mất 31,2 USDT, vượt 1R.' },
            { t: '0,480 ETH, sau khi cộng phí và làm tròn xuống', good: true, why: '30 ÷ 62,43 = 0,4805 → 0,480 ETH. Thêm lệnh này, cả ngày rủi ro 0,9 + 1 = 1,9R, vẫn dưới 2R.' },
            { t: '0,528 ETH, vì hôm nay còn được mất 1,1R', why: 'Giới hạn ngày còn 1,1R, nhưng mỗi lệnh vẫn không quá 1R.' }] }
        ], need: 4
      }
    ]
  },

  'c7-b4': {
    goal: 'Chấm được một hồ sơ theo cửa chuyển giai đoạn, tính thời gian thật của lộ trình và viết kế hoạch của mình.',
    parts: [
      {
        kind: 'sort', id: 'gate', title: 'Tám hồ sơ: sang tiền thật, ở lại hay dừng', q: 'Cửa: từ 100 lệnh backtest ngoài mẫu, cận dưới trên 0, bốc thăm dưới 5% ÷ số bộ đã thử, từ 30 lệnh demo, tuân thủ từ 90%, 0 lần vi phạm rủi ro. Không nói số bộ thì là 1.', need: 7,
        groups: [['go', 'Sang tiền thật 0,25–0,5%'], ['stay', 'Ở lại, chưa đủ'], ['stop', 'Dừng tiền thật']],
        items: [
          { t: 'Backtest 220 lệnh, +0,31R, sai số chuẩn 0,11R, bốc thăm hơn 2%. Demo 32 lệnh, tuân thủ 94%, 0 vi phạm', g: 'go', why: 'Cận dưới 0,31 − 0,22 = +0,09R, các cửa khác đều đạt. Bắt đầu ở 0,25–0,5%.' },
          { t: 'Backtest 140 lệnh, +0,28R, sai số chuẩn 0,15R, bốc thăm hơn 4%. Demo 45 lệnh, tuân thủ 96%', g: 'stay', why: 'Cận dưới 0,28 − 0,30 = −0,02R. Cần thêm lệnh, không cần thêm niềm tin.' },
          { t: 'Backtest 300 lệnh, +0,25R, sai số chuẩn 0,08R, bốc thăm hơn 3%, đã thử 12 bộ. Demo 30 lệnh, tuân thủ 93%', g: 'stay', why: 'Ngưỡng bốc thăm là 5% ÷ 12 ≈ 0,4%. 3% chưa đạt. Phải kiểm bộ này trên dữ liệu mới.' },
          { t: 'Backtest qua mọi cửa. Demo 31 lệnh, tuân thủ 97%, một lần quên đặt dừng lỗ', g: 'stay', why: 'Vi phạm quy tắc rủi ro phải là 0. Với tiền thật, một lần quên có thể mất nhiều hơn 30 lệnh kia cộng lại.' },
          { t: 'Đã qua mọi cửa. 130 lệnh thật cùng hệ thống, kỳ vọng −0,06R, tuân thủ 92%', g: 'stop', why: 'Trên 100 lệnh thật, làm đúng quy tắc mà kỳ vọng vẫn dưới 0.' },
          { t: 'Tiền thật 26 lệnh, tài khoản từ đỉnh 2.000 còn 1.570 USDT', g: 'stop', why: 'Sụt 21,5%, đã qua mốc 20%. Số lệnh ít không phải lý do để tiếp tục.' },
          { t: 'Backtest 410 lệnh, +0,19R, sai số chuẩn 0,07R, bốc thăm hơn 1%, đã thử 3 bộ. Demo 40 lệnh, −0,05R, sai số chuẩn 0,22R, tuân thủ 91%, 0 vi phạm', g: 'go', why: 'Ngưỡng 5% ÷ 3 ≈ 1,7%, đạt. Demo âm nhẹ nhưng còn trong 2 lần sai số chuẩn: 0,19 − 0,44 = −0,25R.' },
          { t: 'Chưa backtest. Demo 18 lệnh, +0,9R mỗi lệnh, tuân thủ 100%', g: 'stay', why: '18 lệnh đẹp không thay được backtest, và chưa đủ 30 lệnh demo.' }
        ]
      },
      {
        kind: 'num', id: 'time', title: 'Lộ trình của bạn thật sự dài bao lâu',
        make: r => {
          const s = r.pick([16, 24, 40, 63, 67]), cap = r.pick([10, 20, 30, 50]), ret = r.pick([2, 3, 4, 5]), days = r.pick([90, 120, 180]), h = r.pick([0.5, 1, 1.5]);
          const wk = 30 / s * 52, mo = 50 / s * 12, earn = cap * 1e6 * ret / 100, hours = days * h;
          return {
            q: `Hệ thống cho khoảng ${s} lệnh mỗi năm. Bạn cần 30 lệnh demo rồi 20 lệnh thật. Bạn có ${cap} triệu đồng, mỗi ngày bỏ ra ${f(h)} giờ. Giả sử sau ${days} ngày lãi ròng ${ret}%.`,
            asks: [
              { id: 'w', label: 'Số tuần để có 30 lệnh demo', unit: 'tuần', ans: wk, tol: 0.03, traps: [[30 / s * 12, 'Đây là số tháng. Một năm có 52 tuần.'], [s / 30 * 52, 'Bạn chia ngược: lấy số lệnh cần chia cho số lệnh mỗi năm.']] },
              { id: 'm', label: 'Số tháng để xong cả 50 lệnh', unit: 'tháng', ans: mo, tol: 0.03, traps: [[30 / s * 12, 'Bạn mới tính 30 lệnh demo, chưa có 20 lệnh thật.']] },
              { id: 'e', label: `Thu nhập mỗi giờ trong ${days} ngày đó`, unit: 'đồng', ans: earn / hours, tol: 0.015, traps: [[earn, 'Đây là tổng tiền lãi, chưa chia cho số giờ.'], [earn / days, 'Bạn chia cho số ngày. Mỗi ngày bạn bỏ ra ' + f(h) + ' giờ.'], [earn / hours * 10, 'Bạn đếm thiếu mười lần số giờ.']] }
            ],
            hints: ['Lấy số lệnh cần chia cho số lệnh mỗi năm trước, rồi mới đổi ra tuần, tháng.'],
            steps: [`30 ÷ ${s} = ${f(30 / s)} năm × 52 = ${f(wk, 0)} tuần`, `50 ÷ ${s} = ${f(50 / s)} năm × 12 = ${f(mo, 1)} tháng`, `Lãi: ${cap} triệu × ${ret}% = ${f(earn, 0)} đồng; số giờ: ${days} × ${f(h)} = ${f(hours)}`, `Mỗi giờ: ${f(earn / hours, 0)} đồng. Thiếu lệnh thì kéo dài thời gian, không hạ số lệnh.`]
          };
        }
      },
      {
        kind: 'write', id: 'plan', title: 'Viết kế hoạch và điểm dừng của bạn', q: 'Bản này viết lúc bình tĩnh, để đọc lại lúc đang thua hoặc đang thắng.',
        fields: [
          { id: 'now', label: 'Tôi đang ở đâu, còn thiếu gì để qua cửa', rows: 2, ph: 'Đã có … lệnh backtest, … lệnh demo; thiếu …', min: 30, number: true, checks: [{ re: /(thiếu|cần|chưa)/i, msg: 'Chưa nêu phần còn thiếu.' }] },
          { id: 'go', label: 'Tôi chỉ dùng tiền thật khi', rows: 3, ph: 'Backtest … lệnh, cận dưới …; demo … lệnh, tuân thủ …%', min: 50, number: true, novague: true, checks: [{ re: /100/, msg: 'Chưa có mức tối thiểu 100 lệnh backtest.' }, { re: /30/, msg: 'Chưa có 30 lệnh demo.' }, { re: /90/, msg: 'Chưa có tỷ lệ tuân thủ 90%.' }] },
          { id: 'stop', label: 'Tôi dừng tiền thật khi', rows: 2, ph: 'Sụt …% từ đỉnh, hoặc …', min: 30, number: true, novague: true, checks: [{ re: /%/, msg: 'Chưa có mức sụt giảm bằng %.' }] },
          { id: 'b', label: 'Kế hoạch B nếu không có lợi thế', rows: 2, ph: 'Mỗi tháng … đồng, ngày …, vào …', min: 25, number: true, novague: true }
        ],
        model: 'Hiện có 0 lệnh backtest ngoài mẫu và 6 lệnh demo; thiếu cả hai cửa. Chỉ dùng tiền thật khi: từ 100 lệnh ngoài mẫu với cận dưới trên 0, bốc thăm hơn dưới 5%, 30 lệnh demo tuân thủ từ 90%, 0 lần vi phạm rủi ro; bắt đầu 0,25% mỗi lệnh. Dừng tiền thật khi sụt 20% từ đỉnh, hoặc sau 100 lệnh thật kỳ vọng từ 0 trở xuống, hoặc tuân thủ dưới 80% hai tháng liền. Kế hoạch B: mỗi tháng 1 triệu đồng tiền nhàn rỗi, ngày 5, mua định kỳ; xóa ứng dụng futures.',
        self: ['Người khác đọc bản này biết chính xác khi nào tôi phải dừng.', 'Số tiền trong kế hoạch là tiền tôi chấp nhận mất hết, không vay.', 'Tôi đã đặt ngày xem lại đầu tiên vào lịch.']
      }
    ]
  }
};
