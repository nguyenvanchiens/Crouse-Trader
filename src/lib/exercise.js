// Chấm bài tập. Hàm thuần, dùng chung cho giao diện và script kiểm tra dữ liệu.
// Định dạng bài tập: src/data/exercises/SCHEMA.md
import { readings } from './num.js';

export const KINDS = ['num', 'sort', 'order', 'pick', 'case', 'chart', 'write'];
export const CHART_TASKS = ['trend', 'flip', 'swing', 'zone', 'stop', 'decide'];

// Mức hỗ trợ giảm dần theo module: 3 = ví dụ mẫu + gợi ý mở sẵn nút; 2 = gợi ý khi bấm; 1 = gợi ý sau khi sai; 0 = chỉ phản hồi
export const supportOf = (moduleNo, part) => part.support ?? (moduleNo <= 2 ? 3 : moduleNo <= 4 ? 2 : moduleNo === 5 ? 1 : 0);

// So khớp số: mặc định sai lệch tối đa 1%; `tol` đổi tỷ lệ, `abs` cho sai lệch tuyệt đối
export function near(v, a, { tol = 0.01, abs = 0 } = {}) {
  return Math.abs(v - a) <= Math.max(Math.abs(a) * tol, abs, 1e-9);
}

export function checkAsk(ask, raw) {
  const vals = readings(raw);
  if (!vals.length) return { state: 'empty' };
  const opt = { tol: ask.tol, abs: ask.abs };
  if (vals.some(v => near(v, ask.ans, opt))) return { state: 'ok' };
  for (const [t, why] of ask.traps || []) {
    if (!Number.isFinite(t) || near(t, ask.ans, opt)) continue;
    if (vals.some(v => near(v, t, { tol: Math.min(ask.tol ?? 0.01, 0.01), abs: ask.abs ? ask.abs / 2 : 0 }))) return { state: 'trap', why };
  }
  const v = vals[0], a = ask.ans;
  if (a && near(-v, a, opt)) return { state: 'wrong', why: 'Độ lớn đúng nhưng sai dấu. Xem lại đây là lãi hay lỗ, trả hay nhận.' };
  for (const k of [100, 0.01]) if (a && near(v * k, a, opt)) return { state: 'wrong', why: 'Lệch đúng 100 lần: bạn đang nhầm giữa phần trăm và số thập phân (1% = 0,01).' };
  for (const k of [10, 0.1, 1000, 0.001]) if (a && near(v * k, a, opt)) return { state: 'wrong', why: `Lệch đúng ${k >= 1 ? k : 1 / k} lần: kiểm tra lại dấu thập phân hoặc số chữ số 0.` };
  return { state: 'wrong', why: Math.abs(v) > Math.abs(a) ? 'Con số này cao hơn kết quả đúng.' : 'Con số này thấp hơn kết quả đúng.' };
}

// Xếp thứ tự: đạt khi mọi ràng buộc "a trước b" đều đúng
export function checkOrder(part, ids) {
  const at = Object.fromEntries(ids.map((id, i) => [id, i]));
  return part.before.filter(([a, b]) => at[a] > at[b]).map(([a, b, why]) => ({ a, b, why }));
}

// Từ mơ hồ hay gặp khi viết quy tắc. Mỗi từ buộc người đọc phải tự đoán.
export const VAGUE = ['có vẻ', 'có lẽ', 'cảm thấy', 'cảm giác', 'khá', 'tương đối', 'mạnh', 'yếu', 'đẹp', 'xấu', 'tốt', 'rõ rệt', 'hợp lý', 'phù hợp', 'đủ sâu', 'đủ lớn', 'nhiều', 'hơi', 'tùy', 'tuỳ', 'linh hoạt', 'nếu cần', 'thỉnh thoảng', 'thường thường', 'chắc ăn'];
const wordRe = w => new RegExp(`(^|[^\\p{L}])${w}(?=$|[^\\p{L}])`, 'iu');
export const vagueWords = text => VAGUE.filter(w => wordRe(w).test(text || ''));

// Kiểm tra máy cho phần viết. Trả về danh sách lỗi cần sửa.
export function checkField(fd, text) {
  const t = (text || '').trim(), out = [];
  if (t.length < (fd.min ?? 1)) out.push(fd.min > 1 ? `Mới có ${t.length} ký tự, cần ít nhất ${fd.min}.` : 'Chưa điền.');
  if (!t) return out;
  if (fd.number && !/\d/.test(t)) out.push('Chưa có con số nào. Viết ngưỡng cụ thể để người khác kiểm tra được.');
  if (fd.novague) { const v = vagueWords(t); if (v.length) out.push(`Từ còn mơ hồ: ${v.map(x => `"${x}"`).join(', ')}. Thay bằng con số hoặc điều kiện đúng/sai.`); }
  for (const c of fd.checks || []) if (!c.re.test(t)) out.push(c.msg);
  return out;
}
export const checkWrite = (part, vals) => Object.fromEntries(part.fields.map(fd => [fd.id, checkField(fd, vals[fd.id])]));

// Tình huống nhiều bước: đạt khi không chọn phương án chí mạng và đúng đủ số bước
export function scoreCase(part, picks) {
  const good = part.steps.filter((s, i) => s.opts[picks[i]]?.good).length;
  const fatal = part.steps.some((s, i) => s.opts[picks[i]]?.fatal);
  return { good, fatal, pass: !fatal && good >= (part.need ?? part.steps.length) };
}

export const sortNeed = part => part.need ?? Math.ceil(part.items.length * 0.85);

// Tiêu chí đạt, hiện cho người học trước khi làm
export function passText(p) {
  switch (p.kind) {
    case 'num': return 'Điền đúng mọi ô (sai lệch cho phép khoảng 1%). Nếu đã xem lời giải, bạn làm lại với số khác.';
    case 'sort': return `Xếp đúng ít nhất ${sortNeed(p)}/${p.items.length} mục trong một lượt.`;
    case 'order': return 'Không bước nào đứng sai trước sau.';
    case 'pick': return `Chọn đúng cả ${p.items.filter(i => i.ok).length} dòng, không chọn thừa.`;
    case 'case': return `Đi hết ${p.steps.length} bước, chọn đúng ít nhất ${p.need ?? p.steps.length}, không chọn phương án làm mất tài khoản.`;
    case 'chart': return `Đúng ít nhất ${p.need}/${p.n} biểu đồ trong một lượt.`;
    case 'write': return 'Mỗi ô qua được phần kiểm tra tự động, rồi bạn tự chấm theo tiêu chí bên dưới.';
    default: return '';
  }
}

export const partId = (p, i) => p.id || `p${i}`;
