// Bài tập module 7 (phần bối cảnh): tokenomics, vĩ mô, dòng tiền, tin tức. Định dạng: SCHEMA.md
import { f, price, floorStep } from '../../lib/num.js';

const TAKER = 0.0005;
const hm = m => { const t = ((m % 1440) + 1440) % 1440; return [Math.floor(t / 60), t % 60]; };
const clock = m => hm(m).map(x => String(x).padStart(2, '0')).join(':');   // 1170 → "19:30"
const typed = m => { const [h, p] = hm(m); return h * 100 + p; };           // ô nhập đọc "19:30" thành 1930

// Lịch 2027 theo ngày giờ Mỹ (phút tính từ 0 giờ). Mỹ theo giờ mùa hè từ 14/03 đến 07/11/2027.
const EVENTS = [
  ['CPI', 13, 1, 510], ['CPI', 11, 2, 510], ['CPI', 10, 3, 510], ['CPI', 13, 4, 510], ['CPI', 12, 5, 510], ['CPI', 10, 6, 510],
  ['Bảng lương', 5, 2, 510], ['Bảng lương', 5, 3, 510], ['Bảng lương', 7, 5, 510], ['Bảng lương', 4, 6, 510],
  ['Quyết định lãi suất FOMC', 27, 1, 840], ['Quyết định lãi suất FOMC', 17, 3, 840], ['Quyết định lãi suất FOMC', 28, 4, 840], ['Quyết định lãi suất FOMC', 9, 6, 840]
];
const summer = (d, m) => m > 3 || (m === 3 && d >= 14);

