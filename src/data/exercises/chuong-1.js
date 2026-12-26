// Bài tập module 1: Nền móng. Định dạng: SCHEMA.md
import { f, price } from '../../lib/num.js';

export default {
  'c1-b1': {
    goal: 'Tính được phí và chuỗi thua lấy đi bao nhiêu vốn, và phân biệt giao dịch với đánh bạc bằng hành vi.',
    parts: [
      {
        kind: 'num', id: 'fee', title: 'Phí lấy đi bao nhiêu khi giao dịch nhiều',
        make: r => {
          const cap = r.pick([1000, 2000, 5000]), size = cap * r.pick([0.5, 1]), n = r.int(3, 12), fee = 0.1, days = 30;
          const total = size * fee / 100 * 2 * n;
          return {
            q: `Bạn có ${f(cap)} USDT. Trong ${days} ngày bạn mua rồi bán ${n} vòng, mỗi lệnh ${f(size)} USDT, phí spot 0,1% mỗi chiều. Giả sử giá bán luôn bằng giá mua.`,
            asks: [
              { id: 'total', label: 'Tổng phí', unit: 'USDT', ans: total, traps: [[total / 2, 'Bạn mới tính một chiều. Mỗi vòng trả phí hai lần: lúc mua và lúc bán.'], [size * fee / 100 * 2, 'Đây là phí của một vòng, chưa nhân với số vòng.'], [size * fee * 2 * n, 'Bạn quên đổi 0,1% thành 0,001.']] },
              { id: 'pct', label: 'Phí ăn mất bao nhiêu % vốn', unit: '%', ans: total / cap * 100, traps: [...(size !== cap ? [[total / size * 100, 'Bạn chia cho giá trị một lệnh. Câu hỏi là so với toàn bộ vốn.']] : []), [total / cap * 50, 'Bạn mới tính phí một chiều.']] }
            ],
            hints: ['Một vòng mua rồi bán trả phí mấy lần?', 'Phí một lần = giá trị lệnh × 0,1%. Nhân với số lần trả phí trong cả tháng rồi chia cho vốn.'],
            steps: [`Phí một chiều: ${f(size)} × 0,1% = ${f(size / 1000)} USDT`, `Một vòng gồm mua và bán: ${f(size / 500)} USDT`, `${n} vòng: ${f(total)} USDT`, `So với vốn: ${f(total)} ÷ ${f(cap)} = ${f(total / cap * 100)}%. Giá không đổi mà bạn vẫn mất ngần này.`]
          };
        }
      },
      {
        kind: 'num', id: 'streak', title: 'Mười lệnh thua liên tiếp còn lại bao nhiêu',
        make: r => {
          const cap = r.pick([500, 1000, 2000, 5000]), k = r.int(4, 10), a = r.pick([1, 2]), b = r.pick([10, 15, 20]);
          const left = p => cap * (1 - p / 100) ** k;
          return {
            q: `Hai người cùng có ${f(cap)} USDT và cùng gặp ${k} lệnh thua liên tiếp. Người thứ nhất rủi ro ${a}% vốn hiện có mỗi lệnh, người thứ hai ${b}%.`,
            asks: [
              { id: 'a', label: 'Người thứ nhất còn', unit: 'USDT', ans: left(a), tol: 0.003, traps: [[cap * (1 - a * k / 100), `Bạn trừ thẳng ${a * k}%. Mỗi lệnh thua ${a}% của số vốn còn lại, không phải của vốn ban đầu.`], [cap - left(a), 'Đây là số tiền đã mất, câu hỏi là còn lại bao nhiêu.']] },
              { id: 'b', label: 'Người thứ hai còn', unit: 'USDT', ans: left(b), tol: 0.005, traps: [[cap * (1 - b * k / 100), 'Bạn trừ thẳng phần trăm. Vốn nhỏ dần nên số tiền mất mỗi lệnh cũng nhỏ dần: phải nhân nhiều lần.'], [cap - left(b), 'Đây là số tiền đã mất, câu hỏi là còn lại bao nhiêu.']] }
            ],
            hints: [`Sau một lệnh thua ${a}%, vốn còn ${100 - a}% của lúc trước.`, `Nhân vốn với ${f(1 - a / 100, 2)} liên tiếp ${k} lần.`],
            steps: [`Người thứ nhất: ${f(cap)} × ${f(1 - a / 100, 2)}^${k} = ${f(left(a))} USDT`, `Người thứ hai: ${f(cap)} × ${f(1 - b / 100, 2)}^${k} = ${f(left(b))} USDT`, `Cùng một chuỗi thua, người thứ hai mất ${f((1 - left(b) / cap) * 100, 0)}% vốn.`]
          };
        }
      },
      {
        kind: 'sort', id: 'who', title: 'Xếp mỗi hành vi vào đúng nhóm', q: 'Nhìn vào cách làm, không nhìn vào kết quả lãi hay lỗ.',
        groups: [['invest', 'Đầu tư'], ['trade', 'Giao dịch'], ['gamble', 'Đánh bạc']],
        items: [
          { t: 'Mỗi tháng mua 1 triệu đồng BTC trong 5 năm bằng tiền nhàn rỗi', g: 'invest', why: 'Thời hạn dài, số tiền cố định, không cần đoán giá tuần tới.' },
          { t: 'Mua ETH ở 3.000, bán nếu thủng 2.900, mất tối đa 1% vốn', g: 'trade', why: 'Biết trước điểm sai và số tiền mất.' },
          { t: 'Vừa thắng ba lệnh nên dồn gấp ba vào lệnh thứ tư', g: 'gamble', why: 'Khối lượng tăng theo cảm xúc, không theo rủi ro đã tính.' },
          { t: 'Short theo kế hoạch, bị quét dừng lỗ, ghi nhật ký rồi nghỉ', g: 'trade', why: 'Lệnh thua vẫn là giao dịch đúng nếu làm theo quy tắc.' },
          { t: 'Mua coin do nhóm chat hô, lãi 40% sau một đêm', g: 'gamble', why: 'Lãi không biến nó thành giao dịch: không biết vì sao vào và thoát ở đâu.' },
          { t: 'Lệnh lướt sóng bị lỗ nên quyết định "giữ dài hạn"', g: 'gamble', why: 'Đổi lý do sau khi sai là không có kế hoạch. Đầu tư phải được quyết định trước khi mua.' }
        ]
      }
    ]
  },

  'c1-b2': {
    goal: 'Đọc được vốn hóa, FDV và phần cung chưa ra thị trường, và tính đúng mức tăng cần để hòa vốn.',
    parts: [
      {
        kind: 'num', id: 'fdv', title: 'Token này còn bao nhiêu cung đang chờ bán',
        make: r => {
          const p = r.pick([0.4, 0.8, 1.5, 2.5, 6]), max = r.pick([500, 1000, 2000]), pc = r.pick([8, 12, 20, 25, 40]), circ = max * pc / 100;
          return {
            q: `Một token giá ${f(p)} USDT, đang lưu hành ${f(circ)} triệu, tổng cung tối đa ${f(max)} triệu.`,
            asks: [
              { id: 'cap', label: 'Vốn hóa', unit: 'triệu USDT', ans: p * circ, traps: [[p * max, 'Đây là FDV: bạn nhân với tổng cung tối đa. Vốn hóa chỉ tính phần đang lưu hành.'], [circ, 'Đây là số token, chưa nhân với giá.']] },
              { id: 'fdv', label: 'FDV', unit: 'triệu USDT', ans: p * max, traps: [[p * circ, 'Đây là vốn hóa. FDV tính như thể toàn bộ token đã ra thị trường.']] },
              { id: 'rest', label: 'Phần cung chưa lưu hành', unit: '%', ans: 100 - pc, traps: [[pc, 'Đây là phần đã lưu hành. Câu hỏi là phần còn lại.'], [(max - circ) / circ * 100, 'Bạn chia cho cung lưu hành. Hãy so với tổng cung tối đa.']] }
            ],
            hints: ['Vốn hóa và FDV dùng cùng một giá, chỉ khác số token.', 'Phần chưa lưu hành = (tổng cung tối đa − cung lưu hành) ÷ tổng cung tối đa.'],
            steps: [`Vốn hóa: ${f(p)} × ${f(circ)} triệu = ${f(p * circ)} triệu USDT`, `FDV: ${f(p)} × ${f(max)} triệu = ${f(p * max)} triệu USDT`, `Chưa lưu hành: (${f(max)} − ${f(circ)}) ÷ ${f(max)} = ${100 - pc}%`, `FDV gấp ${f(100 / pc, 1)} lần vốn hóa: để giữ nguyên giá, người mua mới phải hấp thụ ${100 - pc}% cung còn lại.`]
          };
        }
      },
      {
        kind: 'num', id: 'back', title: 'Giảm rồi thì cần tăng bao nhiêu để quay lại',
        make: r => {
          const hi = r.pick([8, 40, 120, 3200, 126000]), d = r.pick([20, 25, 40, 60, 75, 80]), lo = hi * (1 - d / 100);
          const need = (hi / lo - 1) * 100;
          return {
            q: `Một coin rơi từ ${price(hi)} xuống ${price(lo)} USDT.`,
            asks: [
              { id: 'down', label: 'Đã giảm', unit: '%', ans: d, traps: [[need, 'Bạn chia cho giá thấp. Mức giảm tính trên giá ban đầu.']] },
              { id: 'up', label: 'Cần tăng để về lại giá cũ', unit: '%', ans: need, traps: [[d, 'Tăng đúng bằng mức đã giảm thì chưa về được giá cũ, vì phần trăm tăng tính trên số nhỏ hơn.'], [hi / lo * 100, 'Bạn quên trừ 1: gấp đôi nghĩa là tăng 100%, không phải 200%.']] }
            ],
            hints: ['Phần trăm luôn tính trên giá ở điểm xuất phát của đoạn đó.', 'Cần tăng = giá cũ ÷ giá hiện tại − 1.'],
            steps: [`Giảm: (${price(hi)} − ${price(lo)}) ÷ ${price(hi)} = ${d}%`, `Cần tăng: ${price(hi)} ÷ ${price(lo)} − 1 = ${f(need, 1)}%`]
          };
        }
      }
    ]
  },

  'c1-b3': {
    goal: 'Tính được giá khớp trung bình và trượt giá từ một sổ lệnh, rồi quyết định lệnh có quá lớn không.',
    parts: [
      {
        kind: 'num', id: 'vwap', title: 'Lệnh market ăn qua ba mức giá',
        make: r => {
          const p = r.pick([20, 100, 600, 3000]), q = [r.int(1, 3), r.int(2, 5), r.int(3, 6)], up = [0, r.pick([0.1, 0.2, 0.3]), r.pick([0.6, 0.8, 1.2])];
          const P = up.map(u => p * (1 + u / 100)), take = q[0] + q[1] + r.int(1, q[2]), last = take - q[0] - q[1];
          const cost = q[0] * P[0] + q[1] * P[1] + last * P[2], avg = cost / take, slip = (avg / p - 1) * 100;
          const naive = (P[0] + P[1] + P[2]) / 3;
          return {
            q: `Bạn đặt lệnh mua market ${take} coin vào sổ lệnh bán dưới đây.`,
            given: P.map((x, i) => [`Mức bán ${i + 1}: ${f(x, 3)} USDT`, `${q[i]} coin`]),
            asks: [
              { id: 'avg', label: 'Giá khớp trung bình', unit: 'USDT', ans: avg, tol: 0.0002, traps: [[naive, 'Bạn cộng ba mức giá rồi chia ba. Mức nào khớp nhiều coin hơn phải nặng hơn.'], [p, 'Mức đầu tiên không đủ coin cho cả lệnh của bạn.'], [P[2], 'Đây là mức khớp cuối cùng, không phải trung bình.']] },
              { id: 'slip', label: 'Trượt giá so với mức bán tốt nhất', unit: '%', ans: slip, tol: 0.04, abs: 0.006, traps: [[up[2], 'Bạn so mức khớp cuối. Trượt giá tính từ giá trung bình.']] }
            ],
            hints: [`${take} coin được lấy từ những mức nào, mỗi mức bao nhiêu?`, 'Giá trung bình = tổng tiền trả ÷ tổng số coin.'],
            steps: [`Khớp ${q[0]} ở ${f(P[0], 3)}, ${q[1]} ở ${f(P[1], 3)}, ${last} ở ${f(P[2], 3)}`, `Tổng tiền: ${f(cost, 3)} USDT`, `Trung bình: ${f(cost, 3)} ÷ ${take} = ${f(avg, 3)} USDT`, `Trượt giá: ${f(avg, 3)} ÷ ${f(p, 3)} − 1 = ${f(slip, 3)}%`]
          };
        }
      },
      {
        kind: 'pick', id: 'ex', title: 'Sàn này có những điểm nào phải dè chừng', q: 'Chọn mọi dòng là lý do để không nạp tiền, hoặc chưa đủ để tin.',
        items: [
          { t: 'Có trang Proof of Reserves nhưng không công bố nợ phải trả', ok: true, why: 'Có tài sản mà không biết nợ thì chưa biết có đủ trả hay không. Đây cũng chỉ là ảnh chụp tại một thời điểm.' },
          { t: 'Cặp BTC/USDT có spread 0,01%', why: 'Spread hẹp là dấu hiệu tốt về thanh khoản.' },
          { t: 'Khối lượng 24 giờ rất lớn nhưng sổ lệnh quanh giá gần như trống', ok: true, why: 'Khối lượng thật phải đi cùng độ sâu. Lệch nhau lớn là dấu hiệu khối lượng giả.' },
          { t: 'Từng dừng rút tiền 6 ngày, giải thích là "nâng cấp hệ thống"', ok: true, why: 'Dừng rút kéo dài là dấu hiệu xấu nhất. FTX cũng bắt đầu như vậy.' },
          { t: 'Bắt buộc 2FA và cho đặt danh sách địa chỉ rút', why: 'Đây là tính năng bảo vệ bạn.' },
          { t: 'Trả lãi 20%/năm cho USDT "không rủi ro"', ok: true, why: 'Lãi cao phải đến từ rủi ro nào đó. Nói không rủi ro nghĩa là họ không nói cho bạn biết.' },
          { t: 'Phí maker 0,1%, taker 0,1%', why: 'Mức phí spot phổ biến, không phải dấu hiệu xấu.' }
        ]
      }
    ]
  },

  'c1-b4': {
    goal: 'Chọn đúng loại lệnh cho từng tình huống và biết phí kéo kỳ vọng xuống bao nhiêu.',
    parts: [
      {
        kind: 'case', id: 'type', title: 'Chọn loại lệnh', intro: 'Bốn tình huống trên Binance Spot. Chọn cách đặt lệnh hợp nhất.',
        steps: [
          { s: 'ETH đang 3.050. Bạn chỉ muốn mua nếu giá lùi về vùng hỗ trợ 2.980, không vội.', opts: [
            { t: 'Limit mua ở 2.980', good: true, why: 'Bạn chọn giá và chấp nhận có thể không khớp. Lệnh nằm chờ nên trả phí maker.' },
            { t: 'Market mua ngay', why: 'Bạn sẽ khớp ở khoảng 3.050, xa vùng đã định, và khoảng dừng lỗ dài ra.' },
            { t: 'Stop-market mua kích hoạt 2.980', why: 'Lệnh stop mua đặt trên giá hiện tại, dùng khi chờ phá vỡ lên, không phải chờ giá lùi.' }] },
          { s: 'Bạn giữ BTC mua ở 80.000, dừng lỗ dự kiến 77.000. Bạn chuẩn bị đi ngủ 8 tiếng và không canh được.', opts: [
            { t: 'OCO: chốt lời 84.000, dừng lỗ kích hoạt 77.000 với limit 76.990', why: 'Chân dừng lỗ của OCO là stop-limit. Limit sát như vậy, giá nhảy qua là lệnh nằm lại và bạn vẫn giữ BTC.', fatal: true },
            { t: 'Stop Market bán ở 77.000, ngưỡng trượt giá 1–2%', good: true, why: 'Ưu tiên thoát chắc hơn thoát đẹp. Coin đã khóa trong lệnh này nên chốt lời dùng cảnh báo giá.' },
            { t: 'Đặt cảnh báo giá 77.000 rồi dậy bán tay', why: 'Bạn đang ngủ. Cảnh báo không phải dừng lỗ.', fatal: true }] },
          { s: 'Kháng cự 85.000 vừa bị phá, bạn muốn mua khi giá kiểm tra lại 85.000 và tuyệt đối không trả phí taker.', opts: [
            { t: 'Limit post-only ở 85.000', good: true, why: 'Post-only bị hủy nếu nó khớp ngay, nên bạn chắc chắn là maker.' },
            { t: 'Limit thường ở 86.000 khi giá đang 85.600', why: 'Limit mua cao hơn giá thị trường sẽ khớp ngay và trả phí taker.' },
            { t: 'Market khi giá chạm 85.000', why: 'Market luôn là taker.' }] },
          { s: 'Altcoin mỏng, bạn dùng OCO để thoát. Dừng lỗ kích hoạt ở 1,000 USDT. Giá limit nên đặt ở đâu?', opts: [
            { t: '1,000, đúng bằng giá kích hoạt', why: 'Chỉ cần giá trượt một bước là lệnh không khớp.' },
            { t: '0,975, thấp hơn 2,5%', good: true, why: 'Altcoin mỏng cần khoảng 2–3% để tăng khả năng khớp. Bạn vẫn khớp ở giá tốt nhất đang có, không phải ở 0,975.' },
            { t: '1,010, cao hơn một chút để được giá', why: 'Limit bán cao hơn giá đang rơi sẽ không ai mua.' }] }
        ], need: 4
      },
      {
        kind: 'num', id: 'edge', title: 'Phí biến một cách đánh hòa vốn thành lỗ',
        make: r => {
          const size = r.pick([500, 1000, 2000]), move = r.pick([1, 1.5, 2, 3]), fee = r.pick([0.1, 0.075]), n = r.int(40, 120, 20);
          const cost = size * fee / 100 * 2, w = size * move / 100;
          const be = (w + cost) / (2 * w) * 100;
          return {
            q: `Bạn mua bán spot ${f(size)} USDT mỗi lệnh, thắng ăn ${f(move)}%, thua mất ${f(move)}%, phí ${f(fee, 3)}% mỗi chiều. Bạn thắng đúng một nửa trong ${n} lệnh.`,
            asks: [
              { id: 'total', label: 'Kết quả sau tất cả lệnh (lỗ ghi số âm)', unit: 'USDT', ans: -cost * n, traps: [[-cost * n / 2, 'Bạn mới tính phí một chiều, hoặc mới tính phí của nửa số lệnh.'], [0, 'Trước phí thì đúng là hòa. Nhưng lệnh thắng hay thua đều trả phí.']], abs: 0.05 },
              { id: 'be', label: 'Tỷ lệ thắng cần để hòa vốn', unit: '%', ans: be, tol: 0.006, traps: [[50, 'Đó là mức hòa vốn khi không có phí.']] }
            ],
            hints: ['Lãi và lỗ trước phí triệt tiêu nhau. Còn lại là gì?', 'Hòa vốn khi tỷ lệ thắng × (lãi − phí) = tỷ lệ thua × (lỗ + phí).'],
            steps: [`Phí mỗi vòng: ${f(size)} × ${f(fee, 3)}% × 2 = ${f(cost)} USDT`, `Thắng thua bằng nhau nên lãi lỗ triệt tiêu, còn lại phí: −${f(cost)} × ${n} = ${f(-cost * n)} USDT`, `Hòa vốn: (${f(w)} + ${f(cost)}) ÷ (2 × ${f(w)}) = ${f(be, 1)}%`]
          };
        }
      }
    ]
  },

  'c1-b5': {
    goal: 'Nhận ra kịch bản lừa đảo khi đang ở giữa nó, và làm đúng thứ tự khi đã lộ thông tin.',
    parts: [
      {
        kind: 'case', id: 'scam', title: 'Bạn đang ở trong tình huống này', intro: 'Mỗi bước là một tin nhắn hoặc màn hình bạn thật sự có thể gặp.',
        steps: [
          { s: 'Một người quen qua mạng ba tuần khoe lãi đều trên sàn "BNX Pro", gửi link và rủ bạn nạp thử 100 USDT.', opts: [
            { t: 'Nạp 100 USDT rồi rút ra để kiểm tra sàn có thật không', why: 'Sàn giả luôn cho rút lần đầu. Đó là phần của kịch bản để bạn nạp nhiều hơn.', fatal: true },
            { t: 'Hỏi thêm ảnh chụp lợi nhuận của người khác', why: 'Ảnh số dư làm giả được trong vài phút. Bạn đang thu thập bằng chứng do kẻ lừa cung cấp.' },
            { t: 'Không nạp, tự gõ tên sàn trên CoinGecko và danh sách cảnh báo', good: true, why: 'Kiểm chứng qua nguồn bạn tự tìm, không qua link được gửi. Người quen qua mạng rủ đầu tư là dấu hiệu lớn nhất.' }] },
          { s: 'Trang nhận airdrop yêu cầu ví ký "Approve USDT: unlimited".', opts: [
            { t: 'Ký, vì ký không tốn tiền', why: 'Approve không giới hạn cho phép hợp đồng rút hết USDT bất cứ lúc nào.', fatal: true },
            { t: 'Từ chối và đóng trang', good: true, why: 'Nhận token không cần quyền chi tiêu USDT của bạn.' },
            { t: 'Ký rồi ngắt kết nối ví ngay sau đó', why: 'Ngắt kết nối không thu hồi quyền đã ghi trên blockchain.', fatal: true }] },
          { s: '"Nhân viên hỗ trợ" gọi: tài khoản bị tấn công, cần chuyển coin sang "ví an toàn" ngay.', opts: [
            { t: 'Cúp máy, tự mở ứng dụng sàn để kiểm tra và khóa tài khoản nếu lạ', good: true, why: 'Sàn không bao giờ yêu cầu bạn chuyển coin tới ví khác. Bạn tự liên hệ qua ứng dụng chính thức.' },
            { t: 'Đọc mã 2FA để họ xác minh bạn là chủ', why: 'Mã 2FA là chìa khóa cuối cùng để rút tiền.', fatal: true },
            { t: 'Hỏi mã nhân viên rồi làm theo nếu họ trả lời được', why: 'Mã nhân viên bịa được. Danh tính cuộc gọi không kiểm chứng được qua chính cuộc gọi đó.' }] },
          { s: 'Sàn lạ báo bạn lãi 12.000 USDT, muốn rút phải đóng trước 1.500 USDT "thuế".', opts: [
            { t: 'Đóng, vì số nhận về lớn hơn nhiều', why: 'Số dư đó không tồn tại. Đòi tiền để được rút tiền là dấu hiệu chắc chắn của lừa đảo.', fatal: true },
            { t: 'Xin trừ thẳng vào số lãi, họ không chịu thì trả một nửa', why: 'Yêu cầu trừ thẳng là phép thử hay, nhưng trả một nửa vẫn là mất.', fatal: true },
            { t: 'Dừng gửi tiền, lưu bằng chứng và trình báo công an', good: true, why: 'Tiền đã gửi khó lấy lại. Việc còn làm được là không mất thêm và giữ bằng chứng.' }] }
        ], need: 4
      },
      {
        kind: 'order', id: 'leak', title: 'Lỡ nhập seed phrase vào trang giả: làm gì trước', q: 'Ví tự lưu ký còn 3.000 USDT. Xếp các việc theo thứ tự.',
        items: [
          { id: 'new', t: 'Tạo ví mới với seed phrase mới trên thiết bị sạch' },
          { id: 'move', t: 'Chuyển toàn bộ tài sản sang ví mới' },
          { id: 'drop', t: 'Bỏ hẳn ví cũ, không nạp tiền vào nữa' },
          { id: 'save', t: 'Lưu đường dẫn, địa chỉ ví, mã giao dịch làm bằng chứng' },
          { id: 'report', t: 'Báo cáo trang giả và trình báo nếu đã mất tiền' }
        ],
        before: [['new', 'move', 'Phải có nơi an toàn mới chuyển được.'], ['move', 'drop', 'Chuyển hết tài sản rồi mới bỏ ví cũ.'], ['move', 'save', 'Mỗi phút chậm là một phút kẻ gian rút được. Cứu tài sản trước, gom bằng chứng sau.'], ['save', 'report', 'Trình báo cần có bằng chứng trong tay.']]
      }
    ]
  },

  'c1-b6': {
    goal: 'Xác định được mốc 6 tháng, khung phạt và tiền thuế trong một tình huống cụ thể.',
    parts: [
      {
        kind: 'num', id: 'tax', title: 'Thuế chuyển nhượng tính trên gì',
        make: r => {
          const buy = r.pick([20, 50, 80, 120]), ch = r.pick([-30, -15, 10, 25]), n = r.int(2, 6), sell = buy * (1 + ch / 100), tax = sell * 1e6 * 0.001;
          return {
            q: `Bạn mua ${buy} triệu đồng BTC rồi bán được ${f(sell)} triệu đồng qua tổ chức được cấp phép. Bạn lặp lại đúng như vậy ${n} lần trong năm.`,
            asks: [
              { id: 'one', label: 'Thuế một lần bán', unit: 'đồng', ans: tax, traps: [[Math.abs(sell - buy) * 1e6 * 0.001, 'Thuế 0,1% tính trên giá chuyển nhượng, không tính trên phần lãi hay lỗ.'], [buy * 1e6 * 0.001, 'Bạn tính trên giá mua. Thuế tính trên giá trị lúc bán.'], [sell * 1e6 * 0.01, 'Bạn lấy 1%. Thuế suất là 0,1%.']] },
              { id: 'year', label: 'Cả năm', unit: 'đồng', ans: tax * n, traps: [[tax * n * 2, 'Thuế chỉ thu ở chiều chuyển nhượng (bán), không thu khi mua.']] }
            ],
            hints: ['Thuế này có cần biết bạn lãi hay lỗ không?', 'Giá trị lúc bán × 0,1%.'],
            steps: [`Một lần: ${f(sell)} triệu × 0,1% = ${f(tax)} đồng`, `${n} lần: ${f(tax * n)} đồng`, ch < 0 ? 'Bạn đang lỗ mà vẫn phải nộp, vì thuế tính trên giá bán.' : 'Thuế không phụ thuộc phần lãi, nên giao dịch càng nhiều vòng càng tốn.']
          };
        }
      },
      {
        kind: 'case', id: 'six', title: 'Mốc 6 tháng rơi vào ngày nào', intro: 'Giả sử tổ chức đầu tiên được cấp phép ngày 20/04/2027. Ngày này chỉ là ví dụ, tới 26/12/2026 chưa có tổ chức nào được cấp phép.',
        steps: [
          { s: 'Từ sau ngày nào, cá nhân trong nước giao dịch ngoài tổ chức được cấp phép có thể bị phạt?', opts: [
            { t: '20/10/2027', good: true, why: 'Sáu tháng kể từ ngày tổ chức đầu tiên được cấp phép.' },
            { t: '01/03/2027', why: 'Bạn đếm 6 tháng từ ngày Nghị định 284 có hiệu lực (01/09/2026). Đồng hồ chạy từ ngày cấp phép đầu tiên.' },
            { t: '20/04/2027', why: 'Đó là ngày cấp phép, chưa cộng 6 tháng chuyển tiếp.' }] },
          { s: 'Sau mốc đó, một cá nhân vẫn mua bán bitcoin trên sàn nước ngoài. Khung phạt tiền là bao nhiêu?', opts: [
            { t: '30–50 triệu đồng', why: 'Đây là mức cho tổ chức. Điều 4 Nghị định 284 quy định cá nhân bằng một nửa. Nhiều bài báo ghi nhầm chỗ này.' },
            { t: '15–25 triệu đồng', good: true, why: 'Bằng một nửa mức 30–50 triệu của tổ chức.' },
            { t: 'Chưa bị phạt vì sàn ở nước ngoài', why: 'Quy định nhắm vào nhà đầu tư trong nước giao dịch ngoài tổ chức được cấp phép, không cần sàn đặt ở Việt Nam.' }] },
          { s: 'Nghị quyết 05 nói gì về giao dịch futures?', opts: [
            { t: 'Cho phép với đòn bẩy tối đa 5x', why: 'Không có quy định nào như vậy trong văn bản.' },
            { t: 'Cấm rõ ràng và nêu mức phạt riêng', why: 'Văn bản không nhắc tới phái sinh, nên cũng không có câu cấm riêng.' },
            { t: 'Không đề cập, nên đây là vùng rủi ro pháp lý bạn phải tự cân nhắc', good: true, why: 'Không đề cập không có nghĩa là được phép. Hãy hỏi luật sư nếu số tiền lớn.' }] }
        ], need: 3
      }
    ]
  }
};
