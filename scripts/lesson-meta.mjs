// Rút siêu dữ liệu (thời lượng, số câu hỏi, danh sách phần bài tập…) từ file bài học lúc build,
// để trang chủ và bảng tiến độ không phải tải toàn bộ nội dung 43 bài.
import { readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../src/data/', import.meta.url));

export async function loadDir(sub, fresh = '') {
  const dir = join(root, sub), out = {};
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir).filter(x => x.endsWith('.js')).sort()) {
    const mod = (await import(pathToFileURL(join(dir, f)).href + fresh)).default;
    for (const [id, v] of Object.entries(mod)) out[id] = { file: f.replace(/\.js$/, ''), v };
  }
  return out;
}

export async function buildMeta(fresh = '') {
  const lessons = await loadDir('lessons', fresh), ex = await loadDir('exercises', fresh), meta = {};
  const urls = new Set();
  for (const [id, { file, v }] of Object.entries(lessons)) {
    (v.sources || []).forEach(s => urls.add(s.url));
    const e = ex[id];
    meta[id] = {
      file,
      min: v.duration || 12,
      level: v.level || '',
      sum: v.summary || '',
      quiz: (v.quiz || []).length,
      updated: v.updated || '',
      ex: e ? { file: e.file, goal: e.v.goal, parts: e.v.parts.map((p, i) => ({ id: p.id || `p${i}`, kind: p.kind, title: p.title, task: p.task })) } : null
    };
  }
  return { lessons: meta, sources: urls.size };
}

const VID = 'virtual:lesson-meta', RID = '\0' + VID;
export function lessonMeta() {
  return {
    name: 'lesson-meta',
    resolveId: id => (id === VID ? RID : undefined),
    async load(id) {
      if (id !== RID) return;
      return `export default ${JSON.stringify(await buildMeta(`?t=${Date.now()}`))}`;
    },
    handleHotUpdate({ file, server }) {
      if (!/src[\\/]data[\\/](lessons|exercises)[\\/]/.test(file)) return;
      const m = server.moduleGraph.getModuleById(RID);
      if (m) server.moduleGraph.invalidateModule(m);
    }
  };
}
