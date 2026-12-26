// Bài tập c6-b1..b3 (module 3, toán rủi ro) và c6-b4..b5 (module 7, tâm lý và nhật ký). Định dạng: SCHEMA.md
import { f, price, sign, floorStep } from '../../lib/num.js';

const FEE = 0.0005;
const sum = a => a.reduce((x, y) => x + y, 0);

export default {
  'c6-b1': {
    goal: 'Tính trọn khối lượng, ký quỹ và khoản lỗ thật của một lệnh, rồi soát được phiếu lệnh của người khác.',
    parts: [
      {
        kind: 'num', id: 'size', title: 'Tính khối lượng của một lệnh futures',
        make: r => {
          const m = r.pick([
            { s: 'BTC', p: r.int(48000, 88000, 500), step: 0.001, cap: [4000, 6000, 8000], tick: 10 },
            { s: 'ETH', p: r.int(1500, 3500, 20), step: 0.001, cap: [800, 1500, 2500, 4000], tick: 1 },
            { s: 'SOL', p: r.int(60, 180, 2), step: 0.01, cap: [600, 1200, 2400], tick: 0.1 }
          ]);
          const long = r.bool(), cap = r.pick(m.cap), rp = r.pick([0.5, 1]), L = r.pick([3, 5, 10]);
          const dist = Number((Math.round(m.p * r.f(0.012, 0.032, 3) / m.tick) * m.tick).toFixed(2));
          const stop = Number((long ? m.p - dist : m.p + dist).toFixed(2));
          const R = cap * rp / 100, per = dist + (m.p + stop) * FEE, raw = R / per, q = floorStep(raw, m.step), up = Number((q + m.step).toFixed(3));
          const noFee = floorStep(R / dist, m.step), no = q * m.p;
          return {
            q: `Vốn ${f(cap)} USDT, rủi ro ${f(rp)}%. Bạn định ${long ? 'long' : 'short'} ${m.s} ở ${price(m.p)}, dừng lỗ ${f(stop)}. Phí 0,05% mỗi chiều, bước khối lượng ${f(m.step, 3)} ${m.s}, đòn bẩy trên sàn ${L}x.`,
            asks: [
              { id: 'r', label: 'Số tiền chấp nhận mất (1R)', unit: 'USDT', ans: R, traps: [[cap * 0.02, 'Mức 2% không nằm trong quy tắc của khóa.'], ...(rp === 0.5 ? [[cap * 0.01, 'Bạn lấy 1%. Đề cho 0,5%.']] : [[cap * 0.005, 'Bạn lấy 0,5%. Đề cho 1%.']])] },
              { id: 'q', label: 'Khối lượng nhập vào sàn', unit: m.s, ans: q, tol: 0.001, traps: [
                [raw, 'Phép tính đúng, nhưng sàn không nhận số lẻ này. Làm tròn xuống theo bước.'],
                [up, 'Bạn làm tròn lên. Khoản lỗ sẽ vượt 1R.'],
                [noFee, 'Bạn quên phí hai chiều trong khoảng cách, nên lệnh to hơn mức cho phép.'],
                [R / dist, 'Bạn quên phí hai chiều, và chưa làm tròn xuống theo bước.'],
                [floorStep(cap / m.p, m.step), 'Bạn lấy vốn chia giá. Đó là mua bằng cả tài khoản, không liên quan gì tới dừng lỗ.'],
                [q * L, 'Bạn nhân thêm đòn bẩy. Đòn bẩy chỉ đổi ký quỹ, không đổi khối lượng.'],
                [floorStep(R / m.p, m.step), 'Bạn chia cho giá vào. Phải chia cho khoảng dừng lỗ.']] },
              { id: 'm', label: `Ký quỹ ở ${L}x`, unit: 'USDT', ans: no / L, tol: 0.012, traps: [[no, 'Đây là giá trị danh nghĩa. Ký quỹ = danh nghĩa ÷ đòn bẩy.'], [R / L, 'Bạn lấy số tiền rủi ro chia đòn bẩy. Ký quỹ tính từ giá trị cả vị thế.']] },
              { id: 'loss', label: 'Lỗ khi chạm dừng lỗ, kể cả phí', unit: 'USDT', ans: q * per, traps: [[q * dist, 'Bạn chưa cộng phí hai chiều.'], [q * per * L, 'Đòn bẩy không nhân khoản lỗ khi khối lượng đã cố định.'], [no / L, 'Đây là ký quỹ. Có dừng lỗ thì bạn không mất hết phần cọc.']] }
            ],
            hints: ['Một coin mất bao nhiêu nếu chạm dừng lỗ, tính cả phí vào và phí ra?', 'Khối lượng = R ÷ (khoảng dừng lỗ + (giá vào + giá dừng lỗ) × 0,05%), rồi bỏ phần lẻ dưới một bước.'],
            steps: [`1R: ${f(cap)} × ${f(rp)}% = ${f(R)} USDT`, `Mỗi ${m.s} mất: ${f(dist)} + (${f(m.p)} + ${f(stop)}) × 0,05% = ${f(per, 3)} USDT`, `Khối lượng: ${f(R)} ÷ ${f(per, 3)} = ${f(raw, 5)} → làm tròn xuống ${f(q, 3)} ${m.s}`, `Danh nghĩa: ${f(q, 3)} × ${f(m.p)} = ${f(no)} USDT; ký quỹ ${f(no)} ÷ ${L} = ${f(no / L)} USDT`, `Lỗ tại dừng lỗ: ${f(q, 3)} × ${f(per, 3)} = ${f(q * per)} USDT, không vượt ${f(R)}`]
          };
        }
      },
      {
        kind: 'pick', id: 'ticket', title: 'Tìm lỗi trong phiếu lệnh', q: 'Vốn 2.000 USDT, rủi ro 1% mỗi lệnh. Lệnh: long ETH ở 2.500, dừng lỗ 2.425, phí 0,05% mỗi chiều. Chọn hết các dòng sai quy tắc hoặc sai số.',
        items: [
          { t: 'Số tiền chấp nhận mất: 2.000 × 1% = 20 USDT', why: 'Đúng: tính trên vốn hiện tại.' },
          { t: 'Khối lượng: 20 ÷ 75 = 0,266 ETH', ok: true, why: 'Quên phí. Mỗi ETH mất 75 + (2.500 + 2.425) × 0,05% = 77,46 USDT, nên chỉ được 0,258 ETH. Vào 0,266 sẽ mất khoảng 20,6 USDT.' },
          { t: 'Dừng lỗ 2.425 đặt theo đáy nhịp hồi, gửi cùng lúc với lệnh vào', why: 'Đúng: dừng lỗ theo cấu trúc, đặt ngay.' },
          { t: 'Chọn 20x để chỉ phải khóa khoảng 33 USDT', ok: true, why: 'Trần thanh trượt của khóa là 10x, mặc định 5x. Khóa ít tiền hơn không làm lệnh ít rủi ro hơn, chỉ kéo thanh lý lại gần.' },
          { t: 'Hôm nay đã lỗ 0,6R, đang giữ long BTC rủi ro 0,8R, lệnh này thêm 1R', ok: true, why: '0,6 + 0,8 + 1 = 2,4R, vượt 2R. Lệnh này chỉ được tối đa 0,6R.' },
          { t: 'Đòn bẩy thật của lệnh khoảng 0,33x', why: 'Đúng: danh nghĩa khoảng 645–665 USDT trên vốn 2.000.' },
          { t: 'Nếu giá tới sát 2.425 thì dời dừng lỗ xuống 2.380 để tránh bị quét', ok: true, why: 'Nới dừng lỗ làm khoản lỗ thành 1,6R và xóa hết phép tính ở trên.' }
        ]
      }
    ]
  },

  'c6-b2': {
    goal: 'Tính kỳ vọng trước và sau chi phí, và biết hệ thống nào lỗ dù thắng nhiều.',
    parts: [
      {
        kind: 'num', id: 'ev', title: 'Hệ thống này lãi hay lỗ sau chi phí',
        make: r => {
          const n = r.pick([40, 50, 80, 100]), W = r.pick([1, 1.5, 2, 2.5, 3]), be = 1 / (1 + W);
          const w = Math.round(n * (be + r.pick([-0.04, 0.03, 0.05, 0.08, 0.12]))), wr = w / n;
          const fee = r.pick([0.1, 0.2]), stop = r.pick([1, 1.25, 2, 2.5]), c = fee / stop, R = r.pick([5, 10, 20, 50]);
          const g = wr * W - (1 - wr), net = g - c;
          return {
            q: `Nhật ký có ${n} lệnh, thắng ${w}. Lệnh thắng nào cũng +${f(W)}R, lệnh thua nào cũng −1R, chưa trừ chi phí. Phí hai chiều cộng lại ${f(fee)}% giá trị lệnh, dừng lỗ luôn cách giá vào ${f(stop)}%. 1R = ${f(R)} USDT.`,
            asks: [
              { id: 'g', label: 'Kỳ vọng trước chi phí', unit: 'R mỗi lệnh', ans: g, abs: 0.006, traps: [[wr * W, 'Bạn mới tính vế thắng. Còn phải trừ (1 − tỷ lệ thắng) × 1R.'], [2 * wr - 1, 'Bạn lấy tỷ lệ thắng trừ tỷ lệ thua, quên nhân với R của lệnh thắng.']] },
              { id: 'net', label: 'Kỳ vọng sau chi phí', unit: 'R mỗi lệnh', ans: net, abs: 0.006, traps: [[g - fee, 'Bạn trừ thẳng số phần trăm phí. Phải đổi ra R: phí hai chiều ÷ khoảng dừng lỗ.'], [g - c / 2, 'Bạn mới trừ phí một chiều.'], [g, 'Đây là trước chi phí.']] },
              { id: 'be', label: 'Tỷ lệ thắng cần để hòa vốn, kể cả chi phí', unit: '%', ans: (1 + c) / (1 + W) * 100, abs: 0.25, traps: [[be * 100, 'Đây là mức hòa vốn khi không có phí.'], [wr * 100, 'Đây là tỷ lệ thắng thực tế trong nhật ký.']] },
              { id: 'usd', label: `Kết quả cả ${n} lệnh`, unit: 'USDT', ans: net * n * R, tol: 0.02, abs: 0.3 * R, traps: [[g * n * R, 'Bạn quên trừ chi phí của từng lệnh.'], [net * w * R, 'Bạn nhân với số lệnh thắng. Kỳ vọng tính trên mọi lệnh.']] }
            ],
            hints: ['Chi phí tính theo R = phí hai chiều (%) ÷ khoảng dừng lỗ (%).', 'Kỳ vọng = tỷ lệ thắng × R thắng − tỷ lệ thua × R thua, rồi trừ chi phí cho mọi lệnh, thắng cũng như thua.'],
            steps: [`Tỷ lệ thắng: ${w} ÷ ${n} = ${f(wr * 100, 1)}%`, `Trước chi phí: ${f(wr, 4)} × ${f(W)} − ${f(1 - wr, 4)} × 1 = ${sign(g, 3)}R`, `Chi phí: ${f(fee)}% ÷ ${f(stop)}% = ${f(c, 3)}R mỗi lệnh`, `Sau chi phí: ${sign(net, 3)}R`, `Hòa vốn: (1 + ${f(c, 3)}) ÷ (1 + ${f(W)}) = ${f((1 + c) / (1 + W) * 100, 1)}%`, `Cả ${n} lệnh: ${sign(net, 4)} × ${n} × ${f(R)} = ${sign(net * n * R)} USDT`]
          };
        }
      },
      {
        kind: 'sort', id: 'which', title: 'Bảy hệ thống, hệ nào còn lãi', q: 'Mỗi lệnh tốn thêm 0,1R chi phí, chưa trừ trong số liệu. Tính nháp từng hệ rồi xếp.',
        groups: [['plus', 'Dương sau chi phí'], ['cost', 'Dương trước, âm sau chi phí'], ['neg', 'Âm từ đầu']], need: 6,
        items: [
          { t: 'Thắng 45%, lệnh thắng +2R, lệnh thua −1R', g: 'plus', why: '0,9 − 0,55 = +0,35R, trừ 0,1R còn +0,25R.' },
          { t: 'Thắng 36%, lệnh thắng +2R, lệnh thua −1R', g: 'cost', why: '0,72 − 0,64 = +0,08R, trừ 0,1R thành −0,02R.' },
          { t: 'Thắng 70%, lệnh thắng +0,5R, lệnh thua −1,2R', g: 'neg', why: '0,35 − 0,36 = −0,01R. Thắng 7 trên 10 lệnh mà vẫn lỗ.' },
          { t: 'Thắng 28%, lệnh thắng +3R, lệnh thua −1R', g: 'plus', why: '0,84 − 0,72 = +0,12R, trừ 0,1R còn +0,02R. Dương, nhưng rất mỏng.' },
          { t: 'Thắng 52%, lệnh thắng +1R, lệnh thua −1R', g: 'cost', why: '0,52 − 0,48 = +0,04R, không đủ trả chi phí 0,1R.' },
          { t: 'Thắng 60%, lệnh thắng +0,8R, lệnh thua −1,4R', g: 'neg', why: '0,48 − 0,56 = −0,08R. Đây là kiểu chốt lãi sớm và gồng lỗ.' },
          { t: 'Thắng 62%, lệnh thắng +0,7R, lệnh thua −1R', g: 'cost', why: '0,434 − 0,38 = +0,054R, trừ 0,1R thành −0,046R.' }
        ]
      }
    ]
  },

  'c6-b3': {
    goal: 'Đo mức sụt giảm từ đỉnh, biết phải làm gì ở từng mốc, và chọn mức rủi ro từ mức sụt giảm bạn chịu được.',
    parts: [
      {
        kind: 'num', id: 'dd', title: 'Tài khoản đang sụt bao nhiêu và lệnh sau được rủi ro bao nhiêu',
        make: r => {
          const s = r.pick([1000, 2000, 4000]), a = s * r.pick([1.08, 1.12]), b = a * 0.94, pk = Math.round(s * r.pick([1.2, 1.25, 1.3, 1.4])), d = r.pick([6, 7, 12, 14, 17, 23, 26]);
          const now = Math.round(pk * (1 - d / 100)), mid = Math.round((pk + now) / 2), dd = (pk - now) / pk * 100, rule = dd >= 20 ? 0 : dd >= 10 ? 0.005 : 0.01;
          const list = [s, a, b, pk, mid, now].map(x => f(x, 0)).join(' → ');
          return {
            q: `Số dư cuối mỗi tuần (USDT): ${list}. Bình thường bạn rủi ro 1% vốn hiện tại mỗi lệnh, và dùng các mốc 10%, 20% của bài học.`,
            asks: [
              { id: 'dd', label: 'Drawdown hiện tại', unit: '%', ans: dd, traps: [[(pk - now) / now * 100, 'Bạn chia cho vốn hiện tại. Drawdown chia cho đỉnh.'], [Math.abs(s - now) / s * 100, 'Bạn so với số vốn ban đầu. Drawdown đo từ đỉnh cao nhất, dù hiện tại vẫn có thể cao hơn lúc đầu.']] },
              { id: 'up', label: 'Cần lãi bao nhiêu để về lại đỉnh', unit: '%', ans: (pk / now - 1) * 100, traps: [[dd, 'Lãi phục hồi tính trên số vốn đã nhỏ đi, nên phải lớn hơn mức sụt.']] },
              { id: 'risk', label: 'Lệnh tiền thật kế tiếp được rủi ro tối đa (không được vào thì ghi 0)', unit: 'USDT', ans: now * rule, abs: 0.05, traps: [[now * 0.01, rule === 0 ? 'Đã qua mốc 20%: dừng tiền thật, quay về demo.' : 'Đã qua mốc 10%: rủi ro giảm một nửa.'], [now * 0.005, rule === 0 ? 'Đã qua mốc 20%: không giảm nửa nữa mà dừng tiền thật.' : 'Chưa tới mốc 10% nên vẫn là 1%.'], [pk * (rule || 0.01), 'Bạn tính trên đỉnh cũ. Rủi ro tính trên vốn đang có.']] }
            ],
            hints: ['Tìm số lớn nhất trong cả dãy trước.', 'Dưới 10%: 1% vốn hiện tại. Từ 10% tới dưới 20%: một nửa. Từ 20%: dừng tiền thật.'],
            steps: [`Đỉnh: ${f(pk)} USDT, hiện tại: ${f(now)} USDT`, `Drawdown: (${f(pk)} − ${f(now)}) ÷ ${f(pk)} = ${f(dd, 1)}%`, `Về lại đỉnh: ${f(pk)} ÷ ${f(now)} − 1 = ${f((pk / now - 1) * 100, 1)}%`, rule === 0 ? 'Từ 20% trở lên: dừng tiền thật, rủi ro 0 USDT' : `Mức rủi ro ${f(rule * 100)}%: ${f(now)} × ${f(rule * 100)}% = ${f(now * rule)} USDT`]
          };
        }
      },
      {
        kind: 'num', id: 'level', title: 'Chọn mức rủi ro từ mức sụt giảm chịu được',
        make: r => {
          const cap = r.pick([1000, 2000, 5000]), k = r.pick([8, 10, 12]), D = r.pick([5, 10, 14, 20, 25]), lv = [0.25, 0.5, 1, 2, 5];
          const loss = p => (1 - (1 - p / 100) ** k) * 100, best = Math.max(...lv.filter(p => loss(p) < D)), naive = Math.max(...lv.filter(p => p * k < D), 0.25), next = lv[lv.indexOf(best) + 1];
          return {
            q: `Vốn ${f(cap)} USDT. Hệ thống của bạn có thể gặp chuỗi ${k} lệnh thua liên tiếp. Bạn muốn sau chuỗi đó tài khoản sụt dưới ${D}%. Rủi ro tính trên vốn còn lại trước mỗi lệnh. Các mức được chọn: 0,25%, 0,5%, 1%, 2%, 5%.`,
            asks: [
              { id: 'p', label: 'Mức rủi ro cao nhất được chọn', unit: '%', ans: best, tol: 0, traps: [[naive, 'Bạn nhân thẳng số lệnh với %. Vốn nhỏ dần nên tổng sụt ít hơn phép nhân đó một chút, và mức cao hơn vẫn đạt.'], [next, `Ở mức này, ${k} lệnh thua làm sụt ${f(loss(next), 1)}%, vượt mức bạn chịu được.`]] },
              { id: 'left', label: `Vốn còn lại sau ${k} lệnh thua ở mức đó`, unit: 'USDT', ans: cap * (1 - best / 100) ** k, tol: 0.0015, traps: [[cap * (1 - best * k / 100), 'Bạn trừ thẳng. Phải nhân vốn với (1 − %) nhiều lần liên tiếp.'], [cap * loss(best) / 100, 'Đây là số tiền đã mất.']] }
            ],
            hints: ['Thử từ mức thấp lên: sau mỗi lệnh thua, vốn còn (100 − rủi ro)%.', `Nhân ${f(cap)} với (1 − rủi ro) đúng ${k} lần, so với ngưỡng ${D}%.`],
            steps: [`Ở ${f(best)}%: ${f(1 - best / 100, 4)}^${k} = ${f((1 - best / 100) ** k, 4)}, sụt ${f(loss(best), 1)}% < ${D}%`, `Ở ${f(next)}%: sụt ${f(loss(next), 1)}%, vượt ${D}%`, `Còn lại: ${f(cap)} × ${f((1 - best / 100) ** k, 4)} = ${f(cap * (1 - best / 100) ** k)} USDT`, best > 1 ? 'Con số cho phép tới 2%, nhưng khóa học vẫn giữ trần 1%: chuỗi thua dài hơn dự tính luôn có thể xảy ra.' : 'Mức này nằm trong khung của khóa. Chịu sụt ít hơn thì phải rủi ro ít hơn, không có cách khác.']
          };
        }
      }
    ]
  },

  'c6-b4': {
    goal: 'Gọi đúng tên thiên kiến trong một dòng nhật ký, tính được giá của nó, và áp đúng lệnh nghỉ.',
    parts: [
      {
        kind: 'sort', id: 'bias', title: 'Dòng nhật ký này mắc thiên kiến nào', q: 'Đọc lý do người viết đưa ra, không đọc kết quả lãi lỗ.',
        groups: [['disp', 'Bán lãi sớm, giữ lỗ'], ['conf', 'Xác nhận'], ['over', 'Quá tự tin'], ['fomo', 'FOMO'], ['rev', 'Trả thù']], need: 7,
        items: [
          { t: '"Lãi 0,4R rồi, chốt cho chắc. Lệnh kia đang −1,6R, chờ thêm chút."', g: 'disp', why: 'Lãi thì vội chốt, lỗ thì chờ. Lệnh đã quá −1R nghĩa là dừng lỗ đã bị nới.' },
          { t: '"Đang long nên lên nhóm xem ai cũng nghĩ tăng không. Có mấy bài bảo giảm nhưng họ sai suốt."', g: 'conf', why: 'Chỉ đi tìm và chỉ tin người cùng phe với vị thế của mình.' },
          { t: '"Thắng 5 lệnh liền, tuần này mình đọc thị trường chuẩn. Lệnh sau 3%."', g: 'over', why: 'Khối lượng tăng theo chuỗi thắng, không theo kế hoạch.' },
          { t: '"Nến H4 xanh 6%, chưa kịp vẽ vùng, mua market trước đã."', g: 'fomo', why: 'Vào vì sợ lỡ cú chạy. Không vùng, không dừng lỗ, không R:R.' },
          { t: '"Vừa bị quét 10 phút trước. Vào lại ngay, gấp đôi, đúng hướng rồi mà."', g: 'rev', why: 'Vào ngay sau lệnh thua, khối lượng lớn hơn, mục đích là lấy lại.' },
          { t: '"Bỏ checklist lệnh này, setup kiểu này mình thuộc rồi."', g: 'over', why: 'Bỏ bước kiểm tra vì tin tay nghề. Phi công thuộc bài vẫn đọc checklist.' },
          { t: '"Dừng lỗ đặt ở 2.950 nhưng ETH kiểu gì cũng hồi, dời xuống 2.880."', g: 'disp', why: 'Không chịu nhận khoản lỗ nhỏ nên đổi lấy khoản lỗ lớn hơn.' },
          { t: '"Chỉ số báo quá mua, nhưng chắc sàn này tính sai. Giữ long."', g: 'conf', why: 'Gạt bỏ thông tin ngược ý mà không kiểm chứng.' }
        ]
      },
      {
        kind: 'num', id: 'price', title: 'Chốt sớm và gồng lỗ tốn bao nhiêu',
        make: r => {
          const w = r.int(3, 6), l = r.int(4, 7), early = r.pick([0.6, 0.8, 1, 1.2]), hold = r.pick([2.5, 3, 4]), R = r.pick([5, 10, 25, 40]);
          const plan = 2 * w - l, real = w * early - (l - 1) - hold;
          return {
            q: `Một tháng có ${w} lệnh thắng và ${l} lệnh thua. Kế hoạch: thắng chốt ở +2R, thua dừng ở −1R. Thực tế: lệnh thắng nào cũng chốt sớm ở +${f(early)}R, và một lệnh thua bị nới dừng lỗ tới −${f(hold)}R, các lệnh thua khác đúng −1R. 1R = ${R} USDT.`,
            asks: [
              { id: 'plan', label: 'Tổng nếu làm đúng kế hoạch', unit: 'R', ans: plan, abs: 0.02, traps: [[2 * w, 'Bạn quên trừ các lệnh thua.']] },
              { id: 'real', label: 'Tổng thực tế', unit: 'R', ans: real, abs: 0.02, traps: [[w * early - l - hold, 'Bạn tính lệnh bị nới hai lần: nó là một trong số các lệnh thua.'], [w * early - l, 'Bạn quên lệnh bị nới dừng lỗ.']] },
              { id: 'cost', label: 'Hai thói quen này tốn', unit: 'USDT', ans: (plan - real) * R, traps: [[Math.abs(real) * R, 'Đây là kết quả thực tế. Cái giá là chênh lệch giữa kế hoạch và thực tế.'], [w * (2 - early) * R, 'Bạn mới tính phần chốt sớm, chưa tính phần nới dừng lỗ.'], [(hold - 1) * R, 'Bạn mới tính phần nới dừng lỗ, chưa tính phần chốt sớm.']] }
            ],
            hints: ['Tính riêng hai tổng rồi mới trừ.', 'Lệnh bị nới nằm trong số lệnh thua: còn lại bao nhiêu lệnh đúng −1R?'],
            steps: [`Kế hoạch: ${w} × 2 − ${l} × 1 = ${sign(plan)}R`, `Thực tế: ${w} × ${f(early)} − ${l - 1} × 1 − ${f(hold)} = ${sign(real)}R`, `Chênh lệch: ${f(plan - real)}R × ${R} = ${f((plan - real) * R)} USDT`, `Trong đó chốt sớm tốn ${f(w * (2 - early))}R, nới dừng lỗ tốn ${f(hold - 1)}R.`]
          };
        }
      },
      {
        kind: 'case', id: 'pause', title: 'Áp đúng lệnh nghỉ', intro: 'Một tuần giao dịch. Rủi ro 1% mỗi lệnh. Bạn được chọn chặt hơn quy tắc, không được lỏng hơn.',
        steps: [
          { s: 'Thứ Hai. Short bị quét −1R, rồi giá rơi đúng hướng bạn nghĩ. Nến H4 còn 3 giờ nữa mới đóng.', opts: [
            { t: 'Short lại ngay với khối lượng cũ, vì hướng đã đúng', why: 'Khối lượng không tăng nhưng vẫn là lệnh không có kích hoạt, vào ngay sau khi thua.' },
            { t: 'Rời màn hình 30 phút, chờ nến đóng rồi soát lại từ đầu', good: true, why: 'Nghỉ 30 phút sau lệnh thua. Muốn vào lại phải có tín hiệu mới trên nến đã đóng.' },
            { t: 'Short lại gấp đôi, đặt dừng lỗ sát hơn cho cùng rủi ro', why: 'Bóp dừng lỗ vào trong cấu trúc để vào lệnh lớn hơn: giao dịch trả thù có thêm phép tính.', fatal: true }] },
          { s: 'Thứ Ba. Thua hai lệnh liên tiếp, tổng −1,7R. 15:00 có setup đủ điều kiện, và −1,7R vẫn chưa chạm −2R.', opts: [
            { t: 'Vào với 0,3R để vừa đúng giới hạn 2R của ngày', why: 'Phép cộng đúng, nhưng bạn đã chạm một giới hạn khác: 2 lệnh thua liên tiếp là dừng trong ngày.' },
            { t: 'Chờ 30 phút cho bình tĩnh rồi vào như bình thường', why: 'Nghỉ 30 phút dành cho sau một lệnh thua. Sau hai lệnh liên tiếp là nghỉ hết ngày.' },
            { t: 'Dừng đến hết ngày, chụp setup lại để ghi nhật ký', good: true, why: 'Chạm giới hạn nào trước thì dừng theo giới hạn đó.' }] },
          { s: 'Thứ Năm. Thắng ba lệnh liền, tuần đang +4R. Setup kế tiếp cũng hạng A.', opts: [
            { t: 'Vào 1% như mọi lệnh, đi đủ checklist', good: true, why: 'Chuỗi thắng không đổi xác suất của lệnh sau. Rủi ro giữ nguyên.' },
            { t: 'Vào 2%, vì đang dùng tiền lãi của thị trường', why: 'Tiền lãi đã là vốn của bạn. Một lệnh thua ở 2% lấy đi một nửa số lãi của tuần.' },
            { t: 'Nghỉ luôn tới hết tuần để giữ nguyên phần lãi', why: 'Bỏ tín hiệu hợp lệ vì sợ mất lãi cũng là quyết định theo cảm xúc, và làm hỏng dữ liệu của hệ thống.' }] },
          { s: 'Thứ Sáu. BTC tăng 8% trong 2 giờ, bạn chưa có lệnh, tay đang ở nút mua.', opts: [
            { t: 'Mua một nửa khối lượng trước, giá lùi thì mua nốt', why: 'Vẫn là đuổi giá, chỉ nhỏ hơn. Kế hoạch này không có điểm sai.' },
            { t: 'Đặt đồng hồ 15 phút, rồi đo xem tới vật cản còn 2R không', good: true, why: 'Quy tắc 15 phút tách bạn khỏi nút bấm. Đo xong mà dưới 2R thì đặt cảnh báo ở vùng dưới và bỏ qua.' },
            { t: 'Short vì tăng nhanh thế này thể nào cũng phải giảm', why: 'Cũng là FOMO, chỉ đổi chiều. Không có vùng, không có kích hoạt.' }] }
        ], need: 4
      }
    ]
  },

  'c6-b5': {
    goal: 'Chẩn đoán một cuốn nhật ký: tính các chỉ số, tìm lỗi đắt nhất, đo độ tin cậy và viết quy tắc sửa.',
    parts: [
      {
        kind: 'num', id: 'read', title: 'Đọc một cuốn nhật ký 10 lệnh',
        make: r => {
          const E = [['đúng quy tắc', r.pick([2, 2.5, 3])], ['đúng quy tắc', r.pick([1.5, 2])], ['đúng quy tắc', r.pick([1.2, 1.8, 2.2])], ['đúng quy tắc', -1], ['đúng quy tắc', -1], ['đúng quy tắc', -0.6],
            ['đuổi giá', -r.pick([0.4, 0.5])], ['đuổi giá', r.pick([0.3, 0.5])], ['đuổi giá', -r.pick([0.7, 0.8])], ['nới dừng lỗ', -r.pick([2.2, 2.6, 3, 3.4])]];
          const t = r.shuffle(E), v = t.map(x => x[1]), n = v.length, tot = sum(v), W = sum(v.filter(x => x > 0)), Lo = -sum(v.filter(x => x < 0));
          let eq = 0, pk = 0, mdd = 0, low = 0; const cum = v.map(x => { eq += x; pk = Math.max(pk, eq); mdd = Math.max(mdd, pk - eq); low = Math.min(low, eq); return eq; });
          const chase = -sum(t.filter(x => x[0] === 'đuổi giá').map(x => x[1])), slip = -t.find(x => x[0] === 'nới dừng lỗ')[1], range = Math.max(...cum) - Math.min(...cum);
          return {
            q: 'Kết quả ròng của 10 lệnh theo thứ tự thời gian. Mỗi dòng ghi người viết tự phân loại lệnh đó.',
            given: t.map(([k, x], i) => [`Lệnh ${i + 1} · ${k}`, `${sign(x, 1)}R`]),
            asks: [
              { id: 'ev', label: 'Kỳ vọng', unit: 'R mỗi lệnh', ans: tot / n, abs: 0.006, traps: [[tot, 'Đây là tổng R, chưa chia cho số lệnh.'], [W / n, 'Bạn mới cộng các lệnh thắng.']] },
              { id: 'pf', label: 'Profit factor', ans: W / Lo, tol: 0.012, traps: [[Lo / W, 'Bạn lấy ngược: tổng lãi chia tổng lỗ.'], [W - Lo, 'Đây là hiệu số. Profit factor là phép chia.']] },
              { id: 'mdd', label: 'Max drawdown', unit: 'R', ans: mdd, abs: 0.02, traps: [[range, 'Bạn lấy đỉnh cao nhất trừ đáy thấp nhất, nhưng đỉnh đó đến sau đáy. Drawdown đo từ đỉnh xuống đáy đến sau.'], [Math.max(...v.map(x => -x)), 'Đây là lệnh lỗ lớn nhất. Drawdown cộng dồn cả chuỗi giảm từ đỉnh.'], [-low, 'Bạn đo từ 0. Phải đo từ đỉnh của đường R tích lũy.']] },
              { id: 'err', label: 'Loại lỗi đắt nhất đã lấy đi tổng cộng (số dương)', unit: 'R', ans: Math.max(chase, slip), abs: 0.02, traps: [[Math.min(chase, slip), 'Loại này xuất hiện nhiều lần hơn nhưng tốn ít R hơn. Xếp theo tổng R, không theo số lần.'], [chase + slip, 'Bạn cộng cả hai loại. Câu hỏi là riêng loại đắt nhất.'], [slip - 1, 'Đây là phần vượt quá −1R. Câu hỏi là tổng R của loại lỗi đó.']] }
            ],
            hints: ['Viết cột R tích lũy trước, rồi mới tìm max drawdown.', 'Cộng R riêng cho từng nhãn lỗi.'],
            steps: [`Tổng lãi ${f(W, 1)}R, tổng lỗ ${f(Lo, 1)}R, tổng ${sign(tot, 1)}R`, `Kỳ vọng: ${sign(tot, 1)} ÷ 10 = ${sign(tot / n, 2)}R`, `Profit factor: ${f(W, 1)} ÷ ${f(Lo, 1)} = ${f(W / Lo)}`, `R tích lũy: ${cum.map(x => sign(x, 1)).join('; ')}. Mức giảm lớn nhất từ một đỉnh: ${f(mdd, 1)}R`, `Đuổi giá: 3 lệnh, tốn ${f(chase, 1)}R. Nới dừng lỗ: 1 lệnh, tốn ${f(slip, 1)}R`, `Không có ${slip >= chase ? 'lệnh nới dừng lỗ' : 'ba lệnh đuổi giá'}, tổng thành ${sign(tot + Math.max(chase, slip), 1)}R.`]
          };
        }
      },
      {
        kind: 'num', id: 'se', title: 'Kỳ vọng này đáng tin tới đâu',
        make: r => {
          const n = r.pick([25, 36, 49, 64, 81, 100, 144]), sd = r.f(1.2, 1.9, 1), m = r.f(0.08, 0.45, 2), se = sd / Math.sqrt(n);
          return {
            q: `Nhật ký ${n} lệnh cùng một setup: trung bình ${sign(m)}R, độ lệch chuẩn ${f(sd)}R.`,
            asks: [
              { id: 'se', label: 'Sai số chuẩn', unit: 'R', ans: se, tol: 0.02, abs: 0.003, traps: [[sd / n, 'Bạn chia cho số lệnh. Phải chia cho căn bậc hai của số lệnh.'], [sd, 'Đây là độ lệch chuẩn của từng lệnh, chưa phải của trung bình.']] },
              { id: 'lo', label: 'Cận dưới của khoảng 95%', unit: 'R', ans: m - 2 * se, abs: 0.012, traps: [[m - se, 'Bạn mới trừ một lần sai số chuẩn. Khoảng 95% dùng hai lần.'], [m - 2 * sd, 'Bạn quên chia √n. Đó là khoảng của từng lệnh, không phải của trung bình.']] },
              { id: 'hi', label: 'Cận trên', unit: 'R', ans: m + 2 * se, abs: 0.012, traps: [[m + se, 'Bạn mới cộng một lần sai số chuẩn.'], [m + 2 * sd, 'Bạn quên chia √n.']] }
            ],
            hints: ['Sai số chuẩn = SD ÷ √n.', 'Khoảng 95% ≈ trung bình ± 2 × sai số chuẩn.'],
            steps: [`Sai số chuẩn: ${f(sd)} ÷ √${n} = ${f(sd)} ÷ ${f(Math.sqrt(n))} = ${f(se, 3)}R`, `Khoảng 95%: ${f(m)} ± ${f(2 * se, 3)} → từ ${sign(m - 2 * se)}R đến ${sign(m + 2 * se)}R`, m - 2 * se > 0 ? (n >= 100 ? 'Khoảng nằm trên 0 với từ 100 lệnh: có dấu hiệu lợi thế. Còn phải so với vào lệnh ngẫu nhiên ở bài [[c7-b2]].' : 'Khoảng nằm trên 0 nhưng chưa tới 100 lệnh: ghi tiếp, chưa kết luận.') : 'Khoảng chứa 0: dữ liệu chưa phân biệt được hệ thống này với một hệ hòa vốn.']
          };
        }
      },
      {
        kind: 'write', id: 'fix', title: 'Viết quy tắc sửa lỗi đắt nhất', q: 'Nhật ký tháng này có 22 lệnh, tổng −1,4R. Trong đó: 3 lệnh vào sau 23:00 (−2,8R), 4 lệnh vào ngoài vùng đã đánh dấu (−1,1R), 1 lệnh nhập nhầm khối lượng (−0,3R). Các lệnh còn lại đúng quy tắc. Viết bản kết luận của buổi xem lại.',
        fields: [
          { id: 'find', label: 'Lỗi đắt nhất, và tổng tháng nếu không có nó', rows: 2, ph: 'Lỗi … tốn …R. Nếu bỏ, tháng này …R', min: 25, number: true, checks: [{ re: /2[,.]8/, msg: 'Chưa nêu số R của lỗi đắt nhất. So tổng R của ba nhóm, không so số lần.' }, { re: /1[,.]4/, msg: 'Chưa tính lại tổng tháng nếu bỏ nhóm lỗi đó: −1,4 + 2,8.' }] },
          { id: 'rule', label: 'Một quy tắc mới, trả lời được bằng có hoặc không', rows: 2, ph: 'Không … sau …', min: 20, number: true, novague: true, checks: [{ re: /(không|cấm|chỉ|dừng)/i, msg: 'Viết ở dạng cấm hoặc chỉ được làm gì.' }] },
          { id: 'check', label: 'Khi nào kiểm lại, đạt thì con số là bao nhiêu', rows: 2, ph: 'Sau … tuần, số lệnh vi phạm …', min: 20, number: true, novague: true, checks: [{ re: /(tuần|ngày|lệnh|tháng)/i, msg: 'Chưa có thời hạn hoặc số lệnh để kiểm lại.' }] }
        ],
        model: 'Lỗi đắt nhất: vào lệnh sau 23:00, 3 lệnh, −2,8R. Nếu bỏ nhóm này, tháng từ −1,4R thành +1,4R. Quy tắc mới: không mở lệnh từ 23:05 đến 06:55; tín hiệu trong khoảng đó thì bỏ. Kiểm lại sau 4 tuần: 0 lệnh vi phạm. Nhóm "ngoài vùng" để tháng sau, mỗi lần chỉ sửa một thứ. 22 lệnh chưa nói được hệ thống lãi hay lỗ.',
        self: ['Quy tắc sửa đúng nhóm tốn nhiều R nhất, không phải nhóm xảy ra nhiều lần nhất.', 'Người khác đọc nhật ký tháng sau sẽ đếm được số lần vi phạm.', 'Chỉ có một thay đổi.']
      }
    ]
  }
};
