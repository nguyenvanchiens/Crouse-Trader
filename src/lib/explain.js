// Lời giải thích cho tình huống biểu đồ, viết từ chính các con số của tình huống đó.
import { RULES } from './market.js';
import { f } from './num.js';

export const LABEL = { 1: 'Tăng', '-1': 'Giảm', 0: 'Không rõ' };
export const DIR = { 1: 'Long', '-1': 'Short', 0: 'Đứng ngoài' };
export const WHY = {
  context: 'D1 không cho phép hướng nào', pullback: 'Nhịp hồi chưa đủ sâu', trigger: 'Chưa có nến kích hoạt',
  dist: 'Dừng lỗ quá xa', room: 'Không đủ 2R tới vật cản', ok: 'Đủ điều kiện'
};

export function trendText(s, side) {
  const hh = s.hh > 0 ? 'đỉnh sau cao hơn đỉnh trước' : 'đỉnh sau thấp hơn đỉnh trước';
  const hl = s.hl > 0 ? 'đáy sau cao hơn đáy trước' : 'đáy sau thấp hơn đáy trước';
  let t;
  if (s.label === 1) t = `Hai đỉnh gần nhất: ${hh}. Hai đáy gần nhất: ${hl}. Chưa có nến nào đóng dưới đáy gần nhất, nên nhãn là tăng.`;
  else if (s.label === -1) t = `Hai đỉnh gần nhất: ${hh}. Hai đáy gần nhất: ${hl}. Chưa có nến nào đóng trên đỉnh gần nhất, nên nhãn là giảm.`;
  else if (s.broken) t = s.raw === 1 ? 'Đỉnh và đáy đều cao dần, nhưng đã có nến đóng dưới đáy gần nhất. Cấu trúc tăng đã hỏng, nhãn là không rõ.' : 'Đỉnh và đáy đều thấp dần, nhưng đã có nến đóng trên đỉnh gần nhất. Cấu trúc giảm đã hỏng, nhãn là không rõ.';
  else t = `Hai tín hiệu trái nhau: ${hh}, còn ${hl}. Không đủ cho tăng, cũng không đủ cho giảm.`;
  if (side !== undefined && s.label && side !== s.label) t += ` Giá đóng lại nằm ${side > 0 ? 'trên' : 'dưới'} EMA 50, trái với nhãn, nên chưa được giao dịch.`;
  return t;
}

// Năm điều kiện của phòng luyện, theo thứ tự kiểm tra
export function checklist(m) {
  const { s, ctx } = m, up = s.dir === 1, c = s.checks;
  return [
    { ok: c.context, t: 'Bối cảnh D1', d: `${LABEL[ctx.s.label]}, giá đóng ${ctx.side > 0 ? 'trên' : 'dưới'} EMA 50. ${c.context ? `Được phép ${up ? 'long' : 'short'}.` : ctx.s.label ? 'Nhãn và EMA 50 trái nhau, không được giao dịch.' : 'Không có nhãn thì không có hướng để giao dịch.'}` },
    { ok: c.pullback, t: 'Nhịp hồi H4', d: `Sâu ${f(s.depth, 1)} ATR, cần ít nhất ${RULES.minDepth}.` },
    { ok: c.trigger, t: 'Nến kích hoạt', d: c.trigger ? `Nến cuối đóng ${up ? 'trên đỉnh' : 'dưới đáy'} nến trước.` : `Nến cuối chưa đóng ${up ? 'trên đỉnh' : 'dưới đáy'} nến trước. Chờ thêm nến.` },
    { ok: c.dist, t: 'Khoảng dừng lỗ', d: `${f(s.distAtr, 1)} ATR, tối đa ${RULES.maxDist}.` },
    { ok: c.room, t: 'Chỗ để chạy', d: `${f(Math.max(0, s.roomR), 1)}R tới ${up ? 'đỉnh' : 'đáy'} gần nhất, cần ít nhất ${RULES.minR}R.` }
  ];
}
