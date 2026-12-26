// Tiến độ học. Một bài chỉ "đạt" khi có bằng chứng: kiểm tra đúng từ 75% và mọi phần bài tập đều qua.
import { C, flat, lessonInfo, lessonUrl, lessonNum, projectUrl } from './course.js';
import { getVersion, learner, read, write } from './store.js';
import { learnItem, reviewItem, isDue, nextDue, SOLID_BOX } from './srs.js';

export const QUIZ_PASS = 0.75;
const touchLearner = () => { if (!learner.isEnrolled()) learner.enroll(''); };

// ---------- Ghi nhận ----------
export const last = { get: () => read('last', null), set: id => { if (read('last', null) !== id) write('last', id, { silent: true }); } };
export function markRead(id) {
  const r = read('read', {});
  if (!r[id]) { touchLearner(); write('read', { ...r, [id]: Date.now() }); }
}

const ratio = q => (q ? Math.max(q.best ?? 0, q.total ? q.score / q.total : 0) : 0);
export function saveQuiz(id, results) {
  touchLearner();
  const all = read('quiz', {}), old = all[id], score = results.filter(Boolean).length, total = results.length;
  write('quiz', { ...all, [id]: { score, total, best: Math.max(ratio(old), score / total), at: Date.now(), n: (old?.n || (old ? 1 : 0)) + 1 } }, { silent: true });
  // Mỗi bài đưa 2 câu vào lịch ôn: ưu tiên câu làm sai ở lần đầu
  const order = results.map((ok, i) => [i, ok]).sort((a, b) => a[1] - b[1]).slice(0, 2);
  addReviews(order.map(([i, ok]) => [`${id}:q:${i}`, ok]));
}
export function savePart(id, partId, { ok, seen = false, review = false }) {
  touchLearner();
  const all = read('ex', {}), e = all[id] || { p: {} }, p = e.p[partId] || { ok: 0, n: 0 };
  write('ex', { ...all, [id]: { ...e, p: { ...e.p, [partId]: { ...p, n: p.n + 1, ok: p.ok || (ok ? Date.now() : 0), ...(seen ? { seen: 1 } : {}) } } } }, { silent: true });
  if (ok && review) addReviews([[`${id}:x:${partId}`, p.n === 0]]); else write('ex', read('ex', {}));
}
// Bài viết đang làm dở của phần "write"
export const partDraft = (id, partId) => read('ex', {})[id]?.w?.[partId] || null;
export function savePartDraft(id, partId, d) {
  const all = read('ex', {}), e = all[id] || { p: {} };
  write('ex', { ...all, [id]: { ...e, w: { ...e.w, [partId]: d } } }, { silent: true });
}
export const partState = (id, partId) => read('ex', {})[id]?.p?.[partId] || null;

// ---------- Ôn tập giãn cách ----------
export const reviews = () => read('srs', {});
function addReviews(list) {
  const all = { ...reviews() };
  for (const [k, ok] of list) all[k] = learnItem(all[k], ok);
  write('srs', all);
}
export function answerReview(key, ok) {
  const all = reviews();
  if (all[key]) write('srs', { ...all, [key]: reviewItem(all[key], ok) });
}
export const dueNow = () => Object.values(reviews()).filter(it => isDue(it)).length;
export const nextDueAt = () => nextDue(reviews());

// ---------- Trạng thái suy ra ----------
let snap = { v: -1 };
function snapshot() {
  const v = getVersion();
  if (snap.v === v && Date.now() - snap.at < 60e3) return snap;
  const quiz = read('quiz', {}), ex = read('ex', {}), rd = read('read', {}), old = read('done', {}), srs = reviews();
  const items = {};
  for (const [k, it] of Object.entries(srs)) (items[k.split(':')[0]] ||= []).push(it);
  const st = {};
  for (const l of flat) {
    const { meta } = l, parts = meta.ex ? meta.ex.parts : [], done = parts.filter(p => ex[l.id]?.p?.[p.id]?.ok).length;
    const quizOk = !meta.quiz || ratio(quiz[l.id]) >= QUIZ_PASS, exOk = done === parts.length, passed = quizOk && exOk;
    const its = items[l.id] || [];
    const seen = !!(rd[l.id] || old[l.id] || done || quiz[l.id]);
    st[l.id] = {
      passed, quizOk, exOk, exDone: done, exTotal: parts.length, quiz: quiz[l.id] || null, best: ratio(quiz[l.id]),
      started: seen, legacy: !!old[l.id] && !passed,
      stage: !seen ? 'bai-hoc' : !exOk ? 'bai-tap' : !quizOk ? 'kiem-tra' : 'xong',
      solid: passed && its.length > 0 && its.every(i => i.b >= SOLID_BOX),
      weak: its.some(i => i.x > 0 && i.b < 2),
      due: its.filter(i => isDue(i)).length
    };
  }
  snap = { v, at: Date.now(), st };
  return snap;
}
export const lessonState = id => snapshot().st[id];
export const passedCount = (ids = flat.map(l => l.id)) => ids.filter(id => lessonState(id).passed).length;
export const startedCount = () => flat.filter(l => lessonState(l.id).started).length;
export const readOldCourse = () => { const d = read('done', {}); return flat.every(l => d[l.id]); };
export const oldCompletedAt = () => { const d = read('done', {}); return readOldCourse() ? Math.max(...flat.map(l => d[l.id])) : null; };

