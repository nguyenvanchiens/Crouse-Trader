// Kho dữ liệu người học trong localStorage. Mọi khóa đều bắt đầu bằng "solenh."
// Chỉ thêm khóa mới, không đổi nghĩa và không tự xoá khóa cũ: dữ liệu của người học bản trước phải còn nguyên.
import { useSyncExternalStore } from 'react';

const P = 'solenh.';
const listeners = new Set();
const cache = new Map();
let version = 0;
let failed = false;

function emit() { version++; listeners.forEach(l => l()); }

export function read(key, fallback) {
  const hit = cache.get(key);
  let raw;
  try { raw = localStorage.getItem(P + key); } catch { return hit?.value ?? fallback; }
  if (failed && hit) return hit.value ?? fallback;
  if (hit && hit.raw === raw) return hit.value ?? fallback;
  let value = null;
  try { value = raw ? JSON.parse(raw) : null; } catch { value = null; }
  cache.set(key, { raw, value });
  return value ?? fallback;
}
export function write(key, value, { silent = false } = {}) {
  const raw = JSON.stringify(value);
  cache.set(key, { raw, value });
  try { localStorage.setItem(P + key, raw); failed = false; } catch { failed = true; }
  if (!silent) emit();
}
// Trình duyệt chặn lưu (chế độ riêng tư, hết dung lượng): giao diện phải báo cho người học biết
export const saveFailed = () => failed;
export const getVersion = () => version;

if (typeof window !== 'undefined') {
  window.addEventListener('storage', e => { if (!e.key || e.key.startsWith(P)) emit(); });
}

// Component gọi useStore() sẽ vẽ lại khi dữ liệu đổi, kể cả đổi từ tab khác
export function useStore() {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb); }, () => version);
}

export const learner = {
  get: () => read('learner', null),
  isEnrolled: () => !!read('learner', null),
  enroll(name = '') {
    const cur = this.get();
    write('learner', { name: name.trim() || (cur && cur.name) || '', since: (cur && cur.since) || Date.now() });
  },
  setName(name) { write('learner', { name: name.trim(), since: this.get()?.since || Date.now() }); }
};

export const notes = {
  all: () => read('notes', {}),
  get: id => read('notes', {})[id] || '',
  set(id, text) {
    const n = { ...this.all() };
    if (text && text.trim()) n[id] = text; else delete n[id];
    write('notes', n);
  }
};

export const theme = {
  current() {
    return document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  },
  toggle() {
    const next = this.current() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    write('theme', next);
  }
};

// Cỡ chữ khi đọc bài: 's' | 'm' | 'l'
export const prefs = {
  get: () => ({ size: 'm', ...read('prefs', {}) }),
  set(patch) { write('prefs', { ...this.get(), ...patch }); }
};

// Nhật ký lệnh: { id, date, pair, side, setup, entry, stop, exit, fee, mode: 'demo'|'real', emotion, followed, broke, note }
export const journal = {
  all: () => read('journal', []),
  add(t) { write('journal', [{ ...t, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5) }, ...this.all()]); },
  update(id, patch) { write('journal', this.all().map(t => (t.id === id ? { ...t, ...patch } : t))); },
  remove(id) { write('journal', this.all().filter(t => t.id !== id)); },
  replace(list) { write('journal', list); }
};

// Checklist: { [khóa]: [true, false, …] }
export const checks = {
  get: key => read('checks', {})[key] || [],
  set(key, arr) { write('checks', { ...read('checks', {}), [key]: arr }); }
};

// Số nhập gần nhất của công cụ tính
export const toolPrefs = {
  get: (name, fallback) => ({ ...fallback, ...(read('tools', {})[name] || {}) }),
  set(name, v) { write('tools', { ...read('tools', {}), [name]: v }, { silent: true }); }
};

// ---------- Sao lưu ----------
export function exportAll() {
  const data = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(P)) data[k] = JSON.parse(localStorage.getItem(k));
    }
  } catch { /* chế độ riêng tư: lấy từ bộ nhớ tạm */ }
  for (const [k, { value }] of cache) if (value !== null && !(P + k in data)) data[P + k] = value;
  return { app: 'so-lenh', version: 2, at: new Date().toISOString(), data };
}
// Trả về thông báo lỗi, hoặc null nếu khôi phục xong. Khóa không có trong bản sao lưu được giữ nguyên.
export function importAll(text) {
  let b;
  try { b = JSON.parse(text); } catch { return 'File này không phải bản sao lưu của Sổ Lệnh (không đọc được JSON).'; }
  if (!b || b.app !== 'so-lenh' || typeof b.data !== 'object') return 'File này không phải bản sao lưu của Sổ Lệnh.';
  const entries = Object.entries(b.data).filter(([k]) => k.startsWith(P));
  if (!entries.length) return 'Bản sao lưu trống.';
  for (const [k, v] of entries) write(k.slice(P.length), v, { silent: true });
  emit();
  return failed ? 'Trình duyệt không cho lưu dữ liệu. Tắt chế độ riêng tư hoặc giải phóng dung lượng rồi thử lại.' : null;
}

const PROGRESS = ['done', 'read', 'quiz', 'last', 'notes', 'checks', 'ex', 'srs', 'drills', 'replay', 'projects', 'exam'];
export function resetProgress() {
  for (const k of PROGRESS) { cache.delete(k); try { localStorage.removeItem(P + k); } catch { /* bỏ qua */ } }
  emit();
}
