// Kiểm tra dữ liệu bài học: đủ bài, đúng loại block, tên hình/công cụ hợp lệ, quiz xáo được, token bài tồn tại.
// Chạy: npm run validate
import CURRICULUM from '../src/data/curriculum.js';
import GLOSSARY from '../src/data/glossary.js';
import { loadDir } from './lesson-meta.mjs';

const L = await loadDir('lessons');
const TYPES = ['h', 'p', 'list', 'callout', 'example', 'analogy', 'table', 'steps', 'formula', 'calc', 'scenario', 'figure', 'tool', 'checklist', 'quote', 'more'];
const FIGURES = ['candle-anatomy', 'candle-patterns', 'trend-structure', 'support-resistance', 'breakout-retest', 'false-breakout', 'range-market', 'order-book', 'volume-breakout', 'moving-averages', 'rsi-divergence', 'macd', 'fibonacci', 'head-shoulders', 'multi-timeframe', 'trade-plan', 'leverage-liquidation', 'funding-mechanism', 'drawdown-recovery', 'equity-curves', 'dca', 'market-cycle', 'emotion-cycle'];
const TOOLS = ['position-size', 'order-plan', 'liquidation', 'rr', 'expectancy', 'drawdown', 'dca', 'funding'];
const errors = [], ids = new Set(CURRICULUM.flatMap(m => m.lessons.map(l => l.id)));
let quiz = 0, minutes = 0, words = 0;

function blocks(id, list, keys) {
  list.forEach((b, i) => {
    if (!TYPES.includes(b.type)) errors.push(`${id}: block ${i} có type lạ "${b.type}"`);
    if (b.type === 'figure' && !FIGURES.includes(b.name)) errors.push(`${id}: hình không tồn tại "${b.name}"`);
    if (b.type === 'tool' && !TOOLS.includes(b.name)) errors.push(`${id}: công cụ không tồn tại "${b.name}"`);
    if (b.type === 'checklist') { if (b.key === undefined || keys.has(b.key)) errors.push(`${id}: checklist cần key riêng, không đổi về sau`); keys.add(b.key); }
    if (b.type === 'more') { if (!b.title) errors.push(`${id}: block more thiếu title`); blocks(id, b.blocks || [], keys); }
  });
}
for (const id of ids) {
  const d = L[id]?.v;
  if (!d) { errors.push(`${id}: thiếu nội dung`); continue; }
  minutes += d.duration || 0; quiz += (d.quiz || []).length;
  const raw = JSON.stringify(d);
  words += JSON.stringify(d.blocks).split(/\s+/).length;
  if (!d.summary) errors.push(`${id}: thiếu summary`);
  if (!(d.sources || []).length) errors.push(`${id}: thiếu nguồn`);
  blocks(id, d.blocks || [], new Set());
  if ((d.quiz || []).length !== 4) errors.push(`${id}: cần đúng 4 câu quiz`);
  (d.quiz || []).forEach((q, i) => {
    const at = `${id} câu ${i + 1}`;
    if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) errors.push(`${at}: đáp án không hợp lệ`);
    if (new Set(q.options).size !== q.options.length) errors.push(`${at}: lựa chọn trùng nhau`);
    if (!q.explain) errors.push(`${at}: thiếu giải thích`);
    if (/(lựa chọn|đáp án|câu|phương án)\s+[A-D]\b|(^|[.;]\s+)[A-D] (là|sai|đúng|quên|lấy|tính)/i.test(q.explain) && !/[A-D] và [A-D]/.test(q.q)) errors.push(`${at}: giải thích nhắc chữ cái lựa chọn, sẽ sai khi xáo`);
    if (/^(Cả|Tất cả) (hai|ba|bốn|các) (đáp án|lựa chọn|câu)/i.test(q.options.join('\n'))) errors.push(`${at}: lựa chọn "tất cả" sẽ sai khi xáo`);
  });
  for (const m of raw.matchAll(/\[\[([a-z][\w-]{0,9})\]\]/g)) if (!ids.has(m[1])) errors.push(`${id}: token [[${m[1]}]] trỏ tới bài không tồn tại`);
  for (const m of raw.matchAll(/.{12}\b[bB]ài \d\.\d+.{6}/g)) errors.push(`${id}: số bài gõ cứng, dùng [[cX-bY]]: "${m[0]}"`);
  for (const m of raw.matchAll(/.{8}<(?!\/?(strong|em|code|sup|sub|a|br|b|i|u)\b)[a-zA-Z\/][^>]{0,20}/g)) errors.push(`${id}: dấu < chưa viết &lt; "${m[0]}"`);
}
for (const k of Object.keys(L)) if (!ids.has(k)) errors.push(`${k}: có nội dung nhưng không có trong curriculum.js`);
for (const g of GLOSSARY) if (g.lesson && !ids.has(g.lesson)) errors.push(`Thuật ngữ "${g.term}" trỏ tới bài không tồn tại ${g.lesson}`);

console.log(`Bài học: ${ids.size} bài, ${quiz} câu hỏi, ${GLOSSARY.length} thuật ngữ, khoảng ${words} từ, ${minutes} phút đọc`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
