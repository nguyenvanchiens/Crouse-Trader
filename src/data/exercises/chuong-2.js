// Bài tập module 2: Đọc biểu đồ. Định dạng: SCHEMA.md
import { f, price } from '../../lib/num.js';

export default {
  'c2-b1': {
    goal: 'Tách được một cây nến thành số, biết lúc nào nó đóng theo giờ Việt Nam, và nhận ra cây búa bằng ngưỡng thay vì bằng mắt.',
    parts: [
      {
        kind: 'num', id: 'parts', title: 'Tách một cây nến thành số',
        make: r => {
          const p = r.pick([3000, 80000]), u = p / 1000, o = p + r.int(-5, 5) * u, body = r.int(3, 12) * u, up = r.int(1, 9) * u, dn = r.int(10, 22) * u, green = r.bool();
          const c = green ? o + body : o - body, h = Math.max(o, c) + up, l = Math.min(o, c) - dn, R = h - l;
          return {
            q: 'Một nến H4 vừa đóng. Tách nó ra trước khi nghĩ tới tên mẫu nến.',
            given: [['Mở', price(o)], ['Cao', price(h)], ['Thấp', price(l)], ['Đóng', price(c)]],
            asks: [
              { id: 'body', label: 'Thân nến', unit: 'USDT', ans: body, traps: [[R, 'Đây là biên độ, từ thấp nhất tới cao nhất. Thân chỉ tính từ giá mở tới giá đóng.']] },
              { id: 'low', label: 'Bóng dưới', unit: 'USDT', ans: dn, traps: [[dn + body, green ? 'Bạn trừ từ giá đóng. Nến xanh có đáy thân là giá mở.' : 'Bạn trừ từ giá mở. Nến đỏ có đáy thân là giá đóng.'], [up, 'Đây là bóng trên. Bóng dưới nằm giữa đáy thân và giá thấp nhất.']] },
              { id: 'upct', label: 'Bóng trên chiếm bao nhiêu % biên độ', unit: '%', ans: up / R * 100, tol: 0.015, traps: [[up / body * 100, 'Bạn chia cho thân nến. Ngưỡng 10% của cây búa tính trên biên độ.'], [(up + body) / R * 100, green ? 'Bạn đo từ giá mở. Nến xanh có đỉnh thân là giá đóng.' : 'Bạn đo từ giá đóng. Nến đỏ có đỉnh thân là giá mở.']] }
            ],
            hints: [`Nến này ${green ? 'xanh' : 'đỏ'}. Vậy đáy thân là giá mở hay giá đóng?`, 'Biên độ = cao nhất − thấp nhất. Bóng trên = cao nhất − đỉnh thân.'],
            steps: [`Đóng ${green ? 'trên' : 'dưới'} mở nên nến ${green ? 'xanh' : 'đỏ'}, đáy thân là giá ${green ? 'mở' : 'đóng'} ${price(Math.min(o, c))}`, `Thân: ${price(Math.max(o, c))} − ${price(Math.min(o, c))} = ${f(body)}`, `Bóng dưới: ${price(Math.min(o, c))} − ${price(l)} = ${f(dn)}`, `Biên độ ${f(R)}, bóng trên ${f(up)}: ${f(up)} ÷ ${f(R)} = ${f(up / R * 100, 1)}%. ${up / R <= 0.1 ? 'Không quá 10%, đạt điều kiện này của cây búa.' : 'Quá 10%, nên không phải cây búa.'}`]
          };
        }
      },
      {
        kind: 'num', id: 'clock', title: 'Nến này đóng lúc mấy giờ ở Việt Nam',
        make: r => {
          const h = r.pick([0, 4, 8, 12, 16, 20]), vn = (h + 11) % 24, T = r.int(9, 23);
          return {
            q: `Một nến H4 mở lúc ${h}:00 UTC. Cùng ngày hôm đó, bạn mở biểu đồ D1 lúc ${T}:00 giờ Việt Nam.`,
            asks: [
              { id: 'h4', label: 'Nến H4 đó đóng lúc mấy giờ Việt Nam', unit: 'giờ', ans: vn, tol: 0, traps: [[(h + 4) % 24, 'Đây là giờ đóng theo UTC. Việt Nam đi trước UTC 7 giờ.'], [(h + 7) % 24, 'Đây là giờ mở nến theo giờ Việt Nam. Nến H4 đóng sau đó 4 giờ.']] },
              { id: 'left', label: 'Còn bao nhiêu giờ nữa nến D1 đang chạy mới đóng', unit: 'giờ', ans: 31 - T, tol: 0, traps: [[24 - T, 'Bạn đếm tới nửa đêm Việt Nam. Nến D1 đóng lúc 07:00 sáng hôm sau.'], [T - 7, 'Đây là số giờ nến đã chạy, không phải số giờ còn lại.']] }
            ],
            hints: ['Giờ Việt Nam = giờ UTC + 7. Quá 24 thì trừ 24.', 'Nến D1 đóng lúc 00:00 UTC. Đó là mấy giờ sáng ở Việt Nam?'],
            steps: [`Mở ${h}:00 UTC, đóng sau 4 giờ: ${(h + 4) % 24}:00 UTC`, `Cộng 7 giờ: ${vn}:00 giờ Việt Nam`, `Nến D1 đóng lúc 07:00 sáng hôm sau. Từ ${T}:00 tới đó còn ${24 - T} + 7 = ${31 - T} giờ. Trong ${31 - T} giờ đó, hình dạng nến vẫn có thể đổi.`]
          };
        }
      },
      {
        kind: 'pick', id: 'hammer', title: 'Tìm các cây búa đạt chuẩn', q: 'Chọn mọi nến là cây búa theo ngưỡng của bài: bóng dưới từ 2 lần thân, bóng trên không quá 10% biên độ, thân trên 5% biên độ, và đáy thấp nhất 10 nến.',
        items: [
          { t: 'Đáy thấp nhất 10 nến. Mở 2.000, cao 2.006, thấp 1.940, đóng 2.004', ok: true, why: 'Thân 4 (6% biên độ), bóng dưới 60, bóng trên 2 (3% biên độ). Đủ cả bốn điều kiện.' },
          { t: 'Đáy thấp nhất 10 nến. Mở 505, cao 506, thấp 480, đóng 500', ok: true, why: 'Nến đỏ vẫn được. Thân 5, bóng dưới 20 (gấp 4 lần), bóng trên 1 (4% biên độ).' },
          { t: 'Đỉnh cao nhất 10 nến. Mở 100, cao 101, thấp 90, đóng 98', why: 'Hình dạng giống búa nhưng nằm sau nhịp tăng. Đây là người treo cổ.' },
          { t: 'Đáy thấp nhất 10 nến. Mở 80.000, cao 80.900, thấp 78.500, đóng 80.300', why: 'Bóng dưới gấp 5 lần thân, nhưng bóng trên 600 chiếm 25% biên độ.' },
          { t: 'Đáy thấp nhất 10 nến. Mở 3.000, cao 3.002, thấp 2.940, đóng 3.001', why: 'Thân 1 trên biên độ 62, chưa tới 2%. Xét doji trước, nên đây là doji.' },
          { t: 'Đáy thấp nhất 10 nến. Mở 60, cao 62,1, thấp 57, đóng 62', why: 'Bóng dưới 3 chỉ gấp 1,5 lần thân 2.' }
        ]
      }
    ]
  },

  'c2-b2': {
    goal: 'Gắn nhãn tăng, giảm, không rõ giống hệt người khác làm cùng quy tắc, và chỉ ra mức giá làm nhãn đó sai.',
    parts: [
      {
        kind: 'sort', id: 'label', title: 'Gắn nhãn từ dãy đỉnh đáy', q: 'Mỗi dòng cho 2 đỉnh swing và 2 đáy swing gần nhất trên D1, theo thứ tự trước → sau.',
        groups: [['up', 'Tăng'], ['down', 'Giảm'], ['un', 'Không rõ']],
        items: [
          { t: 'Đỉnh 120 → 128. Đáy 105 → 111. Chưa nến nào đóng dưới 111', g: 'up', why: 'Đỉnh cao hơn, đáy cao hơn, đáy gần nhất chưa bị phá. Mức làm nhãn sai là 111.' },
          { t: 'Đỉnh 64.000 → 62.500. Đáy 58.000 → 57.200. Chưa nến nào đóng trên 62.500', g: 'down', why: 'Đỉnh thấp hơn, đáy thấp hơn. Mức làm nhãn sai là 62.500.' },
          { t: 'Đỉnh 3.400 → 3.520. Đáy 3.100 → 3.050. Giá đang 3.300', g: 'un', why: 'Đỉnh cao hơn nhưng đáy thấp hơn. Hai bên trái nhau thì không rõ, dù đỉnh mới trông rất khỏe.' },
          { t: 'Đỉnh 90 → 96. Đáy 80 → 85. Hôm qua bóng nến xuống 84 rồi đóng ở 86,5', g: 'up', why: 'Chỉ tính giá đóng cửa. Bóng nến xuống dưới 85 không phá cấu trúc.' },
          { t: 'Đỉnh 90 → 96. Đáy 80 → 85. Hôm qua nến đóng ở 84,5, hôm nay đóng ở 87', g: 'un', why: 'Đã có một nến đóng dưới 85. Giá quay lên lại không xóa được điều đó; phải chờ đỉnh đáy mới.' },
          { t: 'Đỉnh 2,10 → 1,95. Đáy 1,70 → 1,60. Ba ngày trước có nến đóng ở 1,98', g: 'un', why: 'Nến đóng trên đỉnh gần nhất 1,95 đã phá cấu trúc giảm. Nhãn chuyển sang không rõ, chưa phải tăng.' },
          { t: 'Đỉnh 400 → 440. Đáy 350 → 380, chưa bị phá. Hôm qua giá lên 452, mới có 1 nến bên phải', g: 'up', why: '452 chưa đủ 2 nến bên phải nên chưa phải đỉnh swing. Bốn điểm đã xác nhận vẫn cho nhãn tăng.' }
        ]
      },
      { kind: 'chart', id: 'swing', task: 'swing', title: 'Chọn đúng đỉnh và đáy swing', q: 'Bấm vào 2 đỉnh swing và 2 đáy swing gần nhất đã được xác nhận. Đếm đủ 2 nến mỗi bên; hai nến cuối cùng chưa bao giờ là swing.', n: 3, need: 2 },
      { kind: 'chart', id: 'trend', task: 'trend', title: 'Gắn nhãn trên nến thật', q: 'Tìm 2 đỉnh và 2 đáy swing gần nhất trước, rồi mới chọn nhãn. Đừng nhìn độ dốc chung của biểu đồ.', n: 5, need: 4 },
      { kind: 'chart', id: 'flip', task: 'flip', title: 'Chỉ ra mức làm nhãn sai', q: 'Biểu đồ đang có nhãn tăng hoặc giảm. Đặt mức giá mà nếu một nến D1 đóng qua thì nhãn hết hiệu lực.', n: 4, need: 3 }
    ]
  },

  'c2-b3': {
    goal: 'Vẽ được một vùng có căn cứ, đặt dừng lỗ ngoài vùng có đệm, và biết khi nào mua đuổi làm hỏng R:R.',
    parts: [
      {
        kind: 'num', id: 'edges', title: 'Tính hai cạnh của một vùng kháng cự',
        make: r => {
          const u = r.pick([1, 25]), top = (u === 1 ? 3000 : 80000) + r.int(4, 40) * 5 * u, A = r.int(60, 100, 10) * u, a4 = r.int(20, 30, 10) * u;
          const hs = [top, top - r.int(5, 15) * u, top - r.int(18, 35) * u], cs = hs.map(h => h - r.int(12, 80) * u), minC = Math.min(...cs), inner = Math.max(minC, top - A), cap = top - minC > A, ix = r.shuffle([0, 1, 2]);
          const stop = inner - 0.3 * a4;
          return {
            q: 'Ba đỉnh swing trên D1, cách nhau từ 5 nến trở lên. Vẽ vùng theo quy tắc của bài. Sau đó vùng bị phá lên và trở thành hỗ trợ; bạn tính trước chỗ đặt dừng lỗ cho một lệnh mua khi giá quay lại.',
            given: [...ix.map((i, n) => [`Đỉnh ${n + 1}: cao ${price(hs[i])}`, `đóng ${price(cs[i])}`]), ['ATR(14) D1', f(A)], ['ATR(14) H4', f(a4)]],
            asks: [
              { id: 'top', label: 'Cạnh trên', unit: 'USDT', ans: top, tol: 0, abs: 0.4 * u, traps: [[hs[1], 'Đây chưa phải bóng nến xa nhất. Cạnh ngoài lấy giá cao nhất trong cả ba đỉnh.'], [Math.max(...cs), 'Bạn lấy giá đóng. Cạnh ngoài của kháng cự theo bóng nến.']] },
              { id: 'bot', label: 'Cạnh dưới', unit: 'USDT', ans: inner, tol: 0, abs: 0.4 * u, traps: [...(cap ? [[minC, 'Vùng này dày hơn 1 ATR(14) D1. Giữ cạnh trên, kéo cạnh dưới lên cho đủ 1 ATR.']] : [[top - A, 'Chỉ kéo về 1 ATR khi vùng dày hơn mức đó. Vùng này mỏng hơn nên dùng giá đóng thấp nhất.']]), [hs[2], 'Bạn chỉ dùng bóng nến. Cạnh trong lấy theo giá đóng thấp nhất của các lần chạm.']] },
              { id: 'stop', label: 'Dừng lỗ, đệm 0,3 × ATR(14) H4', unit: 'USDT', ans: stop, tol: 0, abs: 0.6 * u, traps: [[inner, 'Bạn đặt đúng mép vùng. Một bóng nến ngắn là đủ quét.'], [inner - 0.3 * A, 'Bạn lấy ATR của D1. Đệm dừng lỗ dùng ATR(14) H4.'], [top - 0.3 * a4, 'Bạn đo từ cạnh trên. Vùng còn hiệu lực cho tới khi giá qua cạnh dưới.']] }
            ],
            hints: ['Cạnh trên theo bóng nến xa nhất. Cạnh dưới theo giá đóng thấp nhất.', 'So độ dày với ATR(14) D1 trước khi chốt cạnh dưới.'],
            steps: [`Cạnh trên: giá cao nhất trong ba đỉnh = ${price(top)}`, `Giá đóng thấp nhất: ${price(minC)}. Độ dày ${f(top - minC)}, so với ATR D1 ${f(A)}`, cap ? `Dày quá 1 ATR, nên cạnh dưới = ${price(top)} − ${f(A)} = ${price(inner)}` : `Không quá 1 ATR, nên cạnh dưới = ${price(inner)}`, `Dừng lỗ: ${price(inner)} − 0,3 × ${f(a4)} = ${f(stop, 1)}`]
          };
        }
      },
      { kind: 'chart', id: 'zone', task: 'zone', title: 'Vẽ vùng trên nến thật', q: 'Kéo hai cạnh để ôm ít nhất 2 swing cùng loại, cách nhau từ 5 nến. Bài này chấp nhận vùng dày tới 1,5 ATR; hãy nhắm mức 1 ATR của khóa.', n: 4, need: 3 },
      {
        kind: 'num', id: 'chase', title: 'Mua đuổi hay chờ giá quay lại',
        make: r => {
          const u = r.pick([1, 25]), lo = (u === 1 ? 2900 : 79000) + r.int(1, 30) * 5 * u, hi = lo + r.int(24, 36, 2) * u, a4 = r.pick([20, 30]) * u, stop = lo - 0.3 * a4;
          const A = hi + r.int(18, 30) * u, B = hi + r.int(1, 4) * u, T = Math.round((B + (B - stop) * r.pick([2.1, 2.3, 2.6])) / u) * u, ra = (T - A) / (A - stop), rb = (T - B) / (B - stop), R = r.pick([10, 20, 50]);
          return {
            q: `Vùng ${price(lo)}–${price(hi)} vừa bị phá lên hợp lệ. Dừng lỗ dưới cạnh dưới, đệm 0,3 × ATR(14) H4. Kháng cự kế tiếp ở ${price(T)}. Bạn chấp nhận mất ${R} USDT (1R). Chưa tính phí.`,
            given: [['ATR(14) H4', f(a4)], ['Cách A: mua ngay lúc phá', price(A)], ['Cách B: chờ giá quay lại', price(B)]],
            asks: [
              { id: 'ra', label: 'Cách A còn mấy R tới kháng cự', unit: 'R', ans: ra, tol: 0.02, traps: [[(T - A) / (A - lo), 'Bạn đặt dừng lỗ đúng mép vùng, quên đệm 0,3 ATR.'], [(T - A) / (B - stop), 'Bạn dùng khoảng dừng lỗ của cách B. Mua cao hơn thì dừng lỗ xa hơn.']] },
              { id: 'rb', label: 'Cách B còn mấy R', unit: 'R', ans: rb, tol: 0.02, traps: [[(T - B) / (B - lo), 'Bạn đặt dừng lỗ đúng mép vùng, quên đệm 0,3 ATR.'], [(T - hi) / (hi - stop), 'Bạn đo từ cạnh vùng. R:R tính từ giá vào.']] },
              { id: 'q', label: 'Khối lượng cách B', unit: 'coin', ans: R / (B - stop), tol: 0.01, traps: [[1000 / B, 'Bạn dồn cả vốn vào lệnh. Khối lượng = số tiền rủi ro ÷ khoảng dừng lỗ.'], [R / (B - lo), 'Khoảng dừng lỗ phải tính tới giá dừng lỗ đã trừ đệm, không phải tới mép vùng.'], [R / (A - stop), 'Đây là khối lượng của cách A.']] }
            ],
            hints: ['Tính giá dừng lỗ trước. Hai cách dùng chung một mức dừng lỗ.', 'Số R = (kháng cự − giá vào) ÷ (giá vào − dừng lỗ).'],
            steps: [`Dừng lỗ: ${price(lo)} − 0,3 × ${f(a4)} = ${f(stop, 1)}`, `A: (${price(T)} − ${price(A)}) ÷ (${price(A)} − ${f(stop, 1)}) = ${f(T - A)} ÷ ${f(A - stop, 1)} = ${f(ra)}R. Dưới 2R, không vào.`, `B: ${f(T - B)} ÷ ${f(B - stop, 1)} = ${f(rb)}R. Đạt mức tối thiểu 2R.`, `Khối lượng B: ${R} ÷ ${f(B - stop, 1)} = ${f(R / (B - stop), 5)}`]
          };
        }
      }
    ]
  },

  'c2-b4': {
    goal: 'Tính đúng volume tương đối và biết bước tiếp theo khi giá đã đóng ngoài vùng nhưng chưa đủ xác nhận.',
    parts: [
      {
        kind: 'num', id: 'rel', title: 'Nến phá vỡ này có đủ volume không',
        make: r => {
          const m = r.int(12, 40) * 100, k = r.pick([1.2, 1.3, 1.42, 1.53, 1.56, 1.9, 2.4]), v = Math.round(m * k), m2 = Math.round(m + (v - m) / 20);
          return {
            q: 'Một nến H4 vừa đóng trên vùng kháng cự. Bạn đọc được các số sau trên biểu đồ.',
            given: [['Volume nến phá vỡ', f(v)], ['Đường MA 20 của volume tại nến phá vỡ', f(m2)], ['Đường MA 20 của volume tại nến liền trước', f(m)]],
            asks: [
              { id: 'rel', label: 'Volume tương đối', unit: 'lần', ans: v / m, tol: 0.006, traps: [[v / m2, 'Bạn đọc MA 20 tại chính nến phá vỡ. Số đó đã gồm volume của nó nên tỷ lệ bị kéo xuống.'], [m / v, 'Bạn chia ngược. Lấy volume nến phá vỡ chia cho trung bình.']] },
              { id: 'need', label: 'Volume tối thiểu để đạt 1,5 lần', unit: '', ans: 1.5 * m, tol: 0.003, traps: [[1.5 * m2, 'Bạn nhân với đường MA 20 tại nến phá vỡ. Dùng số của nến liền trước.'], [0.5 * m, 'Đây là phần vượt thêm. Ngưỡng là 1,5 lần toàn bộ trung bình.']] }
            ],
            hints: ['Trong hai đường MA, đường nào chưa bị chính nến phá vỡ làm lệch?', 'Volume tương đối = volume nến phá vỡ ÷ trung bình 20 nến liền trước.'],
            steps: [`Dùng MA 20 tại nến liền trước: ${f(m)}`, `Volume tương đối: ${f(v)} ÷ ${f(m)} = ${f(v / m, 3)} lần`, `Ngưỡng: 1,5 × ${f(m)} = ${f(1.5 * m)}`, v >= 1.5 * m ? 'Đạt: phá vỡ được volume xác nhận. Vẫn phải theo dõi 3 nến sau.' : 'Chưa đạt: chờ nến H4 kế tiếp cũng đóng ngoài vùng.']
          };
        }
      },
      {
        kind: 'case', id: 'after', title: 'Giá đã đóng ngoài vùng, rồi sao nữa', intro: 'ETH, vùng kháng cự 3.050–3.100. Nhãn D1 tăng, giá trên EMA 50 trong ba bước đầu. Giá giả định.',
        steps: [
          { s: 'Nến H4 đóng ở 3.118, volume 1,2 lần trung bình 20 nến liền trước.', opts: [
            { t: 'Chờ nến H4 kế tiếp đóng', good: true, why: 'Thiếu volume thì cần nến thứ hai cũng đóng ngoài vùng.' },
            { t: 'Mua ngay ở 3.118', why: 'Mới đạt điều kiện giá đóng. Trong mẫu đo của bài, 61% phá vỡ thiếu volume đóng lại vào vùng trong 3 nến.' },
            { t: 'Ghi là phá vỡ giả', why: 'Phá vỡ giả là khi có nến đóng lại vào vùng. Điều đó chưa xảy ra.' }] },
          { s: 'Nến kế tiếp lên 3.175 rồi đóng ở 3.162.', opts: [
            { t: 'Mua ngay, phá vỡ đã hợp lệ', why: 'Phá vỡ hợp lệ rồi, nhưng giá cách vùng hơn 60 USDT. Dừng lỗ dưới 3.050 làm R:R xấu đi.' },
            { t: 'Coi là hợp lệ, chờ giá quay lại vùng', good: true, why: 'Hai nến H4 liên tiếp đóng ngoài vùng là đủ xác nhận. Vào ở nhịp quay lại cho dừng lỗ ngắn hơn.' },
            { t: 'Bỏ hẳn, vì cả hai nến đều thiếu volume', why: 'Quy tắc cho phép nến thứ hai thay cho volume. Bạn vẫn được theo dõi kịch bản này.' }] },
          { s: 'Hai nến sau đó, một nến H4 đóng ở 3.082.', opts: [
            { t: 'Mua, vì giá đã về đúng vùng', why: 'Nến đóng 3.082 nằm trong vùng, tức dưới cạnh trên. Người mua đã không giữ được chỗ vừa phá.' },
            { t: 'Chờ nến D1 đóng rồi mới kết luận', why: 'Quy tắc phá vỡ tính trên H4. Đã đủ dữ kiện để kết luận.' },
            { t: 'Ghi phá vỡ giả, bỏ kịch bản này', good: true, why: 'Đóng lại vào vùng trong 3 nến H4 là phá vỡ giả. Muốn mua phải chờ một setup mới từ đầu.' }] },
          { s: 'Tuần sau, BTC phá vùng kháng cự với volume 2,3 lần. Nhãn D1 của BTC đang là không rõ.', opts: [
            { t: 'Đứng ngoài, vì D1 không cho phép', good: true, why: 'Volume chỉ xác nhận cú phá vỡ. Hướng giao dịch do D1 quyết định.' },
            { t: 'Vào nửa khối lượng cho an toàn', why: 'Giảm khối lượng không biến một lệnh sai điều kiện thành đúng.' },
            { t: 'Vào, vì volume lớn bù cho nhãn D1', why: 'Các điều kiện không bù trừ cho nhau. Thiếu một cái là không vào.' }] }
        ], need: 4
      }
    ]
  },

  'c2-b5': {
    goal: 'Tự cập nhật được EMA và trả lời trong một phút: hôm nay được tìm lệnh mua, lệnh bán hay đứng ngoài.',
    parts: [
      {
        kind: 'num', id: 'ema', title: 'Cập nhật EMA khi có nến mới',
        make: r => {
          const N = r.pick([9, 19, 20, 50]), p = r.pick([3000, 80000]), u = p / 1000, e = p + r.int(-20, 20) * u, d = (r.bool() ? 1 : -1) * r.int(20, 60) * u, c = e + d, k = 2 / (N + 1), a = e + d * k;
          return {
            q: `EMA ${N} trên D1 hôm qua là ${price(e)}. Nến D1 hôm nay đóng ở ${price(c)}. Ghi EMA với một số lẻ.`,
            asks: [
              { id: 'k', label: `Hệ số k của EMA ${N}`, unit: '', ans: k, tol: 0.006, traps: [[2 / N, 'Bạn quên cộng 1 ở mẫu số: k = 2 ÷ (N + 1).'], [1 / N, 'Đây là trọng số của SMA, mọi nến bằng nhau.']] },
              { id: 'ema', label: 'EMA hôm nay', unit: 'USDT', ans: a, tol: 0, abs: Math.abs(d) * 0.004, traps: [[(e + c) / 2, 'Bạn lấy trung bình hai số. Giá mới chỉ được tính theo trọng số k.'], [e - d * k, 'Đúng độ lớn nhưng sai chiều. EMA đi về phía giá đóng mới.'], [c, 'Đây là giá đóng. EMA chỉ dịch một phần quãng đường tới đó.'], [e + d / N, 'Bạn dùng 1 ÷ N. Hệ số của EMA là 2 ÷ (N + 1).']] }
            ],
            hints: ['k = 2 ÷ (N + 1).', 'EMA mới = EMA cũ + k × (giá đóng − EMA cũ).'],
            steps: [`k = 2 ÷ (${N} + 1) = ${f(k, 4)}`, `Chênh lệch: ${price(c)} − ${price(e)} = ${f(d)}`, `EMA mới: ${price(e)} ${d > 0 ? '+' : '−'} ${f(Math.abs(d))} × ${f(k, 4)} = ${f(a, 1)}`, `Giá đi ${f(Math.abs(d))}, EMA chỉ đi ${f(Math.abs(d * k), 1)}. Đó là độ trễ.`]
          };
        }
      },
      {
        kind: 'sort', id: 'filter', title: 'Hôm nay được tìm lệnh hướng nào', q: 'Áp đúng quy tắc hai điều kiện: nhãn cấu trúc D1 và giá đóng D1 so với EMA 50.',
        groups: [['long', 'Tìm lệnh mua'], ['short', 'Tìm lệnh bán'], ['out', 'Đứng ngoài']],
        items: [
          { t: 'Nhãn tăng. Đóng 3.260, EMA 50 là 3.105', g: 'long', why: 'Hai điều kiện cùng hướng.' },
          { t: 'Nhãn tăng. Đóng 2.940, EMA 50 là 3.010', g: 'out', why: 'Nhãn tăng nhưng giá đóng dưới EMA 50. Trái nhau thì đứng ngoài.' },
          { t: 'Nhãn không rõ. Đóng 88.000, EMA 50 là 81.000, giá vừa tăng 6 ngày liền', g: 'out', why: 'Giá xa trên EMA 50 không thay được nhãn. Nhãn không rõ là đứng ngoài.' },
          { t: 'Nhãn giảm. Đóng 142, EMA 50 là 155', g: 'short', why: 'Hai điều kiện cùng hướng giảm. Chỉ áp dụng cho Futures, tập trên demo trước.' },
          { t: 'Nhãn tăng. Đóng 610, EMA 50 là 598 và thấp hơn 5 nến trước 0,6%', g: 'long', why: 'Độ dốc chỉ là thông tin thêm, không cấm lệnh.' },
          { t: 'Nhãn giảm. Đóng 0,52, EMA 50 là 0,49. RSI 74', g: 'out', why: 'Nhãn giảm nhưng giá trên EMA 50. RSI không nằm trong bộ lọc.' },
          { t: 'Nhãn tăng. Bóng nến xuống 78.900 rồi đóng 80.200, EMA 50 là 79.600', g: 'long', why: 'Bộ lọc dùng giá đóng. Bóng nến chọc xuống dưới EMA 50 không tính.' },
          { t: 'Nhãn không rõ. MA 50 vừa cắt lên MA 200', g: 'out', why: 'Golden cross nói về đoạn đã qua. Nó không thay được nhãn cấu trúc.' }
        ]
      }
    ]
  },

  'c2-b6': {
    goal: 'Tính và cập nhật được RSI, rồi xử lý "quá mua" và phân kỳ mà không vào lệnh vì chúng.',
    parts: [
      {
        kind: 'num', id: 'rsi', title: 'RSI trước và sau một nến lớn',
        make: r => {
          const L = r.int(2, 5) * 100, G = L * r.pick([1.5, 2, 2.5, 3]), up = r.bool(), ch = r.int(6, 14) * 100, rsi = (g, l) => 100 - 100 / (1 + g / l);
          const G2 = (G * 13 + (up ? ch : 0)) / 14, L2 = (L * 13 + (up ? 0 : ch)) / 14, a = rsi(G, L), b = rsi(G2, L2);
          return {
            q: `RSI 14 trên D1. Lãi trung bình đang là ${f(G)}, lỗ trung bình ${f(L)}. Nến tiếp theo ${up ? 'tăng' : 'giảm'} ${f(ch)}. Làm mượt kiểu Wilder.`,
            asks: [
              { id: 'now', label: 'RSI hiện tại', unit: '', ans: a, tol: 0.006, traps: [[100 - 100 / (G / L), 'Bạn quên cộng 1: RSI = 100 − 100 ÷ (1 + RS).'], [G / L, 'Đây mới là RS, chưa đổi sang thang 0–100.'], [100 - a, 'Bạn đảo lãi và lỗ. RS = lãi trung bình ÷ lỗ trung bình.']] },
              { id: 'next', label: 'RSI sau nến mới', unit: '', ans: b, tol: 0.006, traps: [[up ? rsi(G2, L) : rsi(G, L2), `Bạn chỉ cập nhật một bên. Bên ${up ? 'lỗ' : 'lãi'} cũng phải nhân 13 chia 14, với giá trị mới bằng 0.`], [up ? rsi((G + ch) / 2, L / 2) : rsi(G / 2, (L + ch) / 2), 'Bạn lấy trung bình đơn giản hai số. Wilder giữ 13 phần cũ, thêm 1 phần mới.'], [up ? rsi(G * 13 / 14, (L * 13 + ch) / 14) : rsi((G * 13 + ch) / 14, L * 13 / 14), `Nến này ${up ? 'tăng' : 'giảm'}, bạn cộng nhầm vào bên ${up ? 'lỗ' : 'lãi'}.`]] }
            ],
            hints: ['RS = lãi trung bình ÷ lỗ trung bình. RSI = 100 − 100 ÷ (1 + RS).', 'Trung bình mới = (trung bình cũ × 13 + giá trị nến mới) ÷ 14. Làm cho cả hai bên.'],
            steps: [`RS = ${f(G)} ÷ ${f(L)} = ${f(G / L)}; RSI = 100 − 100 ÷ ${f(1 + G / L)} = ${f(a, 1)}`, `Lãi TB mới: (${f(G)} × 13 + ${up ? f(ch) : 0}) ÷ 14 = ${f(G2, 1)}`, `Lỗ TB mới: (${f(L)} × 13 + ${up ? 0 : f(ch)}) ÷ 14 = ${f(L2, 1)}`, `RSI mới = 100 − 100 ÷ (1 + ${f(G2 / L2, 3)}) = ${f(b, 1)}`]
          };
        }
      },
      {
        kind: 'case', id: 'hot', title: 'RSI cao và phân kỳ trong một xu hướng tăng', intro: 'Bạn giữ một lệnh mua BTC Spot. Nhãn D1 tăng, giá trên EMA 50, đáy swing D1 gần nhất 81.200. Giá giả định.',
        steps: [
          { s: 'RSI D1 lên 77. Một người trong nhóm chat nói "quá mua cực độ, bán hết đi".', opts: [
            { t: 'Bán hết, vì RSI trên 70 thì giá sắp giảm', why: 'Trong bảng của bài, sau khi RSI D1 của BTC vượt 70, giá 10 nến sau cao hơn trong 69% số lần.' },
            { t: 'Giữ theo kế hoạch cũ, không làm gì thêm', good: true, why: 'RSI cao chỉ nói giá vừa tăng nhanh. Nhãn và dừng lỗ mới quyết định việc thoát.' },
            { t: 'Mua thêm, vì RSI cao nghĩa là xu hướng khỏe', why: 'RSI không phải tín hiệu vào lệnh theo cả hai chiều. Giá đang xa vùng hỗ trợ.' }] },
          { s: 'Giá lập đỉnh swing mới 88.500, cao hơn đỉnh trước 86.000. RSI tại hai nến đó là 77 rồi 69.', opts: [
            { t: 'Mở lệnh bán khống, vì phân kỳ báo đỉnh', why: 'Phân kỳ là cảnh báo. Cấu trúc chưa phá, nhãn vẫn tăng.' },
            { t: 'Bỏ qua, vì RSI 69 chưa tới vùng quá mua', why: 'Phân kỳ so hai đỉnh với nhau, không cần RSI trên 70.' },
            { t: 'Ghi phân kỳ giảm, không mở thêm lệnh mua', good: true, why: 'Giá cao hơn, RSI thấp hơn tại đúng hai nến tạo đỉnh. Ghi cảnh báo, giữ mức 81.200.' }] },
          { s: 'Vài ngày sau, một nến D1 đóng ở 80.700.', opts: [
            { t: 'Thoát phần còn lại, nhãn sang không rõ', good: true, why: 'Nến đóng dưới 81.200 là phá cấu trúc. Lý do giữ lệnh đã hết.' },
            { t: 'Thoát rồi bán khống ngay cùng khối lượng', why: 'Phá cấu trúc chưa phải nhãn giảm. Không rõ nghĩa là đứng ngoài.' },
            { t: 'Giữ, vì RSI đã về 45, là vùng hỗ trợ của RSI', why: 'Vùng 40–50 chỉ là quan sát trong lúc xu hướng còn. Giá đóng quyết định, không phải RSI.' }] }
        ], need: 3
      }
    ]
  },

  'c2-b7': {
    goal: 'Tính Fibonacci không nhầm chiều, phân biệt điều kiện bắt buộc với yếu tố cộng thêm, và ghép thành một kế hoạch có dừng lỗ, R:R.',
    parts: [
      {
        kind: 'num', id: 'fib', title: 'Giá đã lùi tới đâu của con sóng',
        make: r => {
          const p = r.pick([2400, 60000]), u = p / 600, lo = p + r.int(0, 20) * u, len = r.int(60, 180, 10) * u, hi = lo + len, x = r.pick([0.45, 0.52, 0.58, 0.7]), cur = Math.round(hi - len * x);
          const m = t => hi - len * t;
          return {
            q: `Sóng tăng trên D1 đi từ đáy swing ${price(lo)} lên đỉnh swing ${price(hi)}. Giá hiện tại ${price(cur)}.`,
            asks: [
              { id: 'a', label: 'Mức 38,2%', unit: 'USDT', ans: m(0.382), tol: 0, abs: len * 0.003, traps: [[lo + len * 0.382, 'Bạn cộng từ đáy lên. Mức thoái lui đo từ đỉnh xuống.'], [hi * 0.382, 'Bạn nhân tỷ lệ với giá đỉnh. Phải nhân với độ dài con sóng.'], [hi * (1 - 0.382), 'Bạn lấy 38,2% của giá đỉnh. Phải lấy 38,2% của độ dài con sóng.']] },
              { id: 'b', label: 'Mức 61,8%', unit: 'USDT', ans: m(0.618), tol: 0, abs: len * 0.003, traps: [[lo + len * 0.618, 'Bạn cộng từ đáy lên. Mức thoái lui đo từ đỉnh xuống.'], [hi * 0.618, 'Bạn nhân tỷ lệ với giá đỉnh. Phải nhân với độ dài con sóng.']] },
              { id: 'c', label: 'Giá đã lùi bao nhiêu % con sóng', unit: '%', ans: (hi - cur) / len * 100, tol: 0.01, traps: [[(hi - cur) / hi * 100, 'Đây là mức giảm so với giá đỉnh. Hãy chia cho độ dài con sóng.'], [(cur - lo) / len * 100, 'Đây là phần con sóng chưa bị lấy lại.']] }
            ],
            hints: ['Tính độ dài con sóng trước: đỉnh − đáy.', 'Mức thoái lui = đỉnh − độ dài × tỷ lệ.'],
            steps: [`Độ dài: ${price(hi)} − ${price(lo)} = ${f(len)}`, `38,2%: ${price(hi)} − ${f(len)} × 0,382 = ${f(m(0.382), 1)}`, `61,8%: ${price(hi)} − ${f(len)} × 0,618 = ${f(m(0.618), 1)}`, `Đã lùi: (${price(hi)} − ${price(cur)}) ÷ ${f(len)} = ${f((hi - cur) / len * 100, 1)}%. ${x > 0.618 ? 'Giá đã xuống dưới vùng 38,2–61,8%.' : 'Giá đang trong vùng 38,2–61,8%, nhưng vẫn cần một vùng hỗ trợ hợp lệ.'}`]
          };
        }
      },
      {
        kind: 'sort', id: 'need', title: 'Bắt buộc, cộng thêm hay không dùng', q: 'Bạn đang xét một lệnh mua theo bộ D1, H4. Xếp vai trò của từng dữ kiện.',
        groups: [['must', 'Bắt buộc'], ['plus', 'Chỉ cộng thêm'], ['no', 'Không dùng làm lý do']],
        items: [
          { t: 'Nhãn D1 tăng và giá đóng D1 trên EMA 50', g: 'must', why: 'D1 quyết định hướng được phép giao dịch.' },
          { t: 'Giá đang ở một vùng H4 có từ 2 đáy swing', g: 'must', why: 'Không có vùng hợp lệ thì không có chỗ đặt lệnh.' },
          { t: 'Nến H4 đã đóng trên đỉnh nến liền trước', g: 'must', why: 'Đây là nến kích hoạt: giá phải quay lên thật.' },
          { t: 'Từ giá vào tới đỉnh gần nhất còn ít nhất 2R', g: 'must', why: 'Thiếu chỗ cho giá chạy thì lệnh đúng cũng không bù nổi lệnh sai.' },
          { t: 'Vùng trùng với mức Fibonacci 50%', g: 'plus', why: 'Trùng thì tốt, không trùng vẫn vào được nếu đủ điều kiện bắt buộc.' },
          { t: 'EMA 50 trên H4 chạy ngang qua vùng', g: 'plus', why: 'EMA trên H4 chỉ là yếu tố cộng thêm khi tìm vùng.' },
          { t: 'Trên M5 vừa có mô hình hai đáy', g: 'no', why: 'M5 không nằm trong bộ khung của bạn. Nhìn đủ khung thì khung nào cũng có lý do để vào.' },
          { t: 'Lệnh đang lỗ trên H4 nhưng W1 vẫn tăng', g: 'no', why: 'Mở khung lớn hơn để giữ lệnh lỗ là đổi quy tắc giữa chừng.' }
        ]
      },
      {
        kind: 'num', id: 'plan', title: 'Từ nhịp lùi tới dừng lỗ và R:R',
        make: r => {
          const u = r.pick([1, 25]), A = r.pick([40, 50, 60]) * u, low = (u === 1 ? 2800 : 78000) + r.int(1, 30) * 5 * u, E = low + r.int(5, 15) / 10 * A, dep = r.int(24, 70) / 10, hi = low + dep * A, stop = low - 0.3 * A, rr = (hi - E) / (E - stop);
          return {
            q: 'Nhãn D1 tăng, giá trên EMA 50. Giá lùi về vùng hỗ trợ H4 hợp lệ và một nến H4 vừa đóng trên đỉnh nến trước. Bạn vào ở giá đóng của nến đó.',
            given: [['Đỉnh trước nhịp lùi', price(hi)], ['Đáy nhịp lùi', price(low)], ['Giá vào', price(E)], ['ATR(14) H4', f(A)]],
            asks: [
              { id: 'dep', label: 'Nhịp lùi sâu mấy ATR', unit: 'ATR', ans: dep, tol: 0.015, traps: [[(hi - E) / A, 'Bạn đo tới giá vào. Độ sâu nhịp lùi đo tới đáy của nó.']] },
              { id: 'stop', label: 'Dừng lỗ, đệm 0,3 ATR', unit: 'USDT', ans: stop, tol: 0, abs: 0.02 * A, traps: [[low, 'Bạn đặt đúng đáy. Cần thêm đệm 0,3 ATR phía dưới.'], [E - 0.3 * A, 'Bạn trừ đệm từ giá vào. Đệm tính từ đáy nhịp lùi.'], [low + 0.3 * A, 'Bạn cộng thay vì trừ. Dừng lỗ của lệnh mua nằm dưới đáy.']] },
              { id: 'rr', label: 'Từ giá vào tới đỉnh gần nhất là mấy R', unit: 'R', ans: rr, tol: 0.015, traps: [[(hi - E) / (E - low), 'Bạn quên phần đệm khi tính khoảng dừng lỗ.'], [(hi - stop) / (E - stop), 'Bạn đo từ dừng lỗ lên đỉnh. Phần lãi tính từ giá vào.']] }
            ],
            hints: ['Độ sâu = (đỉnh − đáy) ÷ ATR.', 'Khoảng dừng lỗ = giá vào − (đáy − 0,3 × ATR).'],
            steps: [`Độ sâu: (${price(hi)} − ${price(low)}) ÷ ${f(A)} = ${f(dep)} ATR, từ 2 trở lên là đạt`, `Dừng lỗ: ${price(low)} − 0,3 × ${f(A)} = ${f(stop, 1)}`, `Khoảng dừng lỗ: ${price(E)} − ${f(stop, 1)} = ${f(E - stop, 1)}`, `R:R: (${price(hi)} − ${price(E)}) ÷ ${f(E - stop, 1)} = ${f(rr)}R. ${rr >= 2 ? 'Từ 2R trở lên: được vào.' : 'Dưới 2R: bỏ lệnh, dù mọi điều kiện khác đều đạt.'}`]
          };
        }
      }
    ]
  }
};
