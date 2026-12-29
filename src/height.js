export const extent = 18432;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const random = seedRandom(17177),
  table = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
export function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    i1 = (i + 1) & 255,
    i0 = i & 255,
    j0 = (j & 255) << 8,
    j1 = ((j + 1) & 255) << 8;
  let a = x - i,
    b = z - j;
  a = a * a * (3 - 2 * a);
  b = b * b * (3 - 2 * b);
  return (
    ((1 - a) * table[j0 + i0] + a * table[j0 + i1]) * (1 - b) +
    ((1 - a) * table[j1 + i0] + a * table[j1 + i1]) * b
  );
}
export function createHeight(buffer) {
  const data = new Int16Array(buffer),
    size = 1537;
  if (data.length !== size * size) throw Error('高程文件不完整');
  function raw(x, z) {
    const a = clamp(x / 24 + 768, 0, 1535.99999),
      b = clamp(z / 24 + 768, 0, 1535.99999);
    const i = a | 0,
      j = b | 0,
      p = j * size + i,
      u = a - i,
      v = b - j;
    return (
      0.25 *
      ((data[p] * (1 - u) + data[p + 1] * u) * (1 - v) +
        (data[p + size] * (1 - u) + data[p + size + 1] * u) * v)
    );
  }
  function height(x, z) {
    let h = raw(x, z);
    if (Math.abs(x) > 5800 || Math.abs(z) > 5800) return h;
    const detail =
      noise(x * 0.035, z * 0.034) * 3.6 +
      noise(x * 0.081, z * 0.069) * 1.4 +
      noise(x * 0.17, z * 0.21) * 0.56 +
      noise(x * 0.31, z * 0.42) * 0.21;
    h += detail;
    if (x < -230 || x > 546 || z < -1030 || z > 435) return h;
    const r = Math.hypot(x, z);
    if (r < 145) {
      const bed = -96.4 - Math.max(0, r - 31) * 0.51 + detail * 0.68;
      h += (bed - h) * (1 - smooth(35, 118, r));
    }
    const shoulder = Math.hypot((x - 65) / 108, (z + 886) / 115);
    if (shoulder < 1)
      h += Math.max(0, 155 - shoulder * 110 + detail - h) * (1 - smooth(0.32, 1, shoulder));
    for (const [u, y, v, w, d] of flats) {
      const a = Math.max(Math.abs(x - u) - w, Math.abs(z - v) - d);
      if (a < 21) h += (y - 0.4 - h) * (1 - smooth(0.5, 20, a));
    }
    const road = groundPath(x, z);
    if (road) {
      const gap = road.d - road.width;
      h += (road.y - 0.68 - h) * (1 - smooth(1.65, 15.5, gap));
    }
    return h;
  }
  return { height, raw };
}
import { flats, groundPath } from './route.js';
