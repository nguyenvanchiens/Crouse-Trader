// Đọc và viết số theo kiểu Việt Nam (dấu chấm ngăn nghìn, dấu phẩy thập phân), vẫn hiểu kiểu quốc tế.

// Mọi cách hiểu hợp lý của chuỗi người học gõ, cách ưu tiên đứng đầu.
// "80.000" → [80000, 80]; "0.125" → [0.125]; "1.718,4" → [1718.4]; "80,000" → [80, 80000]
export function readings(raw) {
  let s = String(raw ?? '').trim().replace(/−|–/g, '-').replace(/[\s_]/g, '').replace(/[^\d.,+-]/g, '');
  const neg = s.startsWith('-');
  s = s.replace(/[+-]/g, '');
  if (!/\d/.test(s)) return [];
  const out = [];
  const add = t => { const n = Number(t); if (Number.isFinite(n) && !out.includes(n)) out.push(n); };
  const dot = s.includes('.'), comma = s.includes(',');
  const grouped = sep => new RegExp(`^[1-9]\\d{0,2}(\\${sep}\\d{3})+$`).test(s);
  if (dot && comma) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) add(s.replace(/\./g, '').replace(',', '.'));
    else add(s.replace(/,/g, ''));
  } else if (dot) {
    if (grouped('.')) { add(s.replace(/\./g, '')); if (s.split('.').length === 2) add(s); }
    else if (s.split('.').length === 2) add(s);
  } else if (comma) {
    if (s.split(',').length === 2) add(s.replace(',', '.'));
    if (grouped(',')) add(s.replace(/,/g, ''));
  } else add(s);
  return neg ? out.map(n => -n) : out;
}

// Một giá trị duy nhất cho công cụ tính và nhật ký
export function num(v) {
  if (typeof v === 'number') return v;
  const r = readings(v);
  return r.length ? r[0] : NaN;
}

// Viết số: tối đa d chữ số thập phân, bỏ số 0 thừa
export const f = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString('vi-VN', { maximumFractionDigits: d, minimumFractionDigits: 0 }).replace(/^-/, '−') : '—');
export const pct = (n, d = 2) => (Number.isFinite(n) ? `${f(n, d)}%` : '—');
export const sign = (n, d = 2) => (Number.isFinite(n) ? `${n > 0 ? '+' : ''}${f(n, d)}` : '—');
export const rFmt = (n, d = 2) => (Number.isFinite(n) ? `${sign(n, d)}R` : '—');

// Số chữ số thập phân hợp lý để hiển thị một mức giá
export const priceDigits = p => { const a = Math.abs(p); return a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : a >= 1 ? 3 : 5; };
export const price = p => f(p, priceDigits(p));
// Làm tròn xuống theo bước khối lượng của sàn (không cho sai số dấu phẩy động đẩy xuống thêm một bước)
export const floorStep = (x, step) => Number((Math.floor(x / step + 1e-9) * step).toFixed(10));
