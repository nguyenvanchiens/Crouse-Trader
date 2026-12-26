import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PROJECTS from '../data/projects.js';
import Part from '../components/Exercise.jsx';
import Diagnose from '../components/Diagnose.jsx';
import { LabBody } from './Lab.jsx';
import NotFound from './NotFound.jsx';
import { ICheck } from '../components/Icons.jsx';
import { C, flat, lessonNum, lessonUrl, moduleOf } from '../lib/course.js';
import { examBest, lessonState, moduleState, nextStep, project, projectOk, saveProject, skills } from '../lib/progress.js';
import { learner, journal, useStore } from '../lib/store.js';
import { newSeed } from '../lib/rng.js';
import { useTitle } from '../lib/ui.jsx';

export default function Project() {
  const { id } = useParams();
  return PROJECTS[id] ? <Work key={id} id={id} p={PROJECTS[id]} /> : <NotFound />;
}

function Work({ id, p }) {
  useStore();
  const m = moduleOf(id), st = project(id) || {}, title = m ? `Dự án module ${m.no}: ${p.title}` : p.title;
  useTitle(title);
  const need = [...(p.custom === 'diagnose' ? ['case'] : []), ...p.parts.map(x => x.id), ...(p.rubric ? ['rubric'] : [])];
  function result(pid, ok) {
    const cur = project(id) || {}, o = cur.p?.[pid] || { ok: 0, n: 0 }, parts = { ...cur.p, [pid]: { n: o.n + 1, ok: o.ok || (ok ? Date.now() : 0) } };
    saveProject(id, { p: parts, ...(cur.ok || need.every(k => parts[k]?.ok) ? { ok: cur.ok || Date.now() } : {}) });
  }
  const draft = pid => project(id)?.w?.[pid] || null, onDraft = pid => d => saveProject(id, { w: { ...(project(id)?.w || {}), [pid]: d } });
  const left = m ? m.lessons.filter(l => !lessonState(l.id).passed) : [], done = projectOk(id), nx = nextStep(), n = need.filter(k => st.p?.[k]?.ok).length;
  return (
    <main id="main" className="wrap page work">
      <header className="page-h"><p className="back"><Link to={m ? `/lo-trinh#${m.id}` : '/lo-trinh'}>{m ? `Module ${m.no}: ${m.name}` : 'Lộ trình'}</Link></p><h1>{title}</h1><p>{p.out}</p>
        {need.length > 0 && <p className="meta">Đạt {n}/{need.length} phần. Đạt đủ thì dự án hoàn thành.</p>}</header>
      {done && <div className="result ok"><h2><ICheck />Dự án đã đạt</h2><p>{moduleState(m || C.at(-1)).lessonsOk ? 'Kết quả đã lưu. Bạn vẫn có thể làm lại từng phần để luyện.' : 'Kết quả đã lưu. Module còn bài chưa đạt.'}</p><div className="part-act"><Link className="btn primary" to={nx.url}>{nx.cta}</Link></div></div>}
      {!done && left.length > 0 && <p className="callout note">Còn {left.length} bài trong module chưa đạt: {left.slice(0, 4).map((l, i) => <span key={l.id}>{i > 0 && ', '}<Link to={lessonUrl(l.id)}>{lessonNum(l.id)}</Link></span>)}{left.length > 4 ? '…' : ''}. Dự án dùng kiến thức của các bài đó.</p>}
      {id === 'ho-so' && <Evidence />}
      {p.custom === 'diagnose' && <Case st={st} id={id} result={result} />}
      {p.custom === 'lab' && <LabBody />}
      {p.parts.map((x, i) => <Part key={x.id} part={x} no={i + 1 + (p.custom === 'diagnose' ? 1 : 0)} total={p.rubric ? 1 : p.parts.length + (p.custom ? 1 : 0)} support={0} state={st.p?.[x.id]} draft={draft(x.id)} onDraft={onDraft(x.id)} onResult={ok => result(x.id, ok)} />)}
      {p.rubric && <Rubric p={p} st={st} id={id} ready={p.parts.every(x => st.p?.[x.id]?.ok)} onDone={ok => result('rubric', ok)} />}
      {p.rubric && <Export p={p} st={st} />}
    </main>
  );
}

