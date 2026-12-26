// Bài tập c5-b12 và c5-b13 (vốn nhỏ, lệnh lớn). Định dạng: SCHEMA.md
import { f, floorStep } from '../../lib/num.js';

const FEE = 0.0005, MAKER = 0.0002;

export default {
  'c5-b12': {
    goal: 'Lập trọn một lệnh futures cho tài khoản vài trăm USDT, và nhận ra lệnh nào sàn hoặc phí buộc bạn phải bỏ.',
    parts: [
      {
        kind: 'num', id: 'plan', title: 'Lập lệnh cho tài khoản nhỏ',
        make: r => {
          const cap = r.int(150, 500, 50), R = cap * 0.01, eth = r.bool(), long = r.bool(), dir = long ? 1 : -1, s = eth ? 'ETH' : 'SOL', step = eth ? 0.001 : 0.01;
          const p = eth ? r.int(1800, 3200, 10) : r.int(90, 180), A = eth ? r.int(20, 40, 10) : r.pick([1, 2]), k = r.pick([1.2, 1.4, 1.6, 1.8, 2]), g = +(k * A).toFixed(2), ext = +(p - dir * g).toFixed(2), buf = 0.3 * A, stop = +(ext - dir * buf).toFixed(2);
          const dist = Math.abs(p - stop), raw = R / (dist + (p + stop) * FEE), q = floorStep(raw, step), no = q * p, lev = r.pick([5, 8, 10]), safe = 1 / (3 * dist / p + 0.005);
          return {
            q: `Vốn ${f(cap)} USDT, rủi ro 1%. Nến H1 kích hoạt ${long ? 'long' : 'short'} ${s} đã đóng. Limit ${f(p)}, ${long ? 'đáy' : 'đỉnh'} nhịp ${f(ext)}, ATR(14) H1 = ${f(A)}, đệm 0,3 ATR. Phí tính 0,05% mỗi chiều, bước ${f(step, 3)} ${s}, MMR 0,5%. Thanh trượt ${lev}x.`,
            asks: [
              { id: 's', label: 'Giá dừng lỗ', unit: 'USDT', ans: stop, tol: 0.00005, traps: [[ext, 'Bạn quên vùng đệm 0,3 ATR.'], [ext + dir * buf, 'Đệm đặt nhầm phía. Dừng lỗ phải nằm ngoài nhịp kích hoạt.'], [ext - dir * A, 'Bạn cộng cả 1 ATR. Đệm chỉ là 0,3 ATR.']] },
              { id: 'q', label: 'Khối lượng', unit: s, ans: q, tol: 0.001, traps: [[floorStep(R / dist, step), 'Bạn quên phí hai chiều.'], [raw, 'Chưa làm tròn xuống theo bước.'], [floorStep(raw * lev, step), 'Bạn nhân thêm đòn bẩy. Khối lượng đến từ R, đòn bẩy không tham gia.'], [floorStep(cap * lev / p, step), 'Đây là khối lượng khi dùng hết vốn, không phải theo R.']] },
              { id: 'm', label: `Ký quỹ ở ${lev}x`, unit: 'USDT', ans: no / lev, tol: 0.005, traps: [[no, 'Đây là giá trị danh nghĩa. Chia cho đòn bẩy mới ra ký quỹ.'], [R, 'Đây là số tiền mất khi chạm dừng lỗ, không phải ký quỹ.']] },
              { id: 'l', label: 'Đòn bẩy an toàn tối đa theo công thức', unit: 'x', ans: safe, tol: 0.015, traps: [[p / dist, 'Ở mức này giá thanh lý nằm sát dừng lỗ. Thanh lý phải cách ít nhất 3 lần khoảng dừng lỗ.'], [1 / (3 * dist / p), 'Bạn quên cộng MMR 0,5%.']] }
            ],
            hints: ['Bắt đầu từ dừng lỗ. Đòn bẩy chỉ xuất hiện ở hai câu cuối.'],
            steps: [`Dừng lỗ: ${f(ext)} ${long ? '−' : '+'} 0,3 × ${f(A)} = ${f(stop)}; cách ${f(dist)} = ${f(dist / p * 100)}%`, `Khối lượng: ${f(R)} ÷ (${f(dist)} + ${f((p + stop) * FEE, 3)}) = ${f(raw, 5)} → ${f(q, 3)} ${s}`, `Danh nghĩa: ${f(q, 3)} × ${f(p)} = ${f(no)} USDT, trên mức tối thiểu ${eth ? 20 : 5} USDT; ký quỹ ${f(no)} ÷ ${lev} = ${f(no / lev)} USDT`, `Đòn bẩy an toàn: 1 ÷ (3 × ${f(dist / p * 100)}% + 0,5%) = ${f(safe, 1)}x. ${lev}x ${lev <= safe ? 'đạt' : 'vượt mức an toàn, phải hạ xuống'}, và trần của khóa là 10x.`]
          };
        }
      },
      {
        kind: 'num', id: 'min', title: 'Sàn có cho đặt lệnh BTC này không',
        make: r => {
          const p = r.bool() ? r.int(38000, 49500, 500) : r.int(50500, 95000, 500), n = Math.ceil(50 / (p * 0.001)), no = n * 0.001 * p, R = r.pick([1, 1.5, 2, 2.5, 3]), M = r.pick([10, 15, 20]), L = r.pick([10, 20, 25]), sl = r.pick([0.8, 1.2, 1.5, 2.5]), risk = M * L * sl / 100;
          return {
            q: `BTC giá ${f(p)}. Bước 0,001 BTC, giá trị lệnh tối thiểu 50 USDT. R của bạn là ${f(R)} USDT. Một người bạn khoe đang vào lệnh "${M} USDT, ${L}x, dừng lỗ ${f(sl)}%".`,
            asks: [
              { id: 'n', label: 'Giá trị lệnh BTC nhỏ nhất đặt được', unit: 'USDT', ans: no, tol: 0.003, traps: [[50, 'Còn một điều kiện nữa: khối lượng phải là bội số của 0,001 BTC.'], n > 1 ? [p * 0.001, `0,001 BTC chỉ có ${f(p * 0.001, 1)} USDT, dưới 50 nên sàn từ chối.`] : [p * 0.002, '0,001 BTC đã trên 50 USDT, không cần 0,002.']] },
              { id: 'x', label: 'Dừng lỗ xa nhất cho phép, chưa tính phí', unit: '%', ans: R / no * 100, tol: 0.01, traps: [[R / 50 * 100, 'Bạn chia cho 50. Phải chia cho lệnh nhỏ nhất thật sự đặt được.'], [R / no, 'Đổi ra % thì nhân 100.']] },
              { id: 'r', label: 'Số tiền người bạn kia mất khi chạm dừng lỗ, chưa tính phí', unit: 'USDT', ans: risk, tol: 0.005, traps: [[M * sl / 100, 'Bạn quên nhân đòn bẩy: % dừng lỗ tính trên giá trị danh nghĩa.'], [M, 'Mất hết ký quỹ là khi bị thanh lý. Ở đây có dừng lỗ.'], [M * L, 'Đây là giá trị danh nghĩa.']] }
            ],
            hints: ['0,001 BTC đáng giá bao nhiêu USDT?'],
            steps: [`0,001 BTC = ${f(p * 0.001, 1)} USDT ${n > 1 ? '< 50, phải lên 0,002 BTC' : '≥ 50, đặt được'} → ${f(no, 1)} USDT`, `Dừng lỗ xa nhất: ${f(R)} ÷ ${f(no, 1)} = ${f(R / no * 100)}%. Trừ thêm khoảng 0,1% phí.`, `Lệnh của người bạn: ${M} × ${L} × ${f(sl)}% = ${f(risk)} USDT. Muốn số này là 1% vốn thì phải có ${f(risk * 100, 0)} USDT.`]
          };
        }
      },
      {
        kind: 'sort', id: 'gate', title: 'Đặt được hay phải bỏ', q: 'Vốn 200 USDT, R = 2 USDT. BTC giá 49.000 nên lệnh nhỏ nhất 98 USDT; ETH 20 USDT; SOL 5 USDT. Dùng cả quy tắc của các bài trước.', need: 7,
        groups: [['go', 'Đặt được'], ['skip', 'Phải bỏ']],
        items: [
          { t: 'Long ETH, dừng lỗ cấu trúc 1,6%, vật cản cách 2,4R, nến H1 đã đóng', g: 'go', why: 'Danh nghĩa khoảng 118 USDT, trên 20. Phí khoảng 6% R.' },
          { t: 'Long BTC, dừng lỗ cấu trúc 1,4%, vật cản cách 2,1R, nến H1 đã đóng', g: 'go', why: '0,002 BTC mất khoảng 98 × 1,5% = 1,47 USDT cả phí, dưới R.' },
          { t: 'Long BTC, dừng lỗ cấu trúc 2,6%, vật cản cách 3R, nến H1 đã đóng', g: 'skip', why: 'Lệnh nhỏ nhất đã mất 98 × 2,7% ≈ 2,6 USDT, tức 1,3R. Không nâng R, không bóp dừng lỗ.' },
          { t: 'Long ETH theo M15, market hai chiều, dừng lỗ 0,35%, vật cản cách 2,5R', g: 'skip', why: 'Phí 0,10% ÷ 0,35% ≈ 29% R, vượt mức 15%.' },
          { t: 'Short SOL, dừng lỗ cấu trúc 2,2%, hỗ trợ gần nhất cách 1,6R', g: 'skip', why: 'Lệnh tối thiểu không phải vấn đề. Vấn đề là chưa đủ 2R tới vật cản.' },
          { t: 'Short SOL, dừng lỗ cấu trúc 1,9%, hỗ trợ cách 2,2R, D1 giảm, dưới EMA 50', g: 'go', why: 'Danh nghĩa khoảng 100 USDT, đủ mọi điều kiện.' },
          { t: 'Long ETH, dừng lỗ 1,8%, vật cản cách 2,6R, funding +0,06% mỗi 8 giờ', g: 'skip', why: 'Funding từ 0,05% trở lên thì không mở long mới.' },
          { t: 'Long SOL, dừng lỗ 2%, vật cản cách 2,3R, đang giữ sẵn hai lệnh khác', g: 'skip', why: 'Tối đa 2 lệnh mở. Lệnh thứ ba phải chờ.' }
        ]
      }
    ]
  },

  'c5-b13': {
    goal: 'Chia một lệnh ra nhiều mức mà tổng rủi ro vẫn đúng 1R, tính trần theo thanh khoản, và xử lý các lệnh kéo nhau.',
    parts: [
      {
        kind: 'num', id: 'ladder', title: 'Chia ba mức limit, một dừng lỗ chung',
        make: r => {
          const cap = r.int(12000, 40000, 2000), rk = r.pick([0.25, 0.5]), R = cap * rk / 100, long = r.bool(), dir = long ? 1 : -1, e1 = r.int(1900, 3200, 20), gap = r.int(20, 40, 5), last = r.int(35, 60, 5), e = [0, 1, 2].map(i => e1 - dir * gap * i), stop = e[2] - dir * last;
          const d = e.map(x => Math.abs(x - stop)), sum = d[0] + d[1] + d[2], fee = e.reduce((a, x) => a + x * MAKER + stop * FEE, 0), raw = R / (sum + fee), q = floorStep(raw, 0.001), first = q * (d[0] + e1 * MAKER + stop * FEE), rr = r.pick([1.6, 1.8, 2.1, 2.4, 2.8]), tp = Math.round(e1 + dir * rr * d[0]), real = Math.abs(tp - e1) / d[0];
          return {
            q: `Vốn ${f(cap)} USDT, rủi ro ${f(rk)}%. ${long ? 'Long' : 'Short'} ETH bằng ba limit ${e.map(x => f(x)).join(' / ')}, khối lượng bằng nhau, dừng lỗ chung ${f(stop)}. Vật cản gần nhất ${f(tp)}. Phí vào 0,02% (limit), ra ở dừng lỗ 0,05%. Bước 0,001 ETH.`,
            asks: [
              { id: 'q', label: 'Khối lượng mỗi mức', unit: 'ETH', ans: q, tol: 0.0015, traps: [[floorStep(R / (sum / 3), 0.001), 'Bạn chia cho khoảng cách trung bình rồi dùng cho mỗi mức. Khớp đủ ba mức sẽ mất khoảng 3R.'], [floorStep(R / sum, 0.001), 'Bạn quên phí.'], [floorStep(R / d[0] / 3, 0.001), 'Bạn tính như cả ba phần đều vào ở mức đầu. Lệnh nhỏ hơn mức cho phép.'], [floorStep(raw * 3, 0.001), 'Đây là tổng ba mức. Câu hỏi là mỗi mức.']] },
              { id: 'f', label: 'Số tiền mất nếu chỉ khớp mức đầu rồi chạm dừng lỗ', unit: 'USDT', ans: first, tol: 0.01, traps: [[R, 'Đủ 1R chỉ khi khớp cả ba mức.'], [R / 3, 'Mức đầu cách dừng lỗ xa nhất nên mất hơn một phần ba.'], [q * d[0], 'Bạn chưa tính phí.']] },
              { id: 'r', label: 'R:R tới vật cản nếu chỉ khớp mức đầu', unit: 'R', ans: real, abs: 0.03, traps: [[Math.abs(tp - e[1]) / d[1], 'Đây là R:R theo giá trung bình khi khớp đủ. Mức đầu có giá xấu hơn.'], [Math.abs(tp - e[2]) / d[2], 'Đây là R:R của mức cuối, mức có giá đẹp nhất.']] }
            ],
            hints: ['Cộng khoảng cách từ từng mức tới dừng lỗ.'],
            steps: [`Khoảng cách: ${d.join(' + ')} = ${sum}; phí ba mức ≈ ${f(fee)}`, `Khối lượng mỗi mức: ${f(R)} ÷ (${sum} + ${f(fee)}) = ${f(raw, 4)} → ${f(q, 3)} ETH`, `Chỉ khớp mức đầu: ${f(q, 3)} × (${d[0]} + ${f(e1 * MAKER + stop * FEE)}) = ${f(first)} USDT ≈ ${f(first / R)}R`, `R:R mức đầu: ${f(Math.abs(tp - e1))} ÷ ${d[0]} = ${f(real)}R. ${real >= 2 ? 'Đạt 2R ngay cả khi chỉ khớp mức đầu.' : 'Dưới 2R: bỏ mức đầu hoặc bỏ lệnh, dù R:R trung bình trông ổn.'}`]
          };
        }
      },
      {
        kind: 'num', id: 'depth', title: 'Trần theo thanh khoản',
        make: r => {
          const D = r.int(40000, 200000, 10000), cap = r.int(10000, 40000, 5000), rk = r.pick([0.25, 0.5]), R = cap * rk / 100, sl = r.pick([1.5, 2, 2.5, 3, 4]), no = R / ((sl + 0.1) / 100), top = D * 0.05, use = Math.min(no, top);
          const traps = no > top ? [[no, 'Danh nghĩa theo R vượt trần thanh khoản. Phải lấy số nhỏ hơn.']] : [[top, 'Trần thanh khoản lớn hơn mức R cho phép. Phải lấy số nhỏ hơn.']];
          return {
            q: `Một altcoin có khoảng ${f(D)} USDT trong 0,1% quanh giá, lúc bình thường. Vốn ${f(cap)} USDT, rủi ro ${f(rk)}%, dừng lỗ ${f(sl)}%, phí hai chiều 0,10%. Bạn định vào bằng market, dừng lỗ stop-market.`,
            asks: [
              { id: 'n', label: 'Giá trị danh nghĩa theo R', unit: 'USDT', ans: no, tol: 0.01, traps: [[R / (sl / 100), 'Bạn quên phí 0,10%.'], [R, 'Đây là số tiền chấp nhận mất, không phải giá trị lệnh.'], [R * sl / 100, 'Bạn nhân thay vì chia cho % dừng lỗ.']] },
              { id: 't', label: 'Trần 5% thanh khoản quanh giờ CPI', unit: 'USDT', ans: top / 2, tol: 0.005, traps: [[top, 'Đây là trần lúc bình thường. Quanh giờ tin giảm một nửa.'], [D / 2, 'Bạn mới chia đôi thanh khoản, chưa lấy 5%.']] },
              { id: 'u', label: 'Giá trị lớn nhất được vào lúc bình thường', unit: 'USDT', ans: use, tol: 0.01, traps: [...traps, [D, 'Ăn hết thanh khoản này là trượt giá cả 0,1% hoặc hơn.']] }
            ],
            hints: ['Có hai giới hạn. Giới hạn nào nhỏ hơn thì thắng.'],
            steps: [`Theo R: ${f(R)} ÷ ${f(sl + 0.1)}% = ${f(no, 0)} USDT`, `Trần bình thường: 5% × ${f(D)} = ${f(top, 0)}; quanh tin: ${f(top / 2, 0)} USDT`, `Lấy số nhỏ hơn: ${f(use, 0)} USDT. ${no > top ? `Lệnh chỉ còn khoảng ${f(top / no)}R, hoặc đổi sang cặp dày hơn.` : 'Lệnh này nằm trong trần.'}`]
          };
        }
      },
      {
        kind: 'case', id: 'corr', title: 'Nhiều tín hiệu cùng một hướng', intro: 'Vốn 5.000 USDT, rủi ro 1%, R = 50 USDT. Bạn đang giữ long BTC với rủi ro 1R.',
        steps: [
          { s: 'ETH cho tín hiệu long đủ mọi điều kiện, dừng lỗ cách 2%. Bạn vào thế nào?', opts: [
            { t: 'Vào 1R, vì tổng rủi ro mở vừa đúng giới hạn 2R', why: 'Đúng giới hạn chung nhưng vượt giới hạn nhóm: BTC và ETH cùng chiều tính chung, tối đa 1,5R ở cấp vừa.' },
            { t: 'Vào 0,5R, danh nghĩa khoảng 1.190 USDT', good: true, why: '25 ÷ (2% + 0,1%) ≈ 1.190 USDT. Nhóm cùng chiều đúng 1,5R.' },
            { t: 'Vào 0,5R, danh nghĩa khoảng 2.380 USDT', why: '2.380 USDT là mức của 1R. Với 0,5R phải lấy 25 USDT chia cho 2,1%.' }] },
          { s: 'Hai lệnh đang mở. SOL cũng cho tín hiệu long, trông rõ hơn ETH.', opts: [
            { t: 'Vào SOL 0,25R, vì tổng vẫn dưới giới hạn 2R', why: 'Lệnh thứ ba. Giới hạn là 2 lệnh mở, và nhóm cùng chiều đã ở 1,5R.' },
            { t: 'Short SOL 0,5R để bù cho hai lệnh long', why: 'Không có tín hiệu short, và vẫn là lệnh thứ ba.' },
            { t: 'Không vào, ghi lại tín hiệu, chờ một lệnh đóng', good: true, why: 'Ghi lại để sau này biết tín hiệu bị bỏ cho kết quả ra sao.' }] },
          { s: 'Đêm đó thị trường sập. Cả hai lệnh dính dừng lỗ, trượt giá làm mất 1,7R. Sáng ra, cùng ngày giao dịch, BTC có tín hiệu short đẹp.', opts: [
            { t: 'Vào short 1R, vì đây là hướng đúng của thị trường', why: 'Đã thua hai lệnh liên tiếp, và 1,7R + 1R vượt giới hạn 2R của ngày.' },
            { t: 'Vào short 0,3R cho vừa đủ giới hạn 2R trong ngày', why: 'Vừa số R, nhưng quy tắc hai lệnh thua liên tiếp đã bắt dừng cả ngày.' },
            { t: 'Nghỉ hết ngày, ghi nhật ký cả phần trượt giá 0,2R', good: true, why: 'Chạm quy tắc hai lệnh thua liên tiếp. Phần trượt giá cho biết R thật của bạn khi thị trường hoảng loạn.' }] },
          { s: 'Một năm sau vốn lên 12.000 USDT. Bạn chỉnh quy tắc nào?', opts: [
            { t: 'Giữ 1% mỗi lệnh, vì quy tắc này đã đưa bạn tới đây', why: 'Từ 10.000 USDT, khóa hạ về 0,25–0,5%. Một chuỗi thua ở mức này khó gây dựng lại.' },
            { t: 'Hạ về 0,25–0,5% mỗi lệnh, nhóm cùng chiều tối đa 1R', good: true, why: 'Đúng cấp lớn. Số lệnh mở vẫn 2, vẫn đo bằng R.' },
            { t: 'Hạ về 0,5%, nhưng cho mở 4 lệnh để đa dạng hóa', why: 'Bốn lệnh cùng chiều trên coin lớn gần như một lệnh. Giới hạn 2 lệnh áp dụng cho mọi cấp.' }] }
        ], need: 4
      }
    ]
  }
};