// ---------- Dự án, bài thi ----------
export const project = id => read('projects', {})[id] || null;
export const projectOk = id => !!project(id)?.ok;
export function saveProject(id, patch) {
  touchLearner();
  const all = read('projects', {});
  write('projects', { ...all, [id]: { ...(all[id] || {}), ...patch } });
}
export const examLog = () => read('exam', { log: [] }).log || [];
export const examBest = () => examLog().filter(x => x.pass).at(-1) || null;
export function saveExam(r) { touchLearner(); write('exam', { ...read('exam', {}), log: [...examLog(), { ...r, at: Date.now() }].slice(-20) }); }

// ---------- Luyện tập ----------
export const drills = kind => read('drills', {})[kind] || [];
export function saveDrill(kind, r) {
  touchLearner();
  const all = read('drills', {});
  write('drills', { ...all, [kind]: [...(all[kind] || []), { at: Date.now(), ...r }].slice(-200) });
}
export const replayLog = () => read('replay', {}).log || [];
export const replayCur = () => read('replay', {}).cur || null;
export function saveReplay(patch) { touchLearner(); write('replay', { ...read('replay', {}), ...patch }); }

// ---------- Năm năng lực của người học xong khóa ----------
// Mỗi năng lực đo bằng kết quả gần nhất, nên có thể mất nếu lần luyện sau làm kém đi.
export const SKILLS = [
  {
    id: 'K1', name: 'Đọc biểu đồ lạ và ra quyết định', short: 'Đọc biểu đồ',
    test: 'Long, short hay đứng ngoài: đúng quy tắc ít nhất 16 trong 20 tình huống liên tiếp trên nến thật.',
    teach: ['c2-b1', 'c2-b2', 'c2-b3', 'c2-b5', 'c2-b7', 'c5-b5'], url: '/luyen-tap/quyet-dinh', where: 'Luyện quyết định',
    of() { const x = drills('decide').slice(-20), ok = x.filter(d => d.ok).length; return { n: x.length, need: 20, ok: x.length >= 20 && ok >= 16, text: x.length ? `Đúng ${ok}/${x.length} tình huống gần nhất` : 'Chưa có tình huống nào' }; }
  },
  {
    id: 'K2', name: 'Tính trọn một lệnh futures', short: 'Tính lệnh',
    test: 'Khối lượng, đòn bẩy thật, giá thanh lý, phí theo R: đúng 5 đề liên tiếp, mỗi đề không quá 3 phút.',
    teach: ['c1-b4', 'c6-b1', 'c6-b2', 'c5-b1', 'c5-b2', 'c5-b3', 'c5-b4', 'c5-b7', 'c5-b12'], url: '/luyen-tap/tinh-lenh', where: 'Luyện tính lệnh',
    of() { const x = drills('order').slice(-5), run = x.filter(d => d.ok && d.t <= 180).length; let s = 0; for (const d of [...drills('order')].reverse()) { if (d.ok && d.t <= 180) s++; else break; } return { n: Math.min(5, s), need: 5, ok: x.length === 5 && run === 5, text: s ? `Đang đúng ${s} đề liên tiếp trong giờ` : drills('order').length ? 'Đề gần nhất sai hoặc quá 3 phút' : 'Chưa làm đề nào' }; }
  },
  {
    id: 'K3', name: 'Giữ kỷ luật khi lệnh đang chạy', short: 'Kỷ luật',
    test: '10 lệnh gần nhất trong phòng luyện: không nới dừng lỗ, không rủi ro quá 1%, nghỉ sau hai lệnh thua, và ít nhất 8 lệnh vào đúng setup.',
    teach: ['c5-b8', 'c5-b9', 'c5-b10', 'c6-b4', 'c7-b3'], url: '/luyen-tap/phong-luyen', where: 'Phòng luyện lệnh',
    of() { const x = replayLog().slice(-10), clean = x.filter(t => !(t.bad || []).length).length, good = x.filter(t => t.valid).length; return { n: x.length, need: 10, ok: x.length >= 10 && clean === x.length && good >= 8, text: x.length ? `${clean}/${x.length} lệnh gần nhất giữ kỷ luật, ${good} lệnh đúng setup` : 'Chưa có lệnh nào' }; }
  },
  {
    id: 'K4', name: 'Chẩn đoán một cuốn nhật ký', short: 'Đọc nhật ký',
    test: 'Từ 40 lệnh cho sẵn: tính kỳ vọng, profit factor, sụt giảm, tìm lỗi đắt nhất và viết một quy tắc sửa nó.',
    teach: ['c6-b2', 'c6-b3', 'c6-b4', 'c6-b5'], url: projectUrl('m7'), where: 'Dự án module 7',
    of: () => ({ n: projectOk('m7') ? 1 : 0, need: 1, ok: projectOk('m7'), text: projectOk('m7') ? 'Đã chẩn đoán đúng' : 'Chưa nộp chẩn đoán' })
  },
  {
    id: 'K5', name: 'Kiểm chứng một hệ thống', short: 'Kiểm chứng',
    test: 'Chọn quy tắc trên dữ liệu cũ, khóa lại, mở dữ liệu chưa nhìn một lần, so với vào lệnh ngẫu nhiên rồi kết luận giữ hay bỏ.',
    teach: ['c7-b1', 'c7-b2', 'c7-b4'], url: projectUrl('m8'), where: 'Dự án module 8',
    of: () => ({ n: projectOk('m8') ? 1 : 0, need: 1, ok: projectOk('m8'), text: projectOk('m8') ? 'Đã kiểm chứng và kết luận' : 'Chưa kiểm chứng hệ thống nào' })
  }
];
export const skills = () => SKILLS.map(s => ({ ...s, ...s.of() }));