function Case({ st, id, result }) {
  const [seed, setSeed] = useState(() => st.seed || newSeed()), ok = !!st.p?.case?.ok, [open, setOpen] = useState(!ok);
  const renew = () => { const s = newSeed(); setSeed(s); saveProject(id, { seed: s }); };
  return (
    <section className={`part${ok ? ' passed' : ''}`}>
      <header><div><h3>Phần 1. Đọc nhật ký và tìm lỗi đắt nhất</h3><p className="crit">Đúng cả bốn con số, nhóm lỗi và kết luận, trong tối đa hai lần sửa.</p></div>{ok && <span className="state ok"><ICheck />Đạt</span>}</header>
      <div className="part-body">{open ? <Diagnose key={seed} seed={seed} onNew={renew} onResult={r => { if (!st.seed) saveProject(id, { seed }); result('case', r); }} /> : <div className="part-act"><button type="button" className="btn" onClick={() => { renew(); setOpen(true); }}>Luyện với nhật ký khác</button></div>}</div>
    </section>
  );
}

// Phần máy xác nhận được trong hồ sơ
function evidence() {
  const passed = flat.filter(l => lessonState(l.id).passed).length, ex = examBest(), t = journal.all();
  return [
    ...skills().map(s => [s.ok, s.name, s.text]),
    [passed === flat.length, 'Bài học', `${passed}/${flat.length} bài đạt`],
    [!!ex, 'Bài thi cuối khóa', ex ? `${ex.tot}/30` : 'Chưa đạt'],
    [t.length >= 30, 'Nhật ký lệnh', `${t.length} lệnh đã ghi (nên có từ 30)`]
  ];
}
function Evidence() {
  return <section className="part"><header><div><h3>Bằng chứng máy đã ghi nhận</h3><p className="crit">Phần này lấy từ kết quả luyện tập, bạn không tự điền.</p></div></header><div className="part-body"><ul className="checks">{evidence().map(([ok, t, d]) => <li key={t} className={ok ? 'ok' : 'wait'}><span className="ci">{ok && <ICheck />}</span><strong>{t}</strong><span>{d}</span></li>)}</ul></div></section>;
}

const LV = ['Chưa đạt', 'Đạt', 'Vững'];
function Rubric({ p, st, id, ready, onDone }) {
  const sc = st.rubric || {}, set = (i, v) => saveProject(id, { rubric: { ...sc, [i]: v } }), full = p.rubric.every((_, i) => sc[i] !== undefined), pass = full && p.rubric.every((_, i) => sc[i] >= 1), ok = st.p?.rubric?.ok;
  return (
    <section className={`part${ok ? ' passed' : ''}`}>
      <header><div><h3>Tự chấm theo thang điểm</h3><p className="crit">Mọi hàng từ mức "Đạt" trở lên. Bạn tự chấm; máy không đọc được nội dung, nên hãy nhờ thêm một người khác chấm nếu có thể.</p></div>{ok && <span className="state ok"><ICheck />Đạt</span>}</header>
      <div className="part-body">
        {!ready && <p className="empty">Nộp đủ bốn phần viết ở trên rồi quay lại chấm.</p>}
        {ready && <><ul className="rubric">{p.rubric.map(([t, ...lv], i) => <li key={t}><strong>{t}</strong><div role="group" aria-label={t}>{lv.map((x, k) => <button key={k} type="button" aria-pressed={sc[i] === k} className={`opt${sc[i] === k ? ' sel' : ''}`} onClick={() => set(i, k)}><b>{LV[k]}</b><span>{x}</span></button>)}</div></li>)}</ul>
          <div className="part-act"><button type="button" className="btn primary" disabled={!pass} onClick={() => onDone(true)}>{!full ? 'Chấm đủ năm hàng' : pass ? 'Hoàn thành hồ sơ' : 'Sửa phần chưa đạt rồi chấm lại'}</button></div></>}
      </div>
    </section>
  );
}

function Export({ p, st }) {
  if (!Object.keys(st.w || {}).length) return null;
  function save() {
    const plain = s => s.replace(/<[^>]+>/g, '').replace(/\[\[[^\]]+\]\]/g, '');
    const out = [`# ${p.title}${learner.get()?.name ? `: ${learner.get().name}` : ''}`, `Xuất ngày ${new Date().toLocaleDateString('vi-VN')}`, '', '## Bằng chứng máy ghi nhận', ...evidence().map(([ok, t, d]) => `- [${ok ? 'x' : ' '}] ${t}: ${d}`)];
    for (const x of p.parts) { out.push('', `## ${x.title}`); for (const fd of x.fields) out.push('', `**${plain(fd.label)}**`, '', st.w[x.id]?.v?.[fd.id] || '(chưa viết)'); }
    out.push('', '## Tự chấm', ...p.rubric.map(([t], i) => `- ${t}: ${LV[st.rubric?.[i]] || 'chưa chấm'}`));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([out.join('\n')], { type: 'text/markdown;charset=utf-8' })); a.download = 'ho-so-trader.md'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return <div className="part-act"><button type="button" className="btn" onClick={save}>Tải hồ sơ về máy (.md)</button></div>;
}
