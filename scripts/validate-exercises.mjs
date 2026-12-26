// Kiểm tra bài tập: mỗi bài phải có bài tập, mỗi đề sinh số chạy thử 300 lần, trap không trùng đáp án, đề nào cũng giải được.
// Chạy: npm run validate   hoặc   node scripts/validate-exercises.mjs c1 c2 (chỉ xem vài chương)
import CURRICULUM from '../src/data/curriculum.js';
import { loadDir } from './lesson-meta.mjs';
import { KINDS, CHART_TASKS, checkAsk, near } from '../src/lib/exercise.js';
import { rng } from '../src/lib/rng.js';
import PROJECTS from '../src/data/projects.js';

const only = process.argv.slice(2);
const X = await loadDir('exercises');
const ids = CURRICULUM.flatMap(m => m.lessons.map(l => l.id)), errors = [], count = {};
let parts = 0;
const text = s => typeof s === 'string' && s.trim().length > 0;

for (const id of [...ids, ...[...CURRICULUM.map(m => m.id), 'ho-so'].map(k => `du-an/${k}`)]) {
  if (only.length && !only.some(o => id.startsWith(o))) continue;
  const pj = id.startsWith('du-an/') ? PROJECTS[id.slice(6)] : null;
  const e = pj ? { ...pj, goal: pj.out } : X[id]?.v, bad = m => errors.push(`${id}: ${m}`);
  if (!e) { bad('chưa có bài tập hoặc dự án'); continue; }
  if (!text(e.goal)) bad('thiếu goal');
  if (!(e.parts?.length >= (pj?.custom ? 0 : 1) && e.parts.length <= (pj ? 5 : 4))) bad('sai số phần');
  const seen = new Set();
  for (const p of e.parts || []) {
    parts++; count[p.kind] = (count[p.kind] || 0) + 1;
    const err = m => bad(`[${p.id}] ${m}`);
    if (!KINDS.includes(p.kind)) { err(`kind lạ "${p.kind}"`); continue; }
    if (!text(p.id) || seen.has(p.id)) err('id thiếu hoặc trùng');
    seen.add(p.id);
    if (!text(p.title)) err('thiếu title');
    if (p.kind === 'num') {
      for (let s = 1; s <= 300; s++) {
        let d; try { d = p.make(rng(s)); } catch (x) { err(`make lỗi ở hạt ${s}: ${x.message}`); break; }
        const all = JSON.stringify(d);
        const issues = [];
        if (!text(d.q)) issues.push('thiếu q');
        if (/NaN|undefined|Infinity|—(?=\s*(USDT|BTC|%))/.test(all)) issues.push('có NaN/undefined trong đề');
        if (!(d.steps?.length)) issues.push('thiếu steps');
        if (!(d.hints?.length)) issues.push('thiếu hints');
        const idset = new Set();
        for (const a of d.asks || []) {
          if (!text(a.id) || idset.has(a.id)) issues.push('ask.id thiếu hoặc trùng'); idset.add(a.id);
          if (!Number.isFinite(a.ans)) { issues.push(`ans không phải số (${a.id})`); continue; }
          for (const str of [String(a.ans).replace('.', ','), String(a.ans)]) if (!/e/.test(str) && checkAsk(a, str).state !== 'ok') issues.push(`đáp án ${str} không được chấm đúng (${a.id})`);
          for (const [v, why] of a.traps || []) if (!text(why)) issues.push(`trap thiếu lời giải thích (${a.id})`);
          if ((a.traps || []).length && a.traps.every(([v]) => !Number.isFinite(v) || near(v, a.ans, a))) issues.push(`mọi trap trùng đáp án (${a.id})`);
        }
        if (!d.asks?.length) issues.push('thiếu asks');
        if (issues.length) { err(`hạt ${s}: ${[...new Set(issues)].join('; ')}`); break; }
      }
      const d = p.make(rng(1)); if (!d.asks.some(a => a.traps?.length)) err('chưa có trap nào');
    }
    if (p.kind === 'sort') {
      const g = new Set((p.groups || []).map(x => x[0]));
      if (!(p.items?.length >= 5)) err('cần ít nhất 5 mục');
      for (const i of p.items || []) { if (!g.has(i.g)) err(`nhóm lạ "${i.g}"`); if (!text(i.t) || !text(i.why)) err(`mục "${i.t}" thiếu why`); }
      for (const k of g) if (!p.items.some(i => i.g === k)) err(`nhóm "${k}" không có mục nào`);
    }
    if (p.kind === 'order') {
      const s = new Set(p.items.map(i => i.id));
      const start = p.items.map(i => i.id); // thứ tự trong dữ liệu phải là một đáp án đúng
      for (const [a, b, why] of p.before || []) { if (!s.has(a) || !s.has(b)) err(`ràng buộc trỏ tới id lạ ${a}/${b}`); if (!text(why)) err(`ràng buộc ${a}→${b} thiếu lý do`); if (start.indexOf(a) > start.indexOf(b)) err(`thứ tự mẫu vi phạm ${a}→${b}`); }
      if (!(p.before?.length >= 3)) err('cần ít nhất 3 ràng buộc');
    }
    if (p.kind === 'pick') {
      if (!(p.items?.length >= 5)) err('cần ít nhất 5 dòng');
      const n = p.items.filter(i => i.ok).length;
      if (!n || n === p.items.length) err('phải có cả dòng chọn và không chọn');
      if (p.items.some(i => !text(i.why))) err('có dòng thiếu why');
    }
    if (p.kind === 'case') {
      if (!(p.steps?.length >= 2)) err('cần ít nhất 2 bước');
      p.steps?.forEach((s, i) => { if (!(s.opts?.length >= 3)) err(`bước ${i + 1} cần ≥3 lựa chọn`); if (!s.opts?.some(o => o.good)) err(`bước ${i + 1} không có lựa chọn đúng`); if (s.opts?.some(o => !text(o.why))) err(`bước ${i + 1} thiếu why`); });
    }
    if (p.kind === 'chart' && (!CHART_TASKS.includes(p.task) || !(p.need <= p.n))) err('task hoặc n/need sai');
    if (p.kind === 'write') { if (!p.fields?.length || !text(p.model) || !p.self?.length) err('cần fields, model, self'); }
  }
  for (const m of JSON.stringify(e).matchAll(/\[\[([^\]]*)\]\]/g)) if (!ids.includes(m[1])) bad(`token lạ [[${m[1]}]]`);
}
console.log(`Bài tập: ${parts} phần`, JSON.stringify(count));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
