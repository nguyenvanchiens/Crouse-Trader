// Dự án cuối mỗi module và hồ sơ tổng hợp. Dùng cùng định dạng với bài tập (src/data/exercises/SCHEMA.md).
import { f, floorStep } from '../lib/num.js';
import { orderAsks, orderCase, orderGiven, orderSteps } from '../lib/orderDrill.js';

export default {
  m1: {
    title: 'Hồ sơ trước khi nạp tiền',
    out: 'Một trang ghi rõ bạn giao dịch để làm gì, ở đâu, chịu mất tối đa bao nhiêu, và điều gì khiến bạn không nạp.',
    parts: [
      { kind: 'num', id: 'cost', title: 'Tính chi phí một năm trước khi có lệnh nào lãi',
        make: r => {
          const cap = r.pick([500, 1000, 2000]), n = r.int(10, 40, 5), k = r.pick([0.2, 0.3, 0.5]), size = cap * k, fee = 0.1, tax = 0.1;
          const a = size * fee / 100 * 2 * n * 12, b = size * tax / 100 * n * 12, t = (a + b) / cap * 100;
          return {
            q: `Kế hoạch spot: mỗi tháng ${n} vòng mua rồi bán, mỗi vòng ${f(size)} USDT. Giả định thuế 0,1% trên giá trị mỗi lần bán và giá mua bán bằng nhau.`,
            given: [['Vốn', `${f(cap)} USDT`], ['Phí sàn', '0,1% mỗi chiều'], ['Thời gian', '12 tháng']],
            asks: [
              { id: 'fee', label: 'Tổng phí sàn', unit: 'USDT', ans: a, traps: [[a / 2, 'Mới tính một chiều. Mỗi vòng trả phí khi mua và khi bán.'], [a / 12, 'Đây là một tháng, đề hỏi cả năm.']] },
              { id: 'tax', label: 'Tổng thuế', unit: 'USDT', ans: b, traps: [[b * 2, 'Thuế tính trên lần bán, không tính lần mua.'], [b / 12, 'Đây là một tháng.']] },
              { id: 'pct', label: 'Tổng chi phí so với vốn', unit: '%', ans: t, abs: 0.2, traps: [[a / cap * 100, 'Mới có phí, chưa cộng thuế.']] }
            ],
            hints: ['Tính cho một vòng trước, rồi nhân số vòng trong năm.', 'Một vòng: hai lần phí, một lần thuế.'],
            steps: [`Số vòng: ${n} × 12 = ${n * 12}`, `Phí: ${f(size)} × 0,1% × 2 × ${n * 12} = ${f(a)} USDT`, `Thuế: ${f(size)} × 0,1% × ${n * 12} = ${f(b)} USDT`, `Tổng ${f(a + b)} ÷ ${f(cap)} = ${f(t, 1)}% vốn. Giao dịch phải lãi hơn mức này mới bắt đầu có lời.`]
          };
        } },
      { kind: 'pick', id: 'audit', title: 'Tìm lỗ hổng trong cách A chuẩn bị', q: 'A sắp nạp 40 triệu. Chọn mọi việc phải sửa trước khi nạp.',
        items: [
          { t: 'Dùng cùng mật khẩu cho email và tài khoản sàn, vì đã bật xác thực hai lớp', ok: true, why: 'Lộ một nơi là mất cả hai, mà email lại là đường đặt lại mật khẩu sàn.' },
          { t: 'Nhận mã xác thực qua tin nhắn SMS', ok: true, why: 'SIM có thể bị chiếm. Dùng ứng dụng tạo mã hoặc khóa bảo mật.' },
          { t: 'Chụp ảnh cụm từ khôi phục và lưu vào thư viện ảnh có đồng bộ', ok: true, why: 'Ai vào được tài khoản đám mây là lấy được ví. Chép ra giấy, cất hai nơi.' },
          { t: 'Vay 15 trong 40 triệu, dự tính trả sau ba tháng', ok: true, why: 'Tiền có hạn trả buộc bạn bán sai lúc. Chỉ dùng tiền mất được mà không ảnh hưởng sinh hoạt.' },
          { t: 'Nạp thử một khoản nhỏ, rút ra lại rồi mới nạp phần còn lại', why: 'Nên làm: kiểm tra cả đường vào lẫn đường ra.' },
          { t: 'Lưu địa chỉ rút vào danh sách cho phép, có thời gian chờ', why: 'Nên làm: kẻ chiếm tài khoản không rút ngay được.' },
          { t: 'Ghi lại mọi lần nạp, rút, mua, bán để sau này kê khai', why: 'Nên làm: thiếu sổ thì không chứng minh được giá vốn hay nguồn tiền.' }
        ] },
      { kind: 'write', id: 'page', title: 'Viết hồ sơ một trang của bạn', q: 'Viết cho chính bạn đọc lại lúc đang lỗ. Con số cụ thể, không cần câu hay.',
        fields: [
          { id: 'why', label: 'Bạn đang làm việc nào: đầu tư dài hạn, giao dịch, hay thử học? Trong bao lâu?', min: 40, number: true, rows: 2, ph: 'Ví dụ: học giao dịch trên demo 3 tháng, chưa đặt mục tiêu lãi' },
          { id: 'max', label: 'Số tiền mất hết vẫn sống bình thường, và nó bằng bao nhiêu phần tiền tiết kiệm', min: 25, number: true, rows: 2 },
          { id: 'where', label: 'Nền tảng bạn định dùng, tình trạng pháp lý bạn đã tra và ngày tra', min: 40, number: true, rows: 2 },
          { id: 'no', label: 'Ba điều kiện mà gặp một trong số đó bạn sẽ không nạp thêm tiền', min: 60, number: true, novague: true, rows: 3 }
        ],
        model: '<p>Tôi học giao dịch trên demo 3 tháng, từ 01/01 tới 31/03. Tối đa 12 triệu, bằng 8% tiền tiết kiệm; mất hết tôi vẫn đủ 6 tháng sinh hoạt. Định dùng sàn X; tra ngày 26/12/2026: chưa có tổ chức nào tại Việt Nam được cấp phép, cá nhân giao dịch ngoài tổ chức được cấp phép có thể bị phạt 15–25 triệu khi quy định có hiệu lực áp dụng.</p><p>Không nạp thêm nếu: chưa đủ 30 lệnh demo có ghi nhật ký; đã lỗ 10% số vốn; hoặc cần tới số tiền này trong 6 tháng tới.</p>',
        self: ['Người khác đọc sẽ biết chính xác khi nào tôi phải dừng.', 'Số tiền tối đa không gồm tiền vay hay tiền có việc phải dùng trong 6 tháng.', 'Tôi đã tự tra tình trạng pháp lý, không chép lại từ quảng cáo.'] }
    ]
  },
  m2: {
    title: 'Đọc biểu đồ lạ',
    out: 'Mười biểu đồ bạn chưa từng thấy, đọc đúng cấu trúc và vùng, rồi viết kịch bản có điểm sai rõ ràng.',
    parts: [
      { kind: 'chart', id: 'trend', task: 'trend', title: 'Gắn nhãn sáu biểu đồ ngày', q: 'Nhìn hai đỉnh và hai đáy swing gần nhất, rồi xem đã có nến đóng qua mức quan trọng chưa.', n: 6, need: 5 },
      { kind: 'chart', id: 'flip', task: 'flip', title: 'Chỉ ra mức làm nhãn sai', q: 'Kéo đường ngang tới mức mà một nến ngày đóng qua thì bạn phải bỏ nhãn hiện tại.', n: 2, need: 2 },
      { kind: 'chart', id: 'zone', task: 'zone', title: 'Vẽ vùng giá', q: 'Kéo hai cạnh để ôm ít nhất hai lần phản ứng cùng loại.', n: 2, need: 2 },
      { kind: 'write', id: 'plan', title: 'Viết kịch bản cho một biểu đồ thật', q: 'Mở một cặp bạn quan tâm trên TradingView, khung D1. Viết những gì bạn thấy trước khi giá đi tiếp.',
        fields: [
          { id: 'see', label: 'Cặp, ngày xem, nhãn cấu trúc và bốn mức swing bạn dùng để gắn nhãn', min: 50, number: true, rows: 3 },
          { id: 'zone', label: 'Hai vùng giá đáng chú ý, mỗi vùng ghi hai cạnh và số lần phản ứng', min: 40, number: true, rows: 2 },
          { id: 'if', label: 'Nếu… thì…: hai kịch bản, mỗi kịch bản có điều kiện đóng nến cụ thể', min: 80, number: true, novague: true, rows: 4 },
          { id: 'wrong', label: 'Mức giá làm nhãn của bạn sai', min: 10, number: true, rows: 1 }
        ],
        model: '<p>ETHUSDT, 20/12. Đỉnh 3.120 rồi 3.310, đáy 2.840 rồi 2.960: nhãn tăng. Vùng 2.930–2.990 (3 đáy), vùng 3.290–3.340 (2 đỉnh).</p><p>Nếu nến H4 đóng trên 3.340 với volume từ 1,5 lần trung bình 20 nến, tôi chờ giá về kiểm tra lại vùng đó. Nếu nến D1 đóng dưới 2.960, tôi đổi nhãn thành không rõ và ngừng tìm long.</p><p>Mức làm nhãn sai: 2.960, tính theo giá đóng D1.</p>',
        self: ['Bốn mức swing đều cao (thấp) hơn hẳn hai nến mỗi bên.', 'Hai kịch bản đi về hai hướng khác nhau.', 'Tôi đã ghi ngày để một tuần sau quay lại đối chiếu.'] }
    ]
  },
  m3: {
    title: 'Bảng rủi ro cá nhân',
    out: 'Bảng số của riêng bạn: 1R, giới hạn ngày và tuần, mốc giảm rủi ro, dùng cho mọi lệnh về sau.',
    parts: [
      { kind: 'num', id: 'table', title: 'Lập bảng giới hạn cho một tài khoản',
        make: r => {
          const acc = r.pick([600, 800, 1200, 1500, 2500, 4000]), p = r.pick([0.5, 1]), R = acc * p / 100, k = Math.ceil(Math.log(0.9) / Math.log(1 - p / 100) - 1e-9);
          return {
            q: `Tài khoản ${f(acc)} USDT, rủi ro ${f(p)}% mỗi lệnh. Giới hạn theo quy tắc của khóa: −2R mỗi ngày, −5R mỗi tuần, sụt 10% thì giảm nửa rủi ro.`,
            asks: [
              { id: 'r', label: '1R', unit: 'USDT', ans: R, traps: [[acc * p, 'Phần trăm phải chia 100.']] },
              { id: 'd', label: 'Lỗ tối đa một ngày', unit: 'USDT', ans: 2 * R, traps: [[3 * R, '3 là số lệnh tối đa mỗi ngày, giới hạn lỗ là 2R.'], [5 * R, 'Đây là giới hạn tuần.']] },
              { id: 'w', label: 'Lỗ tối đa một tuần', unit: 'USDT', ans: 5 * R, traps: [[14 * R, 'Giới hạn tuần không phải giới hạn ngày nhân 7.']] },
              { id: 'k', label: 'Sau bao nhiêu lệnh thua liên tiếp thì sụt quá 10% (rủi ro tính trên vốn còn lại)', unit: 'lệnh', ans: k, tol: 0, traps: [[Math.round(10 / p), 'Mỗi lệnh sau mất ít hơn một chút vì vốn đã giảm, nên cần thêm lệnh nữa mới tới 10%.']] }
            ],
            hints: ['1R = vốn × % rủi ro.', 'Sau n lệnh thua, vốn còn (1 − rủi ro)^n. Tìm n nhỏ nhất làm nó xuống dưới 0,9.'],
            steps: [`1R = ${f(acc)} × ${f(p)}% = ${f(R)} USDT`, `Ngày: 2 × ${f(R)} = ${f(2 * R)}. Tuần: 5 × ${f(R)} = ${f(5 * R)}`, `(1 − ${f(p / 100, 3)})^${k - 1} = ${f((1 - p / 100) ** (k - 1), 4)}, (1 − ${f(p / 100, 3)})^${k} = ${f((1 - p / 100) ** k, 4)}: vượt mốc 10% ở lệnh thứ ${k}`]
          };
        } },
      { kind: 'num', id: 'two', title: 'Hai lệnh cùng 1R, hai khối lượng khác nhau',
        make: r => {
          const R = r.pick([8, 10, 12, 15, 20]), E = r.int(48000, 82000, 1000), a = r.pick([0.8, 1, 1.2]), b = r.pick([2.4, 3, 3.5]);
          const q = s => { const S = E * (1 - s / 100); return floorStep(R / (E - S + (E + S) * 0.0005), 0.001); }, q1 = q(a), q2 = q(b), raw = s => floorStep(R / (E * s / 100), 0.001);
          return {
            q: `1R = ${f(R)} USDT, long BTC tại ${f(E)}, phí 0,05% mỗi chiều, làm tròn xuống theo bước 0,001 BTC.`,
            given: [['Lệnh thứ nhất', `dừng lỗ ${f(E * (1 - a / 100), 1)}, cách ${f(a)}%`], ['Lệnh thứ hai', `dừng lỗ ${f(E * (1 - b / 100), 1)}, cách ${f(b)}%`]],
            asks: [
              { id: 'a', label: 'Khối lượng lệnh thứ nhất', unit: 'BTC', ans: q1, abs: 0.0004, tol: 0.001, traps: raw(a) !== q1 ? [[raw(a), 'Thiếu phí hai chiều nên khối lượng bị lớn hơn mức cho phép.']] : [] },
              { id: 'b', label: 'Khối lượng lệnh thứ hai', unit: 'BTC', ans: q2, abs: 0.0004, tol: 0.001, traps: raw(b) !== q2 ? [[raw(b), 'Thiếu phí hai chiều.']] : [] }
            ],
            hints: ['Lỗ mỗi BTC = khoảng dừng lỗ + (giá vào + giá dừng) × 0,05%.'],
            steps: [`Lệnh 1: ${f(R)} ÷ (${f(E * a / 100, 1)} + ${f((E + E * (1 - a / 100)) * 0.0005, 1)}) → ${f(q1, 3)} BTC`, `Lệnh 2: ${f(R)} ÷ (${f(E * b / 100, 1)} + ${f((E + E * (1 - b / 100)) * 0.0005, 1)}) → ${f(q2, 3)} BTC`, 'Dừng lỗ xa hơn thì khối lượng nhỏ đi, số tiền mất nếu sai vẫn bằng nhau.']
          };
        } },
      { kind: 'write', id: 'mine', title: 'Viết bảng rủi ro của bạn', q: 'Dùng số vốn thật bạn dự định, hoặc vốn demo nếu chưa có.',
        fields: [
          { id: 'one', label: 'Vốn, % rủi ro mỗi lệnh và 1R bằng tiền', min: 20, number: true, rows: 1 },
          { id: 'lim', label: 'Giới hạn ngày, tuần, số lệnh, số lệnh thua liên tiếp: chạm mốc thì làm gì', min: 60, number: true, novague: true, rows: 3 },
          { id: 'dd', label: 'Tài khoản sụt 10% và 20% thì đổi gì', min: 40, number: true, novague: true, rows: 2 }
        ],
        model: '<p>Vốn 1.200 USDT, rủi ro 1%, 1R = 12 USDT.</p><p>Lỗ 24 USDT trong ngày: tắt máy tới sáng hôm sau. Lỗ 60 USDT trong tuần: nghỉ tới thứ hai. Tối đa 3 lệnh mỗi ngày. Thua 2 lệnh liên tiếp: nghỉ hết ngày.</p><p>Sụt 10% (còn 1.080): rủi ro xuống 0,5%. Sụt 20% (còn 960): về demo ít nhất 30 lệnh.</p>',
        self: ['Mỗi giới hạn có một con số và một hành động.', 'Số tiền ở mốc 20% là số tôi chấp nhận mất thật.', 'Tôi đã chép bảng này ra chỗ nhìn thấy khi đặt lệnh.'] }
    ]
  },
  m4: {
    title: 'Kế hoạch spot 12 tháng',
    out: 'Một kế hoạch mua, giữ, bán bằng số mà bạn có thể làm theo cả khi giá giảm 60%.',
    parts: [
      { kind: 'num', id: 'dca', title: 'Tính giá vốn và mức chịu đựng',
        make: r => {
          const usd = r.pick([50, 100, 200]), base = r.pick([48000, 60000, 72000]), ps = [1, r.f(0.78, 0.9), r.f(0.55, 0.7), r.f(0.8, 1.05)].map(k => Math.round(base * k / 500) * 500);
          const coins = ps.reduce((s, x) => s + usd / x, 0), cost = 4 * usd, avg = cost / coins, now = Math.min(...ps), pl = (coins * now / cost - 1) * 100, mean = ps.reduce((a, b) => a + b, 0) / 4;
          return {
            q: `Bốn tháng, mỗi tháng mua ${f(usd)} USDT BTC tại các giá dưới đây (bỏ qua phí).`,
            given: ps.map((x, i) => [`Tháng ${i + 1}`, f(x)]),
            asks: [
              { id: 'avg', label: 'Giá vốn trung bình', ans: avg, tol: 0.002, traps: Math.abs(mean / avg - 1) > 0.004 ? [[mean, 'Trung bình cộng của giá chỉ đúng khi mỗi lần mua cùng số coin.']] : [] },
              { id: 'pl', label: `Lãi hoặc lỗ nếu giá đang ở ${f(now)} (có dấu)`, unit: '%', ans: pl, abs: 0.25, traps: [[(avg / now - 1) * 100, 'Chia cho giá vốn, không chia cho giá hiện tại.']] }
            ],
            hints: ['Tính số coin mua được từng tháng rồi cộng lại.', 'Giá vốn = tổng tiền ÷ tổng coin.'],
            steps: [`Tổng coin: ${ps.map(x => f(usd / x, 6)).join(' + ')} = ${f(coins, 6)}`, `Giá vốn: ${f(cost)} ÷ ${f(coins, 6)} = ${f(avg)}`, `(${f(now)} ÷ ${f(avg)} − 1) = ${f(pl, 1)}%`]
          };
        } },
      { kind: 'pick', id: 'holes', title: 'Tìm chỗ hỏng trong một kế hoạch spot', q: 'Kế hoạch của B, vốn 100 triệu. Chọn mọi dòng sẽ gây rắc rối.',
        items: [
          { t: 'Mua khi thấy giá đã giảm đủ', ok: true, why: 'Không ai biết "đủ" là bao nhiêu. Ghi mức giá, % giảm hoặc ngày mua.' },
          { t: '30% vốn vào một altcoin vốn hóa 80 triệu USD', ok: true, why: 'Coin nhỏ có thể về 0 và khó bán số lớn. Vượt xa trần cho nhóm rủi ro cao.' },
          { t: 'Bán khi có lãi đẹp', ok: true, why: 'Không có mức cụ thể thì lúc tăng luôn muốn chờ thêm, lúc giảm thì đã muộn.' },
          { t: 'Nếu BTC giảm 50% thì vay thêm để mua', ok: true, why: 'Vay lúc đang lỗ biến một khoản đầu tư có thể chờ thành khoản có hạn trả.' },
          { t: 'Mỗi tháng mua 5 triệu BTC, vào ngày 5, trong 12 tháng', why: 'Rõ số tiền, ngày và thời hạn.' },
          { t: 'Giữ 25 triệu tiền mặt không dùng tới trong kế hoạch', why: 'Có đệm thì không phải bán lúc giá thấp.' },
          { t: 'Xem lại tỷ trọng vào ngày 1 mỗi quý, lệch quá 5 điểm % thì đưa về', why: 'Có lịch và có ngưỡng.' }
        ] },
      { kind: 'write', id: 'plan', title: 'Viết kế hoạch của bạn', q: 'Kế hoạch phải chạy được mà không cần bạn đoán giá.',
        fields: [
          { id: 'buy', label: 'Mua gì, bao nhiêu tiền, ngày nào, trong bao lâu', min: 50, number: true, novague: true, rows: 2 },
          { id: 'cap', label: 'Tỷ trọng tối đa từng nhóm và lịch cân lại', min: 40, number: true, rows: 2 },
          { id: 'sell', label: 'Điều kiện bán: khi lãi, khi luận điểm sai, khi cần tiền', min: 60, number: true, novague: true, rows: 3 },
          { id: 'drop', label: 'Nếu danh mục giảm 60%, bạn làm gì trong tuần đó', min: 40, rows: 2 }
        ],
        model: '<p>Mua 3 triệu BTC ngày 5 hằng tháng, 12 tháng. BTC tối thiểu 70%, ETH tối đa 20%, còn lại tối đa 10%, cân lại ngày 1 mỗi quý nếu lệch quá 5 điểm %.</p><p>Bán 20% số coin khi lãi 100%, thêm 20% khi lãi 200%. Bán hết altcoin nếu dự án ngừng phát triển 3 tháng. Quỹ 6 tháng sinh hoạt để riêng nên không bán vì cần tiền.</p><p>Giảm 60%: vẫn mua đúng ngày 5, không mua thêm, không xem bảng giá quá 1 lần mỗi tuần.</p>',
        self: ['Tôi làm theo được dù không biết giá sẽ đi đâu.', 'Kế hoạch có cả đường bán, không chỉ đường mua.', 'Mức giảm 60% đã từng xảy ra, và tôi vẫn đủ tiền sinh hoạt nếu nó lặp lại.'] }
    ]
  },
  m5: {
    title: 'Mổ xẻ một vị thế futures',
    out: 'Nhìn bảng vị thế trên sàn, nói được rủi ro thật nằm ở đâu và phải sửa gì.',
    parts: [
      { kind: 'num', id: 'read', title: 'Đọc các con số của một vị thế',
        make: r => {
          const up = r.bool(), E = r.int(2000, 4200, 50), q = r.f(0.5, 3, 1), L = r.pick([5, 8, 10, 20]), acc = r.pick([1000, 1500, 2000]), d = r.int(2, 8), rate = r.pick([0.01, 0.02, 0.03]), mv = r.f(1.5, 3.5, 1), X = E * (1 + (up ? 1 : -1) * mv / 100), N = q * E;
          const liq = up ? E * (1 - 1 / L + 0.005) : E * (1 + 1 / L - 0.005), fund = N * rate / 100 * 3 * d, fee = q * (E + X) * 0.0005, gross = q * Math.abs(X - E), net = gross - fee + (up ? -fund : fund);
          return {
            q: `Một vị thế ${up ? 'long' : 'short'} ETH đã giữ ${d} ngày, funding trung bình +${f(rate)}% mỗi 8 giờ. Giờ đóng bằng lệnh market tại ${f(X, 1)}.`,
            given: [['Khối lượng', `${f(q)} ETH`], ['Giá vào', f(E)], ['Đòn bẩy, chế độ', `${L}x, isolated`], ['Vốn tài khoản', `${f(acc)} USDT`], ['Ký quỹ duy trì', '0,5%'], ['Phí taker', '0,05% mỗi chiều']],
            asks: [
              { id: 'real', label: 'Đòn bẩy thật', unit: 'x', ans: N / acc, tol: 0.02, abs: 0.02, traps: [[L, 'Đây là thanh trượt, không phải đòn bẩy thật.'], [N / acc * L, 'Không nhân thêm đòn bẩy: giá trị danh nghĩa đã là số đầy đủ.']] },
              { id: 'liq', label: 'Giá thanh lý gần đúng', ans: liq, tol: 0.003, traps: [[up ? E * (1 + 1 / L - 0.005) : E * (1 - 1 / L + 0.005), `Sai chiều. ${up ? 'Long' : 'Short'} bị thanh lý khi giá ${up ? 'giảm' : 'tăng'}.`]] },
              { id: 'fund', label: `Funding đã ${up ? 'trả' : 'nhận'} (số dương)`, unit: 'USDT', ans: fund, tol: 0.015, abs: 0.02, traps: [[fund / 3, 'Mỗi ngày có 3 kỳ.'], [fund / L, 'Funding tính trên giá trị danh nghĩa, không tính trên ký quỹ.']] },
              { id: 'net', label: 'Lãi ròng sau phí và funding', unit: 'USDT', ans: net, tol: 0.015, abs: 0.1, traps: [[gross, 'Chưa trừ phí và chưa tính funding.'], [gross * L, `Không nhân đòn bẩy: giữ ${f(q)} ETH thì giá đi 1 USDT là lãi ${f(q)} USDT.`], [gross - fee + (up ? fund : -fund), `Sai dấu funding: funding dương thì long trả, short nhận.`]] }
            ],
            hints: ['Tính giá trị danh nghĩa trước, ba ô còn lại đều dùng nó.', 'Lãi ròng = lãi theo giá − phí hai chiều ± funding.'],
            steps: [`Danh nghĩa ${f(q)} × ${f(E)} = ${f(N)}; đòn bẩy thật ${f(N / acc)}x`, `Thanh lý: ${f(E)} × (1 ${up ? '−' : '+'} 1/${L} ${up ? '+' : '−'} 0,5%) = ${f(liq)}`, `Funding: ${f(N)} × ${f(rate)}% × 3 × ${d} = ${f(fund)}, ${up ? 'long trả' : 'short nhận'}`, `Lãi theo giá ${f(gross)}, phí ${f(fee)}, ròng ${f(net)} USDT`]
          };
        } },
      { kind: 'pick', id: 'screen', title: 'Chỉ ra điều nguy hiểm trên màn hình vị thế', q: 'Tài khoản 1.000 USDT. Chọn mọi dòng phải sửa ngay.',
        items: [
          { t: 'Chế độ ký quỹ: Cross, đang mở 3 vị thế', ok: true, why: 'Một vị thế xấu kéo cạn số dư của cả tài khoản. Đổi sang isolated.' },
          { t: 'Dừng lỗ: chưa đặt, "đang theo dõi"', ok: true, why: 'Mất mạng hoặc ngủ quên là không còn giới hạn lỗ.' },
          { t: 'Tổng giá trị vị thế 7.500 USDT', ok: true, why: 'Đòn bẩy thật 7,5x. Giá đi ngược 5% là mất hơn một phần ba tài khoản.' },
          { t: 'Kích hoạt dừng lỗ của lệnh kia: Last Price', ok: true, why: 'Râu nến riêng của sàn có thể kích hoạt. Khóa dùng Mark Price.' },
          { t: 'Chế độ vị thế: One-way', why: 'Đúng, tránh mở hai chiều ngoài ý muốn.' },
          { t: 'Lệnh chốt lời để reduce-only', why: 'Đúng, lệnh này chỉ giảm chứ không mở ngược vị thế.' },
          { t: 'Funding kỳ tới 0,01%', why: 'Mức bình thường, chưa phải vấn đề.' }
        ] },
      { kind: 'case', id: 'night', title: 'Xử lý khi vị thế gặp sự cố', intro: 'C long BTC, isolated 10x, dừng lỗ stop-market theo Mark. Vốn 2.000 USDT, rủi ro 1%.',
        steps: [
          { s: 'Giá giảm nhanh, còn cách dừng lỗ 0,2%. Sàn gửi cảnh báo tỷ lệ ký quỹ tăng.', opts: [
            { t: 'Nạp thêm ký quỹ vào vị thế để đẩy giá thanh lý ra xa', why: 'Dừng lỗ sẽ chạy trước thanh lý rất xa. Nạp thêm chỉ đưa thêm tiền vào một ý tưởng đang sai.' },
            { t: 'Để dừng lỗ làm việc, không thêm tiền, không sửa lệnh', good: true, why: 'Số tiền mất đã được chọn trước khi vào.' },
            { t: 'Hủy dừng lỗ, chờ giá hồi rồi đóng tay ở giá tốt hơn', why: 'Đây là cách một khoản lỗ 1% thành mất toàn bộ ký quỹ.', fatal: true }] },
          { s: 'Dừng lỗ khớp, trượt giá thêm 0,15%. Lỗ thật 1,2R thay vì 1R.', opts: [
            { t: 'Ghi 1,2R và nguyên nhân trượt giá vào nhật ký', good: true, why: 'Số thật mới dùng để tính kỳ vọng được. Trượt thường xuyên thì phải giảm khối lượng hoặc tránh khung giờ đó.' },
            { t: 'Ghi −1R cho khớp với kế hoạch ban đầu', why: 'Nhật ký đẹp hơn thực tế sẽ làm bạn tin một hệ thống không có thật.' },
            { t: 'Lần sau chuyển sang stop-limit để không bị trượt', why: 'Stop-limit có thể không khớp khi giá chạy nhanh, đúng lúc cần nó nhất.' }] },
          { s: 'Mười phút sau giá quay lại đúng mức C đã vào.', opts: [
            { t: 'Vào lại ngay với gấp đôi khối lượng vì đã đúng hướng', why: 'Tăng khối lượng sau khi thua là cách cháy tài khoản phổ biến nhất.', fatal: true },
            { t: 'Vào lại cùng khối lượng vì lần trước chỉ xui', why: 'Chưa có nến kích hoạt mới thì chưa có lệnh mới.' },
            { t: 'Coi như một tình huống mới: đủ điều kiện mới vào, không thì thôi', good: true, why: 'Lệnh cũ đã kết thúc. Thị trường không nợ bạn một lần gỡ.' }] }
        ], need: 3 }
    ]
  },
  m6: {
    title: 'Phiếu lệnh trọn vẹn',
    out: 'Từ biểu đồ tới một phiếu lệnh đầy đủ: hướng, dừng lỗ, khối lượng, thanh lý, kế hoạch thoát.',
    parts: [
      { kind: 'chart', id: 'decide', task: 'decide', title: 'Ra quyết định trên mười biểu đồ', q: 'Đủ năm điều kiện mới vào. Thiếu một là đứng ngoài.', n: 10, need: 8 },
      { kind: 'chart', id: 'stop', task: 'stop', title: 'Đặt dừng lỗ cho bốn lệnh', q: 'Kéo dừng lỗ ra ngoài nhịp hồi, chừa đệm 0,2–0,5 ATR.', n: 4, need: 3 },
      { kind: 'num', id: 'sheet', title: 'Điền đủ một phiếu lệnh', make: r => { const c = orderCase(r); return { q: 'Đặt dừng lỗ cách nhịp hồi 0,3 ATR, tính khối lượng gồm cả phí hai chiều.', given: orderGiven(c), asks: orderAsks(c), hints: ['Đi theo thứ tự: dừng lỗ, 1R, lỗ mỗi coin, khối lượng.'], steps: orderSteps(c) }; } },
      { kind: 'pick', id: 'bad', title: 'Tìm lỗi trong phiếu lệnh của D', q: 'Vốn 1.000 USDT. D ghi phiếu này lúc 19:15, CPI ra lúc 20:30. Hôm nay D đã thua một lệnh 0,9R và đang có một lệnh mở rủi ro 0,5R. Chọn hết các dòng phạm quy tắc.',
        items: [
          { t: 'Rủi ro lệnh này: 1R', ok: true, why: '0,9 + 0,5 + 1 = 2,4R, vượt trần 2R. Chỉ còn được 0,6R.' },
          { t: 'Dừng lỗ: ngay dưới đáy nhịp hồi 0,05 ATR', ok: true, why: 'Quá sát. Cần 0,2–0,5 ATR để râu nến bình thường không quét.' },
          { t: 'Mục tiêu đầu: kháng cự cách 1,6R', ok: true, why: 'Chưa đủ 2R tới vật cản gần nhất.' },
          { t: 'Nếu tới gần dừng lỗ thì xem xét dời ra', ok: true, why: 'Nới dừng lỗ là điều cấm, viết sẵn trong phiếu càng nguy hiểm.' },
          { t: 'Vào lúc 19:20, trước CPI 70 phút', why: 'Ngoài khoảng cấm 30 phút. Nhưng phải tính trước việc giữ lệnh qua tin.' },
          { t: 'Isolated, one-way, thanh trượt 5x', why: 'Đúng quy tắc.' },
          { t: 'SL stop-market, kích hoạt Mark Price, đặt cùng lúc với lệnh vào', why: 'Đúng quy tắc.' }
        ] },
      { kind: 'write', id: 'mine', title: 'Viết phiếu cho một biểu đồ thật', q: 'Chọn một cặp trên TradingView hoặc tài khoản demo. Nếu hôm nay không có setup, viết rõ điều kiện nào thiếu và mức giá bạn chờ.',
        fields: [
          { id: 'ctx', label: 'Bối cảnh D1, vùng, nến kích hoạt H4 (đạt hay thiếu, kèm mức giá)', min: 80, number: true, novague: true, rows: 3, checks: [{ re: /D1/i, msg: 'Chưa nói tới khung D1.' }, { re: /H4/i, msg: 'Chưa nói tới khung H4.' }] },
          { id: 'num', label: 'Giá vào, dừng lỗ, 1R, khối lượng, đòn bẩy thật, giá thanh lý', min: 50, number: true, rows: 3 },
          { id: 'out', label: 'Kế hoạch thoát: khi đạt 2R, khi D1 đổi, khi hết thời gian', min: 60, number: true, novague: true, rows: 3 }
        ],
        model: '<p>SOLUSDT. D1 tăng (đỉnh 128 → 141, đáy 112 → 119), đóng 134 trên EMA 50 ở 126. H4 hồi từ 141 về 129,4 là 4 ATR, nến 08:00 đóng 132,6 trên đỉnh nến trước 132,1.</p><p>Vào 132,6; dừng lỗ 129,4 − 0,3 × 2,9 = 128,53; 1R = 10 USDT; khối lượng 10 ÷ (4,07 + 0,13) = 2,38 SOL; đòn bẩy thật 0,32x với vốn 1.000; thanh lý ở 5x khoảng 106,7. Tới 141 mới 2,06R.</p><p>Đạt 2R chốt 50%, dời phần còn lại về hòa vốn rồi theo đáy H4 mới. D1 đóng dưới 119 hoặc sau 12 nến H4 chưa đạt 1R thì đóng.</p>',
        self: ['Người khác đặt được đúng lệnh này mà không phải hỏi lại tôi.', 'Khối lượng tính từ dừng lỗ, không ngược lại.', 'Tôi đã kiểm tra lịch tin trong 24 giờ tới.'] }
    ]
  },
  m7: { title: 'Chẩn đoán 40 lệnh', out: 'Từ một cuốn nhật ký, tìm ra lỗi đắt nhất bằng số và viết một quy tắc chặn nó.', custom: 'diagnose', parts: [
    { kind: 'write', id: 'rule', title: 'Viết quy tắc chặn lỗi đó', q: 'Một quy tắc duy nhất, kiểm tra được bằng nhật ký của 20 lệnh tới.',
      fields: [
        { id: 'rule', label: 'Quy tắc: khi nào, làm gì', min: 50, number: true, novague: true, rows: 3 },
        { id: 'check', label: 'Sau 20 lệnh, con số nào cho biết quy tắc có tác dụng', min: 40, number: true, novague: true, rows: 2 }
      ],
      model: '<p>Sau một lệnh thua, khóa máy 60 phút và chỉ mở lại khi checklist đủ 12/12 mục. Vi phạm một lần thì nghỉ hết ngày.</p><p>Sau 20 lệnh: số lệnh ghi "Muốn gỡ" phải bằng 0 (hiện 8/40), và tổng R của nhóm đó không còn âm thêm.</p>',
      self: ['Quy tắc nhắm đúng nhóm lỗi đắt nhất đã tìm thấy, không phải nhóm nhiều lệnh nhất.', 'Tôi không sửa hai thứ cùng lúc.', 'Người khác đọc nhật ký sẽ đếm được tôi có vi phạm hay không.'] }] },
  m8: { title: 'Kiểm chứng một hệ thống', out: 'Một kết luận giữ hay bỏ dựa trên dữ liệu chưa nhìn và so với may rủi.', custom: 'lab', parts: [] },
  'ho-so': {
    title: 'Hồ sơ trader', capstone: true,
    out: 'Một tài liệu tải về được, gồm hệ thống, bộ quy tắc, bằng chứng kỷ luật và kế hoạch chuyển sang tiền thật.',
    parts: [
      { kind: 'write', id: 'system', title: '1. Hệ thống trong một trang', q: 'Viết sao cho hai người đọc sẽ chỉ ra cùng một nến vào lệnh.',
        fields: [
          { id: 'mk', label: 'Thị trường, khung thời gian, giờ giao dịch', min: 30, number: true, rows: 2 },
          { id: 'in', label: 'Điều kiện vào lệnh, đánh số từng điều', min: 120, number: true, novague: true, rows: 5 },
          { id: 'out', label: 'Dừng lỗ, chốt lời, thoát theo thời gian', min: 80, number: true, novague: true, rows: 4 },
          { id: 'no', label: 'Khi nào cấm vào dù đủ điều kiện', min: 60, number: true, novague: true, rows: 3 }
        ],
        model: '<p>BTC, ETH perpetual; định hướng D1, vào H4; xem biểu đồ lúc 07:00, 15:00, 19:00, 23:00.</p><p>1) Hai đỉnh và hai đáy swing D1 gần nhất cùng cao dần, giá đóng trên EMA 50. 2) H4 hồi từ 2 ATR. 3) Nến H4 đóng trên đỉnh nến trước. 4) Từ giá đóng tới đỉnh gần nhất từ 2R. Short làm ngược lại.</p><p>Dừng lỗ dưới đáy nhịp hồi 0,3 ATR. Chốt 50% ở 2R, phần còn lại theo đáy H4. Sau 12 nến H4 chưa đạt 1R thì đóng.</p><p>Cấm: 30 phút trước và sau CPI, bảng lương; FOMC tới 30 phút sau khi họp báo bắt đầu; funding từ 0,05% với long; đã có 2 lệnh mở.</p>',
        self: ['Không điều kiện nào cần tôi "cảm nhận".', 'Mọi con số đều lấy từ bài học hoặc từ kiểm chứng của tôi, không phải số tròn cho đẹp.'] },
      { kind: 'write', id: 'edge', title: '2. Bằng chứng hiện có về lợi thế', q: 'Trung thực quan trọng hơn đẹp. "Chưa chứng minh được" là câu trả lời hợp lệ.',
        fields: [
          { id: 'data', label: 'Đã kiểm chứng trên dữ liệu nào, bao nhiêu lệnh, trung bình và sai số chuẩn', min: 50, number: true, rows: 3 },
          { id: 'rand', label: 'So với vào lệnh ngẫu nhiên ra sao, đã thử bao nhiêu biến thể', min: 30, number: true, rows: 2 },
          { id: 'say', label: 'Kết luận: đủ hay chưa đủ bằng chứng, và vì vậy bạn sẽ dùng rủi ro bao nhiêu', min: 50, number: true, rows: 2 }
        ],
        model: '<p>Phòng kiểm chứng: 174 lệnh từ 2024, trung bình +0,34R, sai số chuẩn 0,20R, cận dưới −0,05R. Ngẫu nhiên bằng hoặc hơn 5,2% số lần; đã thử 3 biến thể nên ngưỡng là 1,7%.</p><p>Kết luận: chưa đủ bằng chứng. Tôi chạy demo tới 100 lệnh, chưa dùng tiền thật.</p>',
        self: ['Tôi ghi cả những biến thể đã thử mà không dùng.', 'Kết luận khớp với con số, không khớp với mong muốn.'] },
      { kind: 'write', id: 'rules', title: '3. Bộ quy tắc rủi ro và tạm dừng', q: 'Lấy từ dự án module 3, sửa lại theo những gì bạn đã học về chính mình.',
        fields: [
          { id: 'size', label: 'Rủi ro mỗi lệnh, tổng rủi ro, đòn bẩy thật tối đa', min: 40, number: true, novague: true, rows: 2 },
          { id: 'stop', label: 'Các mốc dừng: ngày, tuần, chuỗi thua, sụt giảm, và hành động ở mỗi mốc', min: 80, number: true, novague: true, rows: 3 },
          { id: 'me', label: 'Lỗi bạn hay mắc nhất (kèm số liệu từ phòng luyện hoặc nhật ký) và quy tắc chặn nó', min: 60, number: true, rows: 3 }
        ],
        model: '<p>0,5% mỗi lệnh, tổng tối đa 2R, đòn bẩy thật tối đa 3x.</p><p>−2R một ngày: nghỉ tới hôm sau. −5R một tuần: nghỉ tới thứ hai. Thua 2 lệnh liên tiếp: nghỉ hết ngày. Sụt 10%: rủi ro 0,25%. Sụt 20%: về demo.</p><p>Phòng luyện: 6/24 lệnh vào khi D1 không rõ, trung bình −0,41R. Quy tắc: ghi nhãn D1 vào phiếu trước khi mở khung H4.</p>',
        self: ['Mỗi mốc có con số và hành động.', 'Lỗi cá nhân lấy từ số liệu của tôi, không chép từ bài học.'] },
      { kind: 'write', id: 'next', title: '4. Kế hoạch 90 ngày tới', q: 'Từ demo tới tiền nhỏ. Chuyển giai đoạn theo số lệnh và tiêu chí, không theo ngày.',
        fields: [
          { id: 'demo', label: 'Giai đoạn demo: bao nhiêu lệnh, tiêu chí nào thì qua', min: 50, number: true, novague: true, rows: 2 },
          { id: 'live', label: 'Giai đoạn tiền nhỏ: vốn, rủi ro mỗi lệnh, tiêu chí tăng hoặc quay lại demo', min: 60, number: true, novague: true, rows: 3 },
          { id: 'quit', label: 'Điều kiện bỏ hệ thống hoặc ngừng giao dịch', min: 40, number: true, novague: true, rows: 2 }
        ],
        model: '<p>Demo: 100 lệnh, tuân thủ từ 90%, trung bình trừ 2 sai số chuẩn lớn hơn 0.</p><p>Tiền nhỏ: 500 USDT, rủi ro 0,25% trong 20 lệnh đầu rồi 0,5%. Tuân thủ dưới 90% trong 20 lệnh bất kỳ thì quay lại demo.</p><p>Bỏ hệ thống nếu sụt quá 25R, hoặc sau 200 lệnh cận dưới vẫn không dương.</p>',
        self: ['Tôi biết chính xác khi nào mình chưa được dùng tiền thật.', 'Có điều kiện để bỏ cuộc, và tôi đã nói nó với một người khác.'] }
    ],
    rubric: [
      ['Kiểm tra được', 'Điều kiện vào lệnh còn từ ngữ phải đoán', 'Mọi điều kiện có số, một người lạ làm theo được', 'Đã đưa người khác đọc, họ chỉ đúng cùng một nến vào'],
      ['Rủi ro', 'Có % rủi ro nhưng thiếu mốc dừng', 'Đủ mốc ngày, tuần, sụt giảm kèm hành động', 'Đã chạm một mốc trong phòng luyện và làm đúng'],
      ['Bằng chứng', 'Kết luận dựa trên vài lệnh hoặc cảm giác', 'Có số lệnh, sai số chuẩn, so sánh ngẫu nhiên', 'Ghi cả các biến thể đã thử và kết luận khớp với số'],
      ['Hiểu chính mình', 'Lỗi chung chung như "thiếu kiên nhẫn"', 'Nêu một lỗi có số liệu và quy tắc chặn', 'Đã đo lại sau khi áp dụng và thấy lỗi giảm'],
      ['Kế hoạch tiếp', 'Chuyển sang tiền thật theo ngày', 'Chuyển theo số lệnh và tiêu chí', 'Có cả điều kiện quay lại demo và điều kiện bỏ']
    ]
  }
};
