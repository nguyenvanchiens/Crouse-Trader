// Tải nội dung bài học và bài tập theo từng file, khi cần mới tải.
import { useEffect, useState } from 'react';
import { lessonInfo } from './course.js';

const L = import.meta.glob('../data/lessons/*.js', { import: 'default' });
const X = import.meta.glob('../data/exercises/*.js', { import: 'default' });

const cache = new Map();
function file(map, kind, name) {
  const key = `../data/${kind}/${name}.js`;
  if (!cache.has(key)) {
    const load = map[key];
    const p = load ? load() : Promise.reject(new Error(`Thiếu file ${key}`));
    cache.set(key, p);
    p.catch(() => cache.delete(key)); // lỗi mạng: lần sau thử tải lại
  }
  return cache.get(key);
}

export async function loadLesson(id) {
  const { meta } = lessonInfo(id);
  const [lessons, ex] = await Promise.all([file(L, 'lessons', meta.file), meta.ex ? file(X, 'exercises', meta.ex.file) : null]);
  return { data: lessons[id], ex: ex ? ex[id] : null };
}
// Tải trước bài kế tiếp để chuyển bài không phải chờ
export const preload = id => { const i = lessonInfo(id); if (i) loadLesson(id).catch(() => {}); };

// Trạng thái tải dùng chung cho mọi thứ bất đồng bộ: { status: 'loading' | 'ok' | 'error', value, retry }
export function useLoad(fn, deps) {
  const [st, setSt] = useState({ status: 'loading' });
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    setSt(s => (s.key === n && s.status === 'ok' ? s : { status: 'loading' }));
    fn().then(value => live && setSt({ status: 'ok', value }), error => live && setSt({ status: 'error', error }));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, n]);
  return { ...st, retry: () => setN(x => x + 1) };
}
