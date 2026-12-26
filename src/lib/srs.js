// Ôn tập giãn cách kiểu hộp Leitner. Mỗi mục: { b: hộp, due, last, n: số lần ôn, x: số lần sai, at: ngày học }
const MIN = 60e3, DAY = 864e5;
// Khoảng chờ sau khi trả lời đúng, theo hộp mới: 1, 3, 7, 16, 35 ngày
export const GAPS = [10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
export const SOLID_BOX = 3; // đúng lại sau 1 ngày rồi sau 3 ngày

export function learnItem(old, ok, now = Date.now()) {
  if (old) return old; // đã có lịch ôn thì không reset khi làm lại bài
  return { b: ok ? 1 : 0, due: now + GAPS[ok ? 1 : 0], last: now, n: 0, x: ok ? 0 : 1, at: now };
}

export function reviewItem(it, ok, now = Date.now()) {
  // Trả lời đúng trước hạn không được lên hộp: phải để thời gian trôi thì mới gọi là nhớ
  const early = now < it.due;
  const b = ok ? (early ? it.b : Math.min(it.b + 1, GAPS.length - 1)) : Math.max(0, it.b - 2);
  const due = ok && early ? it.due : now + GAPS[b];
  return { ...it, b, due, last: now, n: it.n + 1, x: it.x + (ok ? 0 : 1) };
}

export const isDue = (it, now = Date.now()) => it.due <= now;

// Chọn mục cho một lượt ôn: đến hạn lâu nhất trước, rồi xen kẽ theo nhóm để không ôn dồn một chủ đề
export function pickDue(all, { limit = 10, now = Date.now(), groupOf = id => id.split('-')[0] } = {}) {
  const due = Object.entries(all).filter(([, it]) => isDue(it, now)).sort((a, b) => a[1].due - b[1].due).slice(0, limit * 3);
  const groups = new Map();
  for (const [id] of due) { const g = groupOf(id); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(id); }
  const out = [];
  while (out.length < limit && groups.size) for (const [g, ids] of groups) { out.push(ids.shift()); if (!ids.length) groups.delete(g); if (out.length >= limit) break; }
  return out;
}
export const dueCount = (all, now = Date.now()) => Object.values(all).filter(it => isDue(it, now)).length;
export const nextDue = all => Object.values(all).reduce((m, it) => Math.min(m, it.due), Infinity);