export default {
  'c3-b1': {
    goal: 'Tính được một đợt mở khóa lớn tới đâu, loại token không đạt điều kiện và giới hạn lệnh theo thanh khoản.',
    parts: [
      {
        kind: 'num', id: 'dilute', title: 'Đo một đợt mở khóa',
        make: r => {
          const circ = r.pick([100, 200, 250, 400]), max = circ * r.pick([2, 4, 5, 8]), u = r.pick([10, 20, 25, 40]), un = circ * u / 100;
          const p = r.pick([0.5, 0.8, 2, 4]), vol = r.pick([5, 8, 10, 20]), val = un * p, after = p * circ / (circ + un);
          return {
            q: 'Một tháng nữa token này có đợt mở khóa cho quỹ đầu tư. Tính độ lớn của nó.',
            given: [['Giá', `${f(p)} USDT`], ['Cung lưu hành', `${f(circ)} triệu token`], ['Cung tối đa', `${f(max)} triệu token`], ['Lượng mở khóa', `${f(un)} triệu token`], ['Khối lượng giao dịch trung bình', `${f(vol)} triệu USDT mỗi ngày`]],
            asks: [
              { id: 'pct', label: 'Đợt mở khóa bằng bao nhiêu % cung lưu hành', unit: '%', ans: u, traps: [[un / max * 100, 'Bạn so với cung tối đa. Phần chưa mở khóa chưa giao dịch được, nên phải so với cung lưu hành.'], [un / (circ + un) * 100, 'Bạn chia cho cung sau mở khóa. Hãy so với lượng đang lưu hành hôm nay.']] },
              { id: 'days', label: 'Bằng bao nhiêu ngày khối lượng', unit: 'ngày', ans: val / vol, abs: 0.02, traps: [[un / vol, 'Bạn lấy số token chia cho USDT. Đổi lượng mở khóa ra USDT trước.'], [vol / val, 'Bạn chia ngược.']] },
              { id: 'price', label: 'Giá nếu vốn hóa đứng yên (lấy 3 số lẻ)', unit: 'USDT', ans: after, tol: 0.004, traps: [[p * (1 - u / 100), `Cung tăng ${f(u)}% không làm giá giảm đúng ${f(u)}%. Phải chia vốn hóa cho cung mới.`], [p * (1 + u / 100), 'Bạn nhân thay vì chia. Nhiều token hơn chia cùng một vốn hóa thì giá thấp đi.']] },
              { id: 'fdv', label: 'FDV gấp mấy lần vốn hóa hiện tại', unit: 'lần', ans: max / circ, traps: [[max / (circ + un), 'Bạn dùng cung sau mở khóa. Câu hỏi là vốn hóa hiện tại.'], [circ / max, 'Bạn chia ngược.']] }
            ],
            hints: ['Chọn mẫu số là lượng đang giao dịch được.'],
            steps: [`So với cung lưu hành: ${f(un)} ÷ ${f(circ)} = ${f(u)}%`, `Giá trị: ${f(un)} triệu × ${f(p)} = ${f(val)} triệu USDT; ÷ ${f(vol)} = ${f(val / vol)} ngày`, `Vốn hóa ${f(circ * p)} triệu USDT ÷ ${f(circ + un)} triệu token = ${f(after, 3)} USDT`, `FDV ÷ vốn hóa = ${f(max)} ÷ ${f(circ)} = ${f(max / circ)} lần`, `Đợt này vượt 2% cung lưu hành: không mua mới từ 30 ngày trước đến 14 ngày sau.`]
          };
        }
      },
      {
        kind: 'pick', id: 'red', title: 'Soát hồ sơ token theo bảy điều kiện',
        q: 'Token QRS có cung lưu hành 150 triệu, cung tối đa 1 tỷ. Bạn định đặt lệnh 600 USDT. Chọn mọi dòng <strong>không đạt</strong> điều kiện của bài [[c3-b1]]. Vài dòng phải tính mới biết.',
        items: [
          { t: 'Cung lưu hành 150 triệu trên cung tối đa 1 tỷ', ok: true, why: '150 ÷ 1.000 = 15%, dưới mức 20%. FDV gấp khoảng 6,7 lần vốn hóa.' },
          { t: 'Đội ngũ giữ 18%, các quỹ giữ 20% nguồn cung', why: 'Cộng lại 38%, chưa quá 40% nên đạt.' },
          { t: 'Sau 5 tuần mở khóa 2,4 triệu token cho quỹ hệ sinh thái', why: '2,4 ÷ 150 = 1,6% cung lưu hành, dưới mức 2% nên đạt.' },
          { t: 'Sau 10 tuần mở khóa 4,5 triệu token, dự án ghi "chỉ 0,45% cung tối đa"', ok: true, why: '4,5 ÷ 150 = 3% cung lưu hành, vượt 2% và nằm trong 3 tháng tới. So với cung tối đa làm con số trông nhỏ đi.' },
          { t: 'Trả 14%/năm khi khóa token; phí người dùng đủ trả 3%, phần còn lại in thêm', ok: true, why: '11 trong 14 điểm phần trăm là token in thêm. Đó là pha loãng, không phải thu nhập.' },
          { t: 'Người dùng trả 900.000 USDT phí trong 30 ngày qua, xem được trên trang dữ liệu', why: 'Có phí thật và tra được, nên đạt.' },
          { t: 'Đội ngũ công khai, mã nguồn mở, có báo cáo kiểm toán hợp đồng', why: 'Đạt điều kiện này. Kiểm toán vẫn không bảo đảm hết lỗi.' },
          { t: 'Lượng chờ trong 0,1% quanh giá: 15.000 USDT ở sàn A, 9.000 USDT ở sàn B', ok: true, why: '600 USDT bằng 4% ở sàn A nhưng 6,7% ở sàn B. Điều kiện cần không quá 5% trên ít nhất hai sàn.' },
          { t: 'Bạn biết token qua một video có dòng "hợp tác quảng bá"', ok: true, why: 'Người giới thiệu được trả tiền, nên không đạt.' }
        ]
      },
      {
        kind: 'num', id: 'size', title: 'Ôn lại: khối lượng theo rủi ro và theo thanh khoản',
        make: r => {
          const cap = r.pick([1000, 2000, 3000, 5000]), rk = r.pick([0.5, 1]), p = r.pick([2, 2.5, 4, 5]), sp = r.pick([4, 5, 6, 8]), sl = +(p * (1 - sp / 100)).toFixed(3), d = p - sl;
          const R = cap * rk / 100, cost = d + (p + sl) * TAKER, q1 = floorStep(R / cost, 1), depth = r.pick([2000, 3000, 5000, 12000]), lim = depth * 0.05, q2 = floorStep(lim / p, 1), q = Math.min(q1, q2);
          return {
            q: `Một token đã đạt các điều kiện còn lại và có setup hạng A. Bạn long futures ở ${f(p, 3)} USDT, dừng lỗ ${f(sl, 3)}, phí taker 0,05% mỗi chiều. Bước khối lượng 1 token.`,
            given: [['Tài khoản', `${f(cap)} USDT`], ['Rủi ro mỗi lệnh', `${f(rk)}%`], ['Lượng chờ trong 0,1% quanh giá', `${f(depth)} USDT`]],
            asks: [
              { id: 'q1', label: 'Khối lượng theo rủi ro', unit: 'token', ans: q1, tol: 0.001, traps: [[floorStep(R / d, 1), 'Bạn quên phí hai chiều trong mẫu số.'], [q1 + 1, 'Bạn làm tròn lên. Phải làm tròn xuống.'], [floorStep(cap / p, 1), 'Đây là khối lượng mua bằng cả tài khoản, chưa dùng khoảng dừng lỗ.']] },
              { id: 'lim', label: 'Giá trị lệnh tối đa theo thanh khoản', unit: 'USDT', ans: lim, traps: [[depth * 0.001, 'Bạn lấy 0,1%. Đó là khoảng giá để đếm lượng chờ, còn trần là 5% lượng chờ.'], [depth, 'Đây là toàn bộ lượng chờ. Trần là 5% của nó.']] },
              { id: 'q', label: 'Khối lượng cuối cùng được đặt', unit: 'token', ans: q, tol: 0.001, traps: [[Math.max(q1, q2), 'Bạn chọn số lớn hơn. Lệnh phải thỏa cả hai giới hạn nên lấy số nhỏ hơn.'], [q + 1, 'Bạn làm tròn lên. Phải làm tròn xuống.']] }
            ],
            hints: ['Hai giới hạn cùng áp dụng, lấy số nhỏ hơn.'],
            steps: [`1R: ${f(cap)} × ${f(rk)}% = ${f(R)} USDT`, `Mỗi token mất: ${f(d, 3)} + (${f(p, 3)} + ${f(sl, 3)}) × 0,05% = ${f(cost, 5)} USDT`, `${f(R)} ÷ ${f(cost, 5)}, làm tròn xuống ${f(q1)} token`, `Trần thanh khoản: ${f(depth)} × 5% = ${f(lim)} USDT, tức ${f(q2)} token`, `Lấy số nhỏ hơn: ${f(q)} token. Nếu chạm dừng lỗ bạn mất ${f(q * cost)} USDT, không quá ${f(R)}.`]
          };
        }
      }
    ]
  },

  'c3-b2': {
    goal: 'Chấm được ba câu bối cảnh từ dữ liệu, đổi thành mức rủi ro và khối lượng, không suy ra hướng lệnh từ vĩ mô.',
    parts: [
      {
        kind: 'num', id: 'ctx', title: 'Từ ba câu bối cảnh tới khối lượng',
        make: r => {
          const ma = r.int(50000, 80000, 500), up = r.bool(), close = Math.round(ma * (up ? 1.01 : 0.99) / 100) * 100, now = Math.round(ma * (up ? 0.996 : 1.004) / 100) * 100;
          const fed = r.pick(['tăng 0,25 điểm phần trăm', 'giữ nguyên', 'giảm 0,25 điểm phần trăm']), okFed = !fed.startsWith('tăng');
          const inn = r.int(20, 60) / 10, outf = +(inn + r.pick([-1.4, -0.8, 0.7, 1.6])).toFixed(1), okEtf = inn > outf;
          const n = +up + +okFed + +okEtf, cap = r.pick([1500, 2000, 4000, 6000, 12000, 20000]), big = cap >= 10000;
          const full = big ? 0.5 : 1, pc = n >= 2 ? full : full / 2, R = cap * pc / 100;
          const p = r.int(1600, 3000, 20), d = r.int(30, 80, 2), sl = p - d, cost = d + (p + sl) * TAKER, q = floorStep(R / cost, 0.001);
          const other = cap * (n >= 2 ? full / 2 : full) / 100;
          return {
            q: `Bạn có setup long hạng A trên ETH: vào ${price(p)}, dừng lỗ ${price(sl)}, phí taker 0,05% mỗi chiều, bước 0,001 ETH. Chấm bối cảnh trước, rồi tính lệnh.`,
            given: [['Tài khoản', `${f(cap)} USDT`], ['BTC đóng cửa ngày hôm qua', price(close)], ['BTC đang giao dịch', price(now)], ['MA200 ngày của BTC', price(ma)], ['FOMC gần nhất', fed], ['ETF bitcoin Mỹ, 30 ngày qua', `vào ${f(inn, 1)} tỷ, ra ${f(outf, 1)} tỷ USD`]],
            asks: [
              { id: 'n', label: 'Số câu trả lời "có"', unit: 'câu', ans: n, tol: 0, traps: [[n + (up ? -1 : 1), 'Kiểm tra câu về giá: dùng giá đóng cửa ngày, không dùng giá đang chạy.'], [n + (okFed ? -1 : 1), 'Kiểm tra câu về lãi suất: chỉ cần Fed không tăng là "có", giữ nguyên cũng tính.']] },
              { id: 'R', label: 'Số tiền rủi ro cho lệnh này', unit: 'USDT', ans: R, traps: [[other, n >= 2 ? 'Đủ hai câu "có" thì dùng mức đủ, không phải mức một nửa.' : 'Chưa đủ hai câu "có" nên chỉ dùng mức một nửa.'], ...(big ? [[R * 2, 'Vốn từ 10.000 USDT dùng 0,5% và 0,25%, không phải 1% và 0,5%.']] : [])] },
              { id: 'q', label: 'Khối lượng', unit: 'ETH', ans: q, tol: 0.001, traps: [[floorStep(R / d, 0.001), 'Bạn quên phí hai chiều.'], [floorStep(other / cost, 0.001), 'Cách tính đúng nhưng dùng nhầm mức rủi ro.'], [q + 0.001, 'Bạn làm tròn lên. Phải làm tròn xuống.']] }
            ],
            hints: ['Mỗi câu chỉ có hai đáp án. Đọc kỹ con số nào là giá đóng cửa.'],
            steps: [`Giá: đóng cửa ${price(close)} so với MA200 ${price(ma)}: ${up ? 'có' : 'không'}`, `Lãi suất: ${fed}: ${okFed ? 'có' : 'không'}`, `ETF: ${f(inn, 1)} − ${f(outf, 1)} = ${f(inn - outf, 1)} tỷ: ${okEtf ? 'có' : 'không'}`, `${n} câu "có" với vốn ${f(cap)}: rủi ro ${f(pc)}% = ${f(R)} USDT`, `${f(R)} ÷ (${price(d)} + (${price(p)} + ${price(sl)}) × 0,05%) = ${f(R / cost, 5)}, làm tròn xuống ${f(q, 3)} ETH`]
          };
        }
      },
      {
        kind: 'case', id: 'cycle', title: 'Dùng bối cảnh mà không đánh bạc với lịch', intro: 'Tài khoản 3.000 USDT. Bốn tình huống diễn ra trong một quý.',
        steps: [
          { s: 'Một bài viết chỉ ra ba chu kỳ trước đều tạo đáy 12–13 tháng sau đỉnh. Tháng này là tháng thứ 13. Bạn làm gì?', opts: [
            { t: 'Dùng toàn bộ vốn mua BTC spot, vì spot không bị thanh lý', why: 'Spot không bị thanh lý nhưng vẫn lỗ. Người mua hết vốn đúng 12 tháng sau đỉnh 2025 đã lỗ khoảng 52% trong hai tháng.', fatal: true },
            { t: 'Ghi vào nhật ký, vẫn chờ setup hạng A với rủi ro theo ba câu', good: true, why: 'Ba lần lặp lại là mẫu quá nhỏ. Lịch không cho bạn điểm vào và cũng không cho dừng lỗ.' },
            { t: 'Long 3x với dừng lỗ rộng 25% để chịu được nhiễu', why: 'Dừng lỗ phải theo cấu trúc và không quá 3 ATR. Một mốc trong lịch không thay được setup.' }] },
          { s: 'Fed vừa tăng lãi suất. D1 của BTC vẫn có đỉnh sau cao hơn, đáy sau cao hơn, giá đóng trên EMA 50. Có setup long hạng A ngoài khoảng cấm tin.', opts: [
            { t: 'Chuyển sang tìm short, vì lãi suất tăng bất lợi cho crypto', why: 'Lãi suất chỉ là một trong ba câu chỉnh độ lớn của lệnh. Hướng theo cấu trúc D1 và EMA 50.' },
            { t: 'Vẫn long theo setup, rủi ro theo kết quả chấm ba câu', good: true, why: 'Bối cảnh chỉnh số tiền rủi ro, cấu trúc quyết định hướng.' },
            { t: 'Bỏ lệnh và đứng ngoài cho tới khi Fed ngừng tăng', why: 'Quy tắc không yêu cầu điều này. Bạn sẽ bỏ cả những setup hợp lệ vì một điều kiện tự thêm vào.' }] },
          { s: 'Thị trường gần như chắc Fed giữ nguyên. Đúng như vậy, và 5 phút sau quyết định BTC tăng 0,8%.', opts: [
            { t: 'Mua ngay, vì tin tốt đã được xác nhận bằng giá', why: 'Kết quả đúng kỳ vọng thì không có bất ngờ, và họp báo còn ở phía trước. Bạn đang ở giữa khoảng cấm.' },
            { t: 'Short ngay, vì cú giật đầu thường bị đảo', why: 'Khóa đo 16 lần FOMC: sau 60 phút hướng đầu bị đảo 7 lần. Không đủ để dựa vào.' },
            { t: 'Chưa mở lệnh, chờ hết khoảng cấm rồi chấm lại setup', good: true, why: 'Khoảng cấm kéo tới 30 phút sau khi họp báo bắt đầu, sau đó chờ một nến H1 đóng.' }] },
          { s: 'Cả ba câu bối cảnh đều là "có". Bạn đang có một setup hạng B.', opts: [
            { t: 'Vào với 1%, vì bối cảnh bù cho setup', why: 'Bối cảnh không nâng hạng setup. Khóa chỉ vào setup hạng A.' },
            { t: 'Vào với 0,5% để không bỏ lỡ', why: 'Giảm khối lượng không biến setup hạng B thành lệnh hợp lệ.' },
            { t: 'Không vào, ghi lại rồi chờ setup hạng A', good: true, why: 'Ba câu chỉ trả lời "rủi ro bao nhiêu". Câu "có vào không" do setup trả lời.' }] }
        ], need: 4
      }
    ]
  },

  'c3-b3': {
    goal: 'Loại được chuyển ví nội bộ khỏi netflow, tính được chi phí funding theo R và biết số nào được phép chặn lệnh.',
    parts: [
      {
        kind: 'num', id: 'flow', title: 'Netflow sau khi loại chuyển nội bộ',
        make: r => {
          const inn = r.int(12000, 24000, 500), out = r.int(11000, 23000, 500) + 250, cold = r.int(3000, 9000, 500), p = r.int(45000, 90000, 1000);
          const raw = inn - out, net = raw - cold, usd = net * p / 1e6;
          return {
            q: `Trong 24 giờ, một trang dữ liệu ghi ${f(inn)} BTC nạp vào các ví nóng của sàn và ${f(out)} BTC rút ra. Kiểm tra nhãn ví, bạn thấy ${f(cold)} BTC trong phần nạp đến từ ví lạnh của chính sàn đó. Giá BTC ${price(p)} USDT.`,
            asks: [
              { id: 'raw', label: 'Netflow như trang dữ liệu ghi (rút nhiều hơn thì ghi số âm)', unit: 'BTC', ans: raw, tol: 0.001, traps: [[-raw, 'Bạn trừ ngược. Netflow = nạp vào − rút ra.'], [inn + out, 'Bạn cộng hai chiều. Đây là tổng luân chuyển.']] },
              { id: 'net', label: 'Netflow sau khi loại chuyển nội bộ', unit: 'BTC', ans: net, tol: 0.001, traps: [[raw + cold, 'Chuyển nội bộ đang nằm trong phần nạp, nên phải trừ đi, không cộng vào.'], [-net, 'Bạn trừ ngược. Netflow = nạp vào − rút ra.'], [raw, 'Bạn chưa loại phần đến từ ví lạnh của sàn.']] },
              { id: 'usd', label: 'Giá trị tương ứng (giữ dấu)', unit: 'triệu USDT', ans: usd, traps: [[raw * p / 1e6, 'Bạn dùng con số chưa loại chuyển nội bộ.'], [-usd, 'Độ lớn đúng nhưng sai dấu.']] }
            ],
            hints: ['Coin đi từ ví lạnh sang ví nóng của cùng một sàn có phải coin mới tới không?'],
            steps: [`Trang ghi: ${f(inn)} − ${f(out)} = ${f(raw)} BTC`, `Loại nội bộ: ${f(inn)} − ${f(cold)} = ${f(inn - cold)} BTC thật sự nạp vào`, `Netflow: ${f(inn - cold)} − ${f(out)} = ${f(net)} BTC`, `${f(net)} × ${price(p)} ≈ ${f(usd, 1)} triệu USDT`, raw > 0 && net < 0 ? 'Dấu đã đổi: tiêu đề "nạp ròng lên sàn" hóa ra là rút ròng.' : 'Dù dấu nào, con số này chỉ để ghi nhật ký, không phải tín hiệu vào lệnh.']
          };
        }
      },
      {
        kind: 'num', id: 'fund', title: 'Giữ một vị thế khi funding cao',
        make: r => {
          const n = r.pick([2000, 4000, 5000, 8000]), fr = r.pick([0.03, 0.04, 0.06, 0.08]), days = r.int(3, 9), med = r.pick([0.004, 0.005, 0.01]), R = r.pick([20, 25, 40, 50]);
          const day = n * fr / 100 * 3, tot = day * days;
          return {
            q: `Bạn đang giữ long danh nghĩa ${f(n)} USDT, 1R = ${f(R)} USDT. Funding +${f(fr, 3)}% mỗi 8 giờ và giữ nguyên trong ${days} ngày. Trung vị 90 ngày của nó là ${f(med, 3)}%.`,
            asks: [
              { id: 'x', label: 'Funding gấp mấy lần trung vị', unit: 'lần', ans: fr / med, traps: [[fr - med, 'Bạn lấy hiệu. Câu hỏi là gấp mấy lần, nên phải chia.'], [fr / 0.01, 'Bạn so với mức cơ sở 0,01%. Hãy so với trung vị của chính coin này.']] },
              { id: 'tot', label: `Tổng funding phải trả sau ${days} ngày`, unit: 'USDT', ans: tot, traps: [[tot / 3, 'Funding thu ba lần mỗi ngày, bạn mới tính một lần.'], [day, 'Đây là số trả trong một ngày.']] },
              { id: 'r', label: 'Quy ra R', unit: 'R', ans: tot / R, traps: [[tot / 3 / R, 'Funding thu ba lần mỗi ngày, bạn mới tính một lần.'], [R / tot, 'Bạn chia ngược. Lấy chi phí chia cho 1R.']] }
            ],
            hints: ['Chu kỳ 8 giờ thì một ngày có mấy lần trả?'],
            steps: [`So với trung vị: ${f(fr, 3)} ÷ ${f(med, 3)} = ${f(fr / med, 1)} lần`, `Mỗi ngày: ${f(n)} × ${f(fr, 3)}% × 3 = ${f(day)} USDT`, `${days} ngày: ${f(tot)} USDT`, `Quy ra R: ${f(tot)} ÷ ${f(R)} = ${f(tot / R)}R`, fr >= 0.05 ? 'Funding đã vượt 0,05%: không mở long mới. Vị thế đang có giữ nguyên dừng lỗ.' : 'Funding chưa tới 0,05%: chưa cấm long mới, nhưng chi phí này phải tính vào R:R.']
          };
        }
      },
      {
        kind: 'case', id: 'read', title: 'Con số nào được phép đổi quyết định', intro: 'Bạn có hệ thống riêng và đang xem thêm dữ liệu dòng tiền trước mỗi lệnh.',
        steps: [
          { s: 'Bạn đang long, dừng lỗ dưới đáy nhịp hồi. Có tin "ví ngủ yên 9 năm chuyển 8.000 BTC lên sàn". Giá chưa đổi.', opts: [
            { t: 'Đóng lệnh ngay, mua lại khi rõ chuyện', why: 'Bạn đóng một lệnh còn đúng luận điểm vì một giao dịch chưa rõ mục đích.' },
            { t: 'Nới dừng lỗ xuống để tránh bị quét khi giá giật', why: 'Dừng lỗ không bao giờ dời ra xa. Nếu tin đúng, bạn mất nhiều hơn 1R.', fatal: true },
            { t: 'Kiểm tra nhãn ví, giữ kế hoạch và dừng lỗ như cũ', good: true, why: 'Có thể là lưu ký hoặc chuyển nội bộ. Nếu là bán thật, dừng lỗ đã giới hạn khoản lỗ.' }] },
          { s: 'Setup long hạng A trên một altcoin. Funding đang +0,06% mỗi 8 giờ.', opts: [
            { t: 'Vào nửa khối lượng để giảm chi phí funding', why: 'Ngưỡng 0,05% là cấm mở long mới, không phải giảm khối lượng.' },
            { t: 'Không mở long mới, chờ funding xuống dưới 0,05%', good: true, why: 'Đây là số duy nhất trong nhóm dữ liệu này được phép chặn lệnh.' },
            { t: 'Chuyển sang short để nhận funding', why: 'Funding không phải setup. Short cần cấu trúc D1 giảm và điều kiện kích hoạt riêng.' }] },
          { s: 'Setup long hạng A trên BTC. OI tăng 18% trong 3 ngày, funding 0,012%, trung vị 0,004%.', opts: [
            { t: 'Vào đủ khối lượng theo quy tắc, ghi OI và funding vào nhật ký', good: true, why: 'Chưa số nào chạm ngưỡng cấm. Ghi lại để sau này kiểm tra chúng có ích hay không.' },
            { t: 'Bỏ lệnh, vì funding gấp 3 lần mức bình thường', why: 'Gấp 3 lần một số rất nhỏ vẫn là nhỏ: 0,012% còn xa 0,05%.' },
            { t: 'Vào gấp rưỡi, vì OI tăng chứng tỏ có tiền mới', why: 'Khối lượng tính từ rủi ro và dừng lỗ. OI tăng không cho biết phía nào sẽ thắng.' }] },
          { s: 'Netflow âm 5 ngày liền, mạng xã hội nói "nguồn cung cạn". D1 đang giảm, giá đóng dưới EMA 50.', opts: [
            { t: 'Long nhẹ để đón đầu cú sốc nguồn cung', why: 'Rút coin khỏi sàn không bắt giá tăng. Bạn đang long ngược cấu trúc.' },
            { t: 'Không long; chỉ tìm short nếu đủ điều kiện hạng A', good: true, why: 'Hướng do cấu trúc D1 và EMA 50 quyết định. Netflow chỉ là ghi chú.' },
            { t: 'Mua spot thay cho futures vì spot không cần theo xu hướng', why: 'Lệnh giao dịch spot cũng theo cùng quy tắc hướng. Đổi thị trường không làm lý do vào tốt hơn.' }] }
        ], need: 4
      }
    ]
  },

  'c3-b4': {
    goal: 'Đổi đúng giờ tin sang giờ Việt Nam, xác định khoảng cấm và giảm khối lượng để trượt giá vẫn trong 1R.',
    parts: [
      {
        kind: 'num', id: 'clock', title: 'Ghi một tin vào lịch',
        make: r => {
          const [name, d, m, t] = r.pick(EVENTS), s = summer(d, m), fomc = t === 840, vn = t + (s ? 11 : 12) * 60, wrong = t + (s ? 12 : 11) * 60;
          const day = d + (vn >= 1440 ? 1 : 0), a = vn - 30, b = vn + (fomc ? 60 : 30), dd = `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/2027`;
          const season = s ? 'mùa hè' : 'mùa đông', off = s ? 11 : 12;
          return {
            q: `${name} công bố lúc ${clock(t)} giờ miền Đông Mỹ ngày ${dd}. Năm 2027 Mỹ theo giờ mùa hè từ 14/03 đến 07/11.${fomc ? ' Họp báo bắt đầu 30 phút sau quyết định.' : ''} Ghi giờ dạng 19:30.`,
            asks: [
              { id: 'h', label: 'Giờ công bố theo giờ Việt Nam', unit: 'giờ:phút', ans: typed(vn), tol: 0, traps: [[typed(wrong), `Bạn dùng nhầm mùa. Ngày này Mỹ theo giờ ${season}, chênh ${off} giờ.`], [typed(t), 'Đây vẫn là giờ Mỹ.'], [typed(t + 7 * 60), 'Bạn cộng 7 từ giờ Mỹ. UTC+7 tính từ giờ UTC, không tính từ giờ miền Đông.']] },
              { id: 'd', label: 'Ngày theo giờ Việt Nam (chỉ ghi số ngày)', unit: '', ans: day, tol: 0, traps: [[fomc ? d : d + 1, fomc ? 'Đã qua nửa đêm ở Việt Nam nên phải sang ngày hôm sau.' : 'Buổi sáng ở Mỹ là buổi tối cùng ngày ở Việt Nam.']] },
              { id: 'a', label: 'Bắt đầu khoảng cấm mở lệnh', unit: 'giờ:phút', ans: typed(a), tol: 0, traps: [[typed(vn), 'Đây là giờ tin ra. Khoảng cấm bắt đầu trước đó 30 phút.'], [typed(vn - 60), 'Quy tắc là 30 phút trước tin, không phải 60.'], [typed(wrong - 30), 'Lùi 30 phút là đúng, nhưng giờ tin bị nhầm mùa.']] },
              { id: 'b', label: 'Hết khoảng cấm mở lệnh', unit: 'giờ:phút', ans: typed(b), tol: 0, traps: [[typed(vn + (fomc ? 30 : 60)), fomc ? 'Đây là lúc họp báo mới bắt đầu. Khoảng cấm kéo thêm 30 phút nữa.' : 'Mức 60 phút chỉ dành cho FOMC vì còn họp báo.'], [typed(wrong + (fomc ? 60 : 30)), 'Độ dài khoảng cấm đúng, nhưng giờ tin bị nhầm mùa.']] }
            ],
            hints: ['Xem ngày này nằm trước hay sau 14/03.'],
            steps: [`Ngày ${dd} Mỹ theo giờ ${season}: chênh ${off} giờ`, `${clock(t)} + ${off} giờ = ${clock(vn)} ngày ${day}/${String(m).padStart(2, '0')} giờ Việt Nam`, `Bắt đầu cấm: ${clock(vn)} lùi 30 phút = ${clock(a)}`, fomc ? `Họp báo ${clock(vn + 30)}, cộng 30 phút: hết cấm lúc ${clock(b)}` : `Hết cấm: 30 phút sau tin = ${clock(b)}`, 'Sau đó chờ thêm một nến H1 mở và đóng hoàn toàn rồi mới chấm lại setup.']
          };
        }
      },
      {
        kind: 'num', id: 'slip', title: 'Giữ lệnh qua tin mà không vượt 1R',
        make: r => {
          const cap = r.pick([3000, 4000, 5000, 6000]), p = r.int(50000, 88000, 500), d = r.int(600, 1200, 50), sl = p - d, sl2 = p - 1.5 * d, R = cap / 100;
          const c1 = d + (p + sl) * TAKER, c2 = 1.5 * d + (p + sl2) * TAKER, q1 = floorStep(R / c1, 0.001), q2 = floorStep(R / c2, 0.001), loss = q1 * c2, cut = +(q1 - q2).toFixed(3);
          return {
            q: `Tài khoản ${f(cap)} USDT, 1R = 1%. Bạn đang long ${f(q1, 3)} BTC từ ${price(p)}, dừng lỗ stop-market ${price(sl)}, phí 0,05% mỗi chiều. Sắp tới giờ CPI. Giả sử dừng lỗ trượt thêm 50% khoảng dừng lỗ. Bước khối lượng 0,001 BTC.`,
            asks: [
              { id: 'fill', label: 'Giá khớp khi trượt', unit: 'USDT', ans: sl2, tol: 0.0001, traps: [[sl, 'Đây là giá dừng lỗ, chưa trượt.'], [sl * 0.5, 'Trượt 50% của khoảng dừng lỗ, không phải 50% của giá.'], [p - 0.5 * d, 'Bạn lấy nửa khoảng dừng lỗ tính từ giá vào. Trượt là phần cộng thêm bên dưới dừng lỗ.']] },
              { id: 'r', label: 'Lỗ khi trượt, gồm phí, tính bằng R (số dương)', unit: 'R', ans: loss / R, tol: 0.008, traps: [[q1 * 1.5 * d / R, 'Bạn quên phí hai chiều.'], [1.5, 'Khoảng cách tăng 1,5 lần nhưng 1R đã gồm phí và khối lượng đã làm tròn xuống, nên phải tính lại.']] },
              { id: 'q', label: 'Khối lượng tối đa giữ qua tin để lỗ không quá 1R', unit: 'BTC', ans: q2, tol: 0.001, traps: [[floorStep(R / (1.5 * d), 0.001), 'Bạn quên phí trong mẫu số.'], [q1, 'Khối lượng này chỉ đúng khi dừng lỗ khớp đúng giá.'], [q2 + 0.001, 'Bạn làm tròn lên. Phải làm tròn xuống.']] },
              { id: 'cut', label: 'Cần đóng bớt', unit: 'BTC', ans: cut, tol: 0.001, traps: [[q2, 'Đây là phần giữ lại. Phần đóng bớt là phần còn lại của vị thế.'], [floorStep(q1 / 2, 0.001), 'Trượt 50% không có nghĩa là đóng một nửa.']] }
            ],
            hints: ['Lập lại phép tính khối lượng với khoảng dừng lỗ dài gấp rưỡi.'],
            steps: [`Giá khớp: ${price(sl)} − ${f(d)} × 50% = ${price(sl2)}`, `Mỗi BTC mất: ${f(1.5 * d)} + (${price(p)} + ${price(sl2)}) × 0,05% = ${f(c2)} USDT`, `Lỗ: ${f(q1, 3)} × ${f(c2)} = ${f(loss)} USDT = ${f(loss / R)}R`, `Khối lượng tối đa: ${f(R)} ÷ ${f(c2)} = ${f(R / c2, 5)}, làm tròn xuống ${f(q2, 3)} BTC`, `Đóng bớt: ${f(q1, 3)} − ${f(q2, 3)} = ${f(cut, 3)} BTC trước khi vào khoảng cấm. Dừng lỗ giữ nguyên.`]
          };
        }
      },
      {
        kind: 'case', id: 'news', title: 'Bốn lần tin ra', intro: 'Mọi giờ là giờ Việt Nam. Mục tiêu là không phạm quy tắc, không phải đoán đúng hướng.',
        steps: [
          { s: '20:20, CPI ra lúc 20:30. Nến H4 vừa đóng và cho một setup long hạng A.', opts: [
            { t: 'Vào ngay với nửa khối lượng, có dừng lỗ', why: 'Từ 30 phút trước tin không mở lệnh mới, dù khối lượng nhỏ.' },
            { t: 'Đặt sẵn lệnh stop mua trên đỉnh nến để tự khớp', why: 'Lệnh chờ khớp trong giờ tin vẫn là mở lệnh trong khoảng cấm, và thường khớp ở giá xấu.' },
            { t: 'Không vào; sau 21:00 chờ một nến H1 đóng rồi chấm lại', good: true, why: 'Setup có thể vẫn còn hoặc đã hỏng vì tin. Chấm lại từ đầu là cách duy nhất biết được.' }] },
          { s: 'FOMC ra lúc 02:00, họp báo 02:30. Bây giờ là 02:40, BTC đã tăng 1,5%, có vẻ yên ắng hơn.', opts: [
            { t: 'Vào được, vì đã qua 30 phút sau quyết định', why: 'Mốc 30 phút sau tin dùng cho CPI và bảng lương. Với FOMC phải tính từ lúc họp báo bắt đầu.' },
            { t: 'Chưa vào; khoảng cấm còn tới 03:00', good: true, why: 'Họp báo bắt đầu 02:30, cộng 30 phút là 03:00. Sau đó còn chờ nến H1 đóng.' },
            { t: 'Vào nếu giá phá đỉnh của nến vừa rồi', why: 'Bạn vẫn đang trong khoảng cấm, và phá đỉnh một nến ngắn không phải điều kiện kích hoạt.' }] },
          { s: 'Sáng Chủ nhật, một tin ngoài lịch làm BTC rơi 6% trong một giờ. Bạn đang long, dừng lỗ cách giá 0,4%.', opts: [
            { t: 'Hủy dừng lỗ, chờ giá hồi rồi thoát hòa vốn', why: 'Tháng 12/2026 BTC giảm 30,7% trong chưa đầy ba ngày. Bỏ dừng lỗ là bỏ giới hạn duy nhất của khoản lỗ.', fatal: true },
            { t: 'Để dừng lỗ làm việc, không mở lệnh mới cho tới khi biên độ co lại', good: true, why: 'Lỗ khoảng 1R cộng trượt giá. Sau đó chờ ít nhất một nến H4 đóng.' },
            { t: 'Mua thêm để kéo giá vốn xuống', why: 'Đây là gồng lỗ có nhồi thêm. Tổng rủi ro vượt 1R đúng lúc thị trường biến động nhất.', fatal: true }] },
          { s: 'Nhóm chat gửi ảnh chụp: "SEC vừa duyệt, sắp công bố, vào trước khi muộn". Giá coin đã tăng 9%.', opts: [
            { t: 'Tìm thông báo trên trang của SEC; không có thì bỏ qua', good: true, why: 'Tìm nguồn gốc, ngày đăng và ai được lợi. Kể cả tin thật, bạn vẫn cần setup hạng A.' },
            { t: 'Vào nhỏ trước, kiểm chứng sau cho kịp', why: 'Bạn mua sau khi giá đã tăng 9% theo một tấm ảnh. Người gửi ảnh có thể đang chờ người mua.' },
            { t: 'Hỏi trưởng nhóm nguồn tin rồi vào nếu họ chắc chắn', why: 'Người gửi tin không thể tự làm bằng chứng cho tin của mình.' }] }
        ], need: 4
      }
    ]
  }
};