export function moduleState(m) {
  const ids = m.lessons.map(l => l.id), st = ids.map(lessonState), passed = st.filter(s => s.passed).length;
  return { passed, total: ids.length, started: st.some(s => s.started), lessonsOk: passed === ids.length, project: projectOk(m.id), done: passed === ids.length && projectOk(m.id), due: st.reduce((n, s) => n + s.due, 0), weak: ids.filter((_, i) => st[i].weak) };
}
export const courseDone = () => C.every(m => moduleState(m).done) && !!examBest() && projectOk('ho-so') && skills().every(s => s.ok);

// ---------- Bước tiếp theo ----------
const STAGE = {
  'bai-hoc': { cta: 'Đọc bài', verb: 'Đọc bài' },
  'bai-tap': { cta: 'Làm bài tập', verb: 'Làm bài tập' },
  'kiem-tra': { cta: 'Làm bài kiểm tra', verb: 'Kiểm tra' }
};
export function nextStep() {
  for (const m of C) {
    for (const l of m.lessons) {
      const s = lessonState(l.id);
      if (s.passed) continue;
      const info = lessonInfo(l.id), n = lessonNum(info), left = s.exTotal - s.exDone;
      const why = s.stage === 'bai-hoc' ? l.can
        : s.stage === 'bai-tap' ? (s.legacy ? 'Bạn đã đọc bài này ở bản trước. Làm bài tập để bài được tính đạt.' : `Còn ${left} phần bài tập chưa qua.`)
          : s.quiz ? `Lần gần nhất đúng ${s.quiz.score}/${s.quiz.total}. Cần ít nhất ${Math.ceil(s.quiz.total * QUIZ_PASS)} câu.` : 'Bài tập đã xong. Trả lời đúng ít nhất 3 trong 4 câu để bài được tính đạt.';
      return { kind: 'lesson', stage: s.stage, lesson: info, module: m, title: `${n} ${l.title}`, cta: `${STAGE[s.stage].cta} ${n}`, why, url: lessonUrl(l.id, s.stage) };
    }
    if (!projectOk(m.id)) return { kind: 'project', module: m, title: `Dự án module ${m.no}`, cta: `Làm dự án module ${m.no}`, why: 'Đã đạt mọi bài trong module. Dự án gộp chúng lại thành một việc trọn vẹn.', url: projectUrl(m.id) };
  }
  if (!examBest()) return { kind: 'exam', title: 'Bài thi cuối khóa', cta: 'Vào bài thi', why: '30 câu: 10 biểu đồ, 10 tính toán, 10 tình huống. Cần 80% và không phần nào dưới 70%.', url: '/luyen-tap/thi' };
  if (!projectOk('ho-so')) return { kind: 'capstone', title: 'Hồ sơ trader', cta: 'Làm hồ sơ trader', why: 'Dự án tổng hợp: hệ thống, bộ quy tắc, bằng chứng kỷ luật và kế hoạch chuyển sang tiền thật.', url: projectUrl('ho-so') };
  const gap = skills().find(s => !s.ok);
  if (gap) return { kind: 'skill', title: gap.name, cta: gap.where, why: `${gap.text}. ${gap.test}`, url: gap.url };
  return { kind: 'done', title: 'Bạn đã chứng minh đủ năm năng lực', cta: 'Xem chứng nhận', why: 'Giai đoạn tiếp theo là 30 lệnh demo có ghi nhật ký.', url: '/chung-nhan' };
}
