// Bộ sinh số ngẫu nhiên có hạt giống: cùng hạt giống thì ra cùng đề, để chấm và xem lại được.
export function rng(seed = 1) {
  let s = (Math.floor(seed) * 2654435761) >>> 0 || 1;
  const next = () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 4; i++) next();
  const r = {
    next,
    // số trong [a, b] theo bước step
    int: (a, b, step = 1) => Number((a + Math.floor(next() * (Math.floor((b - a) / step + 1e-9) + 1)) * step).toFixed(10)),
    f: (a, b, d = 2) => Number((a + next() * (b - a)).toFixed(d)),
    pick: arr => arr[Math.floor(next() * arr.length)],
    bool: (p = 0.5) => next() < p,
    shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    }
  };
  return r;
}

export const newSeed = () => 1 + Math.floor(Math.random() * 2 ** 30);
