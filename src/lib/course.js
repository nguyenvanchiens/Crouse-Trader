// Cấu trúc khóa học và các hàm tra cứu dùng chung. Nội dung từng bài tải riêng, xem content.js
import CURRICULUM from '../data/curriculum.js';
import META from 'virtual:lesson-meta';

export const C = CURRICULUM;
export const BRAND = 'Sổ Lệnh';
export const COURSE_TITLE = 'Giao dịch crypto có kỷ luật: Spot và Futures';

// Danh sách phẳng: mỗi bài kèm module và vị trí trong module
export const flat = [];
C.forEach(m => m.lessons.forEach((l, i) => flat.push({ ...l, track: m, index: i, pos: flat.length, meta: META.lessons[l.id] })));
const byId = new Map(flat.map(l => [l.id, l]));

export const lessonInfo = id => byId.get(id) || null;
export const lessonNum = l => { const x = typeof l === 'string' ? byId.get(l) : l; return x ? `${x.track.no}.${x.index + 1}` : '?'; };
// tab: 'bai-tap' | 'kiem-tra' | 'nguon' | 'ghi-chu'
export const lessonUrl = (id, tab) => `/bai-hoc/${encodeURIComponent(id)}${tab && tab !== 'bai-hoc' ? `?tab=${tab}` : ''}`;
export const projectUrl = id => `/du-an/${id}`;
export const moduleOf = id => C.find(m => m.id === id) || null;

export const duration = id => (META.lessons[id] ? META.lessons[id].min : 12);
export const trackMinutes = m => m.lessons.reduce((s, l) => s + duration(l.id), 0);
export const totalMinutes = () => C.reduce((s, m) => s + trackMinutes(m), 0);
export const totalQuiz = Object.values(META.lessons).reduce((s, d) => s + d.quiz, 0);
export const totalParts = Object.values(META.lessons).reduce((s, d) => s + (d.ex ? d.ex.parts.length : 0), 0);
export const totalSources = META.sources;

export function fmtMin(m) {
  const h = Math.floor(m / 60), r = Math.round(m % 60);
  return h ? `${h} giờ${r ? ` ${r} phút` : ''}` : `${r} phút`;
}

// Trong nội dung bài: "bài [[c6-b1]]" → liên kết "bài 3.1" luôn đúng số dù thứ tự học thay đổi
export function linkTokens(html) {
  return String(html).replace(/((?:bài|Bài)\s+)?\[\[(c\d-b\d+)\]\]/g, (_, w = '', id) => (byId.has(id) ? `<a href="${lessonUrl(id)}">${w}${lessonNum(id)}</a>` : `${w}?`));
}
export const plainTokens = s => String(s).replace(/\[\[(c\d-b\d+)\]\]/g, (_, id) => lessonNum(id));

export const ytThumb = id => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
export const ytEmbed = id => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&cc_load_policy=1`;
export const ytWatch = id => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
