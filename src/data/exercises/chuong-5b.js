// Bài tập module 6 (nửa đầu): nhận diện setup, vào lệnh, dừng lỗ, chốt lời. Định dạng: SCHEMA.md
import { f, price, floorStep } from '../../lib/num.js';

const TAKER = 0.0005, MAKER = 0.0002, MMR = 0.004;
const side = d => d === 1 ? 'long' : 'short';
const up = d => d === 1;

export default {
  'c5-b5': {
    goal: 'Nhìn một biểu đồ và quyết định long, short hay đứng ngoài bằng bốn điều kiện có số đo.',
    parts: [
      {
        kind: 'chart', id: 'decide', task: 'decide', title: 'Quyết định trên biểu đồ thật', n: 6, need: 5,
        q: 'Xem D1 rồi mới xem H4. Kiểm tra lần lượt: nhãn D1 và EMA 50, nhịp hồi từ 2 ATR, nến H4 cuối đã đóng qua đỉnh (đáy) nến trước, còn ít nhất 2R tới vật cản. Thiếu một điều kiện là đứng ngoài. Phần vùng không chấm ở đây.'
      },
      {
        kind: 'num', id: 'ticket', title: 'Đo một setup trước khi xếp hạng',
        make: r => {
          const d = r.bool() ? 1 : -1, A = r.int(500, 900, 50), ext = r.int(48000, 86000, 100), entry = ext + d * r.int(6, 14) * A / 10, peak = ext + d * r.int(26, 60) * A / 10;
          const stop = ext - d * 0.3 * A, R = Math.abs(entry - stop), room = Math.abs(peak - entry), depth = Math.abs(peak - ext) / A, k = room / R;
          return {
            q: `D1 cho phép ${side(d)}. Trên H4, giá ${up(d) ? 'giảm' : 'hồi lên'} từ ${price(peak)} tới ${price(ext)}, rồi một nến đóng ở ${price(entry)}, ${up(d) ? 'trên đỉnh' : 'dưới đáy'} nến trước. ATR(14) H4 là ${price(A)}. ${up(d) ? 'Đỉnh' : 'Đáy'} ${price(peak)} cũng là vật cản gần nhất. Dùng vùng đệm 0,3 ATR.`,
            asks: [
              { id: 'depth', label: 'Nhịp hồi sâu', unit: 'ATR', ans: depth, tol: 0.02, traps: [[Math.abs(peak - entry) / A, 'Bạn đo từ đầu nhịp tới giá vào. Độ sâu đo tới điểm xa nhất của nhịp hồi.']] },
              { id: 'stop', label: 'Dừng lỗ', unit: 'USDT', ans: stop, tol: 0.0004, traps: [[ext, 'Bạn đặt ngay ở đáy (đỉnh) nhịp hồi. Thiếu vùng đệm thì râu nến dễ quét.'], [ext + d * 0.3 * A, 'Vùng đệm bị cộng ngược: dừng lỗ đang nằm bên trong nhịp hồi.'], [entry - d * 0.3 * A, 'Bạn đo đệm từ giá vào. Đệm tính từ điểm xa nhất của nhịp hồi.']] },
              { id: 'rr', label: 'Từ giá vào tới vật cản', unit: 'R', ans: k, tol: 0.02, traps: [[room / Math.abs(entry - ext), 'Bạn quên vùng đệm nên 1R bị ngắn lại và R:R trông đẹp hơn thật.'], [Math.abs(peak - ext) / R, 'Bạn đo từ đáy (đỉnh) nhịp hồi. Lãi chỉ tính từ giá vào.'], [R / room, 'Bạn chia ngược.']] }
            ],
            hints: ['1R là khoảng từ giá vào tới dừng lỗ, đã gồm vùng đệm.', 'Lấy khoảng tới vật cản chia cho 1R.'],
            steps: [`Độ sâu: |${price(peak)} − ${price(ext)}| ÷ ${price(A)} = ${f(depth, 1)} ATR (cần ít nhất 2)`, `Dừng lỗ: ${price(ext)} ${up(d) ? '−' : '+'} 0,3 × ${price(A)} = ${price(stop)}`, `1R = ${price(R)}, bằng ${f(R / A)} ATR (tối đa 3)`, `Tới vật cản: ${price(room)} ÷ ${price(R)} = ${f(k)}R. ${k >= 2 ? 'Đạt điều kiện R:R.' : 'Chưa đủ 2R: không vào, dù các điều kiện khác đều đẹp.'}`]
          };
        }
      },
      {
        kind: 'sort', id: 'grade', title: 'Xếp hạng từng phiếu setup', q: 'Điều gì không nhắc tới thì coi như đạt. Hạng A: đủ bốn điều kiện và không bị cấm. Hạng B: thiếu đúng một. Hạng C: thiếu từ hai, hoặc dính danh sách cấm.',
        groups: [['A', 'Hạng A, được vào'], ['B', 'Hạng B, ghi nhật ký'], ['C', 'Hạng C, bỏ qua']],
        items: [
          { t: 'D1 tăng, trên EMA 50. Hồi 3 ATR về vùng có 2 đáy. Nến H4 đóng trên đỉnh nến trước. Còn 2,3R', g: 'A', why: 'Đủ bối cảnh, vùng, kích hoạt và R:R, không dính lệnh cấm nào.' },
          { t: 'D1 giảm, dưới EMA 50. Hồi 2,6 ATR lên vùng. Nến H4 đang dưới đáy nến trước, còn 40 phút mới đóng. Còn 2,8R', g: 'B', why: 'Chỉ thiếu kích hoạt. Chờ nến đóng rồi chấm lại, kể cả R:R.' },
          { t: 'D1 tăng, trên EMA 50. Hồi 2,5 ATR về vùng, đã kích hoạt. Đỉnh gần nhất cách 1,6R', g: 'B', why: 'Thiếu R:R. Không được dời mục tiêu ra xa hoặc kéo dừng lỗ lại gần cho đủ 2R.' },
          { t: 'D1 giảm, dưới EMA 50. Đủ vùng, kích hoạt, còn 3R để short. Funding −0,03% mỗi 4 giờ', g: 'C', why: 'Tương đương −0,06% mỗi 8 giờ nên bị cấm short mới. Danh sách cấm thắng bốn điều kiện.' },
          { t: 'D1 có đỉnh cao dần, đáy thấp dần. Nến H4 kích hoạt long đẹp ở vùng hỗ trợ. Còn 2,2R', g: 'B', why: 'Nhãn D1 không rõ nên thiếu bối cảnh. Ba điều kiện còn lại không bù được.' },
          { t: 'D1 tăng, trên EMA 50. Giá cách vùng gần nhất 1,8 ATR, chưa có nến kích hoạt. Còn 2,5R', g: 'C', why: 'Thiếu cả vùng lẫn kích hoạt, và giữa biên độ cũng nằm trong danh sách cấm.' },
          { t: 'D1 giảm, dưới EMA 50. Đủ vùng, kích hoạt, còn 2,1R. CPI Mỹ công bố sau 25 phút', g: 'C', why: 'Nằm trong 30 phút trước tin. Hết khoảng cấm thì chấm lại từ đầu.' }
        ]
      }
    ]
  },

  'c5-b6': {
    goal: 'Tính được lỡ lệnh rồi có còn vào được không, chia lệnh mà không vượt 1R, và tránh đúng giờ tin.',
    parts: [
      {
        kind: 'num', id: 'late', title: 'Lỡ lệnh rồi, còn được vào tới giá nào',
        make: r => {
          const d = r.bool() ? 1 : -1, p = r.int(1500, 3200, 20), R = r.int(24, 60, 2), stop = p - d * R, k = r.pick([2.4, 2.6, 2.8, 3, 3.2]), tp = p + d * Math.round(R * k), run = r.pick([0.3, 0.5, 0.6, 0.8]), now = p + d * Math.round(R * run);
          const lim = (tp + 2 * stop) / 3, rr = Math.abs(tp - now) / Math.abs(now - stop), ok = d * (lim - now) >= 0;
          return {
            q: `Kế hoạch ${side(d)} ETH: vào ${price(p)}, dừng lỗ ${price(stop)}, mục tiêu ${price(tp)} (vật cản gần nhất). Limit chưa khớp, giá đã chạy tới ${price(now)}.`,
            asks: [
              { id: 'lim', label: `Giá vào ${up(d) ? 'cao' : 'thấp'} nhất còn chấp nhận được`, unit: 'USDT', ans: lim, tol: 0.001, traps: [[p + d * R, 'Đây là mức chạy 1R, chỉ dùng để hủy limit. Nó không bảo đảm còn 2R.'], [(tp + stop) / 2, 'Tại điểm giữa chỉ còn 1R. Quy tắc cần 2R.'], [tp - d * 2 * R, 'Bạn giữ 1R cũ. Vào muộn hơn thì khoảng dừng lỗ dài ra, phải tính lại.']] },
              { id: 'rr', label: 'R:R nếu mua đuổi ngay ở giá hiện tại', unit: 'R', ans: rr, tol: 0.015, traps: [[Math.abs(tp - now) / R, 'Bạn chia cho 1R của kế hoạch cũ. Khoảng dừng lỗ mới tính từ giá hiện tại.'], [k, 'Đây là R:R của kế hoạch gốc, trước khi giá chạy.'], [1 / rr, 'Bạn chia ngược.']] }
            ],
            hints: ['Dừng lỗ và mục tiêu giữ nguyên, chỉ giá vào thay đổi.', 'Cần: khoảng tới mục tiêu = 2 × khoảng tới dừng lỗ. Giải ra giá vào.'],
            steps: [`(Mục tiêu + 2 × dừng lỗ) ÷ 3 = (${price(tp)} + 2 × ${price(stop)}) ÷ 3 = ${f(lim, 1)}`, `Tại ${price(now)}: lời ${price(Math.abs(tp - now))}, lỗ ${price(Math.abs(now - stop))}`, `R:R mới: ${f(rr)}R`, ok ? 'Vẫn còn từ 2R trở lên: được vào nếu bốn điều kiện chưa đổi.' : 'Dưới 2R: hủy, ghi nhật ký "bỏ theo quy tắc".']
          };
        }
      },
      {
        kind: 'num', id: 'split', title: 'Chia lệnh hai phần mà không vượt 1R',
        make: r => {
          const R = r.pick([10, 15, 20, 25]), a = r.int(48000, 86000, 100), gap = r.int(200, 600, 50), b = a - gap, sl = b - r.int(400, 1000, 50);
          const da = a - sl, db = b - sl, fee = a * TAKER + b * MAKER + 2 * sl * TAKER, q = floorStep(R / (da + db + fee), 0.001);
          return {
            q: `Long BTC, 1R = ${R} USDT. Phần 1 vào market ở ${price(a)}, phần 2 đặt limit ở ${price(b)}, dừng lỗ chung ${price(sl)}. Hai phần bằng nhau. Phí taker 0,05%, maker 0,02%; dừng lỗ là stop-market. Bước 0,001 BTC.`,
            asks: [
              { id: 'q', label: 'Khối lượng mỗi phần', unit: 'BTC', ans: q, tol: 0.001, traps: [[floorStep(R / da, 0.001), 'Bạn cho mỗi phần rủi ro trọn 1R. Cả hai khớp thì lỗ gần gấp đôi.'], [q + 0.001, 'Bạn làm tròn lên nên vượt 1R.'], [floorStep(2 * R / (da + db + fee), 0.001), 'Đây là tổng hai phần. Đề hỏi một phần.']] },
              { id: 'loss', label: 'Lỗ khi cả hai khớp rồi chạm dừng lỗ, gồm phí', unit: 'USDT', ans: q * (da + db + fee), tol: 0.012, traps: [[q * (da + db), 'Bạn quên phí.'], [q * (da + a * TAKER + sl * TAKER), 'Đây chỉ là phần 1. Trường hợp xấu nhất là cả hai cùng khớp.']] }
            ],
            hints: ['Trường hợp xấu nhất là cả hai phần khớp rồi mới chạm dừng lỗ.', 'Cộng hai khoảng dừng lỗ với phí của cả bốn lần khớp cho 1 BTC mỗi phần, rồi lấy 1R chia cho tổng đó.'],
            steps: [`Hai khoảng dừng lỗ: ${price(da)} + ${price(db)} = ${price(da + db)}`, `Phí mỗi 1 BTC mỗi phần: vào ${f(a * TAKER + b * MAKER)} + thoát ${f(2 * sl * TAKER)} = ${f(fee)}`, `${R} ÷ ${f(da + db + fee)} = ${f(R / (da + db + fee), 5)}, làm tròn xuống ${f(q, 3)} BTC`, `Lỗ xấu nhất: ${f(q, 3)} × ${f(da + db + fee)} = ${f(q * (da + db + fee))} USDT`]
          };
        }
      },
      {
        kind: 'sort', id: 'clock', title: 'Giờ này có được mở lệnh không', q: 'Giờ Việt Nam. Mỹ theo giờ mùa hè từ 14/3 tới 07/11/2027. Chỉ xét khoảng cấm quanh tin.',
        groups: [['no', 'Đang bị cấm'], ['yes', 'Ngoài khoảng cấm']],
        items: [
          { t: 'CPI ngày 13/1/2027, lúc 20:10', g: 'no', why: 'Mùa đông CPI ra lúc 20:30, cấm 20:00–21:00.' },
          { t: 'CPI ngày 13/1/2027, lúc 19:20', g: 'yes', why: 'Khoảng cấm mùa đông bắt đầu từ 20:00. Dùng nhầm giờ mùa hè sẽ ra kết quả ngược lại.' },
          { t: 'CPI ngày 12/5/2027, lúc 19:50', g: 'no', why: 'Mùa hè CPI ra lúc 19:30, cấm 19:00–20:00.' },
          { t: 'CPI ngày 12/5/2027, lúc 20:20', g: 'yes', why: 'Khoảng cấm mùa hè đã hết lúc 20:00. Vẫn nên chờ nến H4 kế tiếp đóng.' },
          { t: 'FOMC ngày 28/1/2027, lúc 02:45', g: 'no', why: 'Quyết định 02:00, họp báo 02:30, cấm tới 03:00. Hết 30 phút sau quyết định vẫn chưa đủ.' },
          { t: 'FOMC ngày 29/4/2027, lúc 02:10', g: 'yes', why: 'Mùa hè quyết định 01:00, họp báo 01:30, khoảng cấm hết lúc 02:00.' },
          { t: 'Bảng lương ngày 5/3/2027, lúc 20:55', g: 'no', why: 'Bảng lương cũng ra 20:30 vào mùa đông, cấm tới 21:00.' }
        ]
      }
    ]
  },

  'c5-b7': {
    goal: 'Đặt dừng lỗ ngoài điểm vô hiệu, rồi suy ra khối lượng, ký quỹ và giá thanh lý.',
    parts: [
      {
        kind: 'chart', id: 'stop', task: 'stop', title: 'Đặt dừng lỗ trên biểu đồ thật', n: 5, need: 4,
        q: 'Setup đã có hướng và giá vào. Tìm đáy (đỉnh) của nhịp hồi, rồi kéo dừng lỗ ra ngoài mức đó 0,2–0,5 ATR(14) H4.'
      },
      {
        kind: 'num', id: 'plan', title: 'Từ nhịp hồi tới giá thanh lý',
        make: r => {
          const btc = r.bool(), d = r.bool() ? 1 : -1, cap = r.pick([1000, 1500, 2000, 3000]), rk = r.pick([0.5, 1]);
          const A = btc ? r.int(500, 900, 50) : r.int(20, 44, 2), ext = btc ? r.int(48000, 82000, 100) : r.int(1500, 3000, 10), e = ext + d * Math.round(A * r.pick([0.8, 1, 1.2, 1.5]));
          const sl = ext - d * 0.3 * A, dist = Math.abs(e - sl), cost = dist + (e + sl) * TAKER, R = cap * rk / 100, q = floorStep(R / cost, 0.001), liq = e * (1 - d * (0.2 - MMR)), k = Math.abs(e - liq) / dist, dp = btc ? 0 : 1;
          return {
            q: `Tài khoản ${f(cap)} USDT, rủi ro ${f(rk)}%. ${side(d) === 'long' ? 'Long' : 'Short'} ${btc ? 'BTC' : 'ETH'} ở ${price(e)}. ${up(d) ? 'Đáy' : 'Đỉnh'} nhịp hồi ${price(ext)}, ATR(14) H4 = ${price(A)}, vùng đệm 0,3 ATR. Isolated 5x, MMR 0,4%, taker 0,05% mỗi chiều, bước 0,001 ${btc ? 'BTC' : 'ETH'}.`,
            asks: [
              { id: 'sl', label: 'Dừng lỗ', unit: 'USDT', ans: sl, tol: 0.0004, traps: [[ext, 'Thiếu vùng đệm: dừng lỗ nằm đúng chỗ râu nến hay quét.'], [ext + d * 0.3 * A, 'Đệm bị tính ngược, dừng lỗ nằm bên trong nhịp hồi.'], [e - d * 0.3 * A, 'Đệm tính từ điểm vô hiệu, không từ giá vào.']] },
              { id: 'q', label: 'Khối lượng', unit: btc ? 'BTC' : 'ETH', ans: q, tol: 0.001, traps: [[floorStep(R / dist, 0.001), 'Bạn quên phí hai chiều.'], [floorStep(R / (Math.abs(e - ext) + (e + ext) * TAKER), 0.001), 'Bạn tính với khoảng chưa có vùng đệm.'], [q + 0.001, 'Phải làm tròn xuống.'], [floorStep(5 * R / cost, 0.001), 'Đòn bẩy không nằm trong công thức khối lượng.']] },
              { id: 'liq', label: 'Giá thanh lý gần đúng', unit: 'USDT', ans: liq, tol: 0.0015, traps: [[e * (1 - d * 0.2), 'Bạn quên MMR.'], [e * (1 + d * (0.2 - MMR)), 'Ngược chiều: long bị thanh lý khi giá giảm, short khi giá tăng.']] },
              { id: 'k', label: 'Thanh lý cách giá vào gấp mấy lần khoảng dừng lỗ', unit: 'lần', ans: k, tol: 0.02, traps: [[Math.abs(sl - liq) / dist, 'Bạn đo từ dừng lỗ. Cả hai khoảng đều đo từ giá vào.']] }
            ],
            hints: ['Làm đúng thứ tự: dừng lỗ, khối lượng, rồi mới tới thanh lý.', 'Khoảng tới thanh lý ở 5x là 1 ÷ 5 − 0,4% = 19,6% giá vào.'],
            steps: [`Dừng lỗ: ${price(ext)} ${up(d) ? '−' : '+'} 0,3 × ${price(A)} = ${f(sl, dp)}`, `Mỗi coin mất: ${f(dist, dp)} + phí ${f((e + sl) * TAKER)} = ${f(cost)}`, `Khối lượng: ${f(R)} ÷ ${f(cost)} = ${f(R / cost, 5)}, làm tròn xuống ${f(q, 3)}`, `Ký quỹ: ${f(q, 3)} × ${price(e)} ÷ 5 = ${f(q * e / 5)} USDT`, `Giá thanh lý: ${price(e)} × ${f(1 - d * (0.2 - MMR), 3)} = ${f(liq, dp)}, gấp ${f(k, 1)} lần khoảng dừng lỗ: ${k >= 3 ? 'đạt' : 'không đạt'}`]
          };
        }
      },
      {
        kind: 'pick', id: 'bad', title: 'Tìm lỗi trong phiếu dừng lỗ', q: 'Long BTC ở 62.000, đáy nhịp hồi 61.000, ATR(14) H4 là 700, tài khoản 2.000 USDT, rủi ro 1%. Chọn mọi dòng sai quy tắc.',
        items: [
          { t: 'Dừng lỗ 60.980, ngay dưới đáy cho chặt', ok: true, why: 'Đệm chỉ 20 USDT, chưa tới 0,03 ATR. Cần khoảng 0,3 ATR, tức 60.790.' },
          { t: 'Loại lệnh: Stop-Market, kích hoạt theo Mark', why: 'Đúng: chắc thoát hơn stop-limit và ít bị giật bởi một sổ lệnh.' },
          { t: 'Khối lượng 0,016 BTC vì 20 ÷ 1.210 = 0,0165', ok: true, why: 'Quên phí: 20 ÷ (1.210 + 61) = 0,0157, làm tròn xuống 0,015. Với 0,016 thì lỗ 20,3 USDT, vượt 1R.' },
          { t: 'Isolated 5x, giá thanh lý quanh 49.850', why: 'Đúng: cách 19,6%, gấp khoảng 10 lần khoảng dừng lỗ.' },
          { t: 'Giá xuống gần dừng lỗ thì hạ thêm 300 USDT cho có chỗ thở', ok: true, why: 'Dừng lỗ không bao giờ được dời xa hơn. Muốn rộng hơn thì phải tính từ trước khi vào.' },
          { t: 'Đạt 1R và có đáy H4 mới 62.600 thì dời dừng lỗ lên 62.390', why: 'Đúng: 62.600 − 0,3 × 700 = 62.390, cao hơn mức hòa vốn sau phí 62.062.' },
          { t: 'Vừa khớp xong sẽ đặt dừng lỗ sau vài phút khi giá ổn định', ok: true, why: 'Dừng lỗ đặt cùng lúc với lệnh vào. Vài phút không có dừng lỗ là vài phút rủi ro không giới hạn.' }
        ]
      }
    ]
  },

  'c5-b8': {
    goal: 'Tính được kết quả khi chốt từng phần và chọn đúng hành động ở mỗi nến H4 đóng.',
    parts: [
      {
        kind: 'num', id: 'half', title: 'Chốt một nửa rồi kéo dừng lỗ',
        make: r => {
          const d = r.bool() ? 1 : -1, q = r.pick([0.01, 0.02, 0.04]), e = r.int(48000, 86000, 500), D = r.int(800, 1800, 50), sl = e - d * D, k = r.pick([1, 1.5, 2.5, 3]), out = e + d * D * k, R = q * D;
          const a = q / 2 * 2 * D, b = q / 2 * k * D, tot = a + b;
          return {
            q: `${up(d) ? 'Long' : 'Short'} ${f(q, 3)} BTC ở ${price(e)}, dừng lỗ ${price(sl)}. Bạn chốt 50% ở 2R. Phần còn lại sau đó bị dừng lỗ kéo theo đóng ở ${price(out)}. Chưa tính phí.`,
            asks: [
              { id: 'tp', label: 'Giá chốt 50%', unit: 'USDT', ans: e + d * 2 * D, tol: 0.0006, traps: [[e + d * D, 'Đây là mức 1R.'], [e - d * 2 * D, 'Ngược chiều: mức chốt lời nằm phía có lãi.'], [sl + d * 2 * D, 'Bạn đo 2R từ dừng lỗ. R luôn đo từ giá vào.']] },
              { id: 'tot', label: 'Tổng lãi của cả lệnh', unit: 'USDT', ans: tot, traps: [[a, 'Bạn mới tính nửa đã chốt ở 2R.'], [b, 'Bạn mới tính nửa còn lại.'], [2 * a + 2 * b, 'Bạn dùng cả khối lượng cho hai lần đóng. Mỗi lần chỉ đóng một nửa.']] },
              { id: 'r', label: 'Quy ra R', unit: 'R', ans: tot / R, tol: 0.015, traps: [[2 + k, 'Không cộng thẳng hai số R: mỗi phần chỉ có nửa khối lượng.'], [k, 'Đây là số R của riêng phần sau.']] }
            ],
            hints: ['1R của cả lệnh = khối lượng ban đầu × khoảng dừng lỗ.', 'Tính lãi từng nửa rồi cộng lại, sau đó chia cho 1R ban đầu.'],
            steps: [`1R = ${f(q, 3)} × ${price(D)} = ${f(R)} USDT`, `Nửa đầu ở ${price(e + d * 2 * D)}: ${f(q / 2, 3)} × ${price(2 * D)} = ${f(a)} USDT`, `Nửa sau ở ${price(out)}: ${f(q / 2, 3)} × ${price(k * D)} = ${f(b)} USDT`, `Tổng ${f(tot)} USDT = ${f(tot / R)}R${tot / R < 2 ? ', thấp hơn chốt hết ở 2R. Đó là giá phải trả để có những lần chạy xa.' : ', bằng hoặc hơn chốt hết ở 2R.'}`]
          };
        }
      },
      {
        kind: 'case', id: 'bars', title: 'Quyết định sau mỗi nến H4 đóng',
        intro: 'Long 0,01 BTC ở 60.000, dừng lỗ 58.800 (1R = 1.200), ATR(14) H4 = 700. Limit reduce-only 0,005 BTC đã đặt ở 62.400. Bạn chỉ xem lệnh khi nến H4 đóng.',
        steps: [
          { s: 'Nến thứ 4 đóng ở 61.350, cao nhất từng chạm 61.500. H4 chưa xác nhận đáy mới nào.', opts: [
            { t: 'Dời dừng lỗ lên 60.060 vì giá đã qua 1R', why: 'Mới đạt một nửa điều kiện. Chưa có đáy H4 mới cao hơn giá vào thì một nhịp điều chỉnh bình thường cũng quét được.' },
            { t: 'Giữ nguyên dừng lỗ 58.800 và lệnh chốt 62.400', good: true, why: 'Đã đạt 1R nhưng chưa có đáy mới xác nhận, nên chưa được dời.' },
            { t: 'Chốt cả lệnh vì 1R đã là một khoản lãi tốt', why: 'Kế hoạch là 50% ở 2R. Cắt lãi sớm trong khi lệnh thua vẫn mất đủ 1R sẽ kéo trung bình xuống.' } ] },
          { s: 'Nến thứ 8 đóng ở 61.700. H4 vừa xác nhận một đáy swing ở 60.900.', opts: [
            { t: 'Dời dừng lỗ lên 60.690, bằng 60.900 trừ 0,3 ATR', good: true, why: 'Đủ cả hai điều kiện. 60.900 − 210 = 60.690, cao hơn mức hòa vốn sau phí 60.060.' },
            { t: 'Dời dừng lỗ lên 60.900, ngay tại đáy vừa xác nhận', why: 'Thiếu vùng đệm. Giá chỉ cần kiểm tra lại đáy là bạn bị đóng.' },
            { t: 'Dời dừng lỗ lên 61.500 để giữ được nhiều lãi hơn', why: 'Mức này không gắn với cấu trúc nào và chỉ cách giá 0,3 ATR.' } ] },
          { s: 'Giá chạm 62.400, một nửa đã chốt. Nến đóng ở 62.500, chưa có đáy mới.', opts: [
            { t: 'Dời dừng lỗ về 60.060 vì vừa chốt xong một nửa', why: 'Dừng lỗ đang ở 60.690, cao hơn hòa vốn. Dời về 60.060 là dời xa hơn, bị cấm.' },
            { t: 'Mua lại 0,005 BTC vì xu hướng đang rất mạnh', why: 'Không có nhịp hồi và nến kích hoạt mới thì không phải setup. Đây là đuổi giá.' },
            { t: 'Giữ dừng lỗ 60.690, chờ đáy H4 mới rồi mới dời', good: true, why: 'Dừng lỗ đã cao hơn mức hòa vốn nên quy tắc sau 2R đã được đáp ứng sẵn.' } ] },
          { s: 'Hôm sau giá lùi về 61.300. Nến D1 vừa đóng dưới đáy swing D1 gần nhất. Dừng lỗ vẫn chưa bị chạm.', opts: [
            { t: 'Giữ tới khi chạm 60.690, vì dừng lỗ là quyết định cuối cùng', why: 'Dừng lỗ là mức cuối cùng, nhưng D1 mất nhãn là lý do đóng sớm đã viết trong kế hoạch.' },
            { t: 'Đóng phần còn lại vì D1 đã mất nhãn tăng', good: true, why: 'Lý do để long nằm ở D1. Lý do đó hết thì đóng, dù đang lãi hay lỗ.' },
            { t: 'Hạ dừng lỗ xuống 59.900 để chờ D1 hồi phục lại', fatal: true, why: 'Dời dừng lỗ xa hơn đúng lúc bối cảnh xấu đi: lỗi làm một lệnh nhỏ thành khoản lỗ lớn.' } ] }
        ]
      },
      {
        kind: 'num', id: 'add', title: 'Thêm vị thế thì xấu nhất còn lại bao nhiêu',
        make: r => {
          const q1 = r.pick([0.008, 0.01, 0.012]), e1 = r.int(48000, 80000, 500), s = e1 + r.int(800, 1600, 50), e2 = s + r.int(700, 1500, 50), q2 = r.pick([0.004, 0.005, 0.006]);
          const g1 = q1 * (s - e1), g2 = q2 * (s - e2), fee = (q1 * e1 + q2 * e2 + (q1 + q2) * s) * TAKER, net = g1 + g2 - fee;
          return {
            q: `Lần 1: long ${f(q1, 3)} BTC ở ${price(e1)}, đã kéo dừng lỗ lên ${price(s)}. Có setup mới, bạn thêm ${f(q2, 3)} BTC ở ${price(e2)}, dừng lỗ chung ${price(s)}. Mọi lần khớp đều taker 0,05%.`,
            asks: [
              { id: 'avg', label: 'Giá vào trung bình', unit: 'USDT', ans: (q1 * e1 + q2 * e2) / (q1 + q2), tol: 0.0007, traps: [[(e1 + e2) / 2, 'Trung bình cộng chỉ đúng khi hai lần bằng nhau. Phải tính theo khối lượng.']] },
              { id: 'net', label: 'Kết quả ròng nếu chạm dừng lỗ chung', unit: 'USDT', ans: net, tol: 0.01, abs: 0.02, traps: [[g1 + g2, 'Bạn quên phí của cả bốn lần khớp.'], [g2, 'Đây chỉ là khoản lỗ của phần thêm. Lần 1 đã khóa lãi.'], [g1, 'Đây chỉ là lãi của lần 1. Phần thêm sẽ lỗ.'], [g1 - g2 - fee, 'Phần thêm vào cao hơn dừng lỗ nên phải mang dấu âm.']] }
            ],
            hints: ['Tách hai lần vào: lần nào lãi, lần nào lỗ khi giá về dừng lỗ chung?', 'Cộng hai kết quả rồi trừ phí của mọi lần khớp.'],
            steps: [`Trung bình: (${f(q1, 3)} × ${price(e1)} + ${f(q2, 3)} × ${price(e2)}) ÷ ${f(q1 + q2, 3)} = ${f((q1 * e1 + q2 * e2) / (q1 + q2))}`, `Lần 1: ${f(q1, 3)} × ${price(s - e1)} = ${f(g1)} USDT`, `Lần 2: ${f(q2, 3)} × (−${price(e2 - s)}) = ${f(g2)} USDT`, `Phí: ${f(fee)} USDT. Kết quả ròng ${f(net)} USDT`, net >= 0 ? 'Không âm: đạt điều kiện để thêm.' : 'Âm: phải giảm khối lượng thêm, hoặc không thêm.']
          };
        }
      }
    ]
  }
};
