// The shape of the place: road, ground, where every tree, shrub and prop stands. No graphics here, so the driving simulator can
// use the same functions later (height(x, z) is the ground the wheels will roll on).
// Axes: x to the right, y up, z towards the viewer. You start at z = 40 looking along -z. Units are metres.
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const Z0 = -640, Z1 = 430, HALF = 5.4; // ends of the modelled road, half its width
export const hash = (a, b = 0, c = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647 - 1640531527); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 2246822519); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
export function noise(x, y, k = 0) { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j, k), hash(i + 1, j, k), a), mix(hash(i, j + 1, k), hash(i + 1, j + 1, k), a), b) * 2 - 1; }
export const fbm = (x, y, k = 0, n = 4) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * noise(x, y, k + i); x *= 2.03; y *= 2.03; a *= 0.5; } return s; };

// road: middle line, height of its crown
export const cx = z => 9 * Math.sin((z - 40) / 185) + 0.0011 * Math.min(0, z + 330) ** 2 - 0.0013 * Math.max(0, z - 210) ** 2;
export const ry = z => 1.9 * Math.sin((z + 60) / 160) + 0.8 * Math.sin(z / 67 + 1) + 0.0035 * Math.max(0, -z - 200) ** 1.25;
// the valley opens on the left between these two places
export const open = z => smooth(26, -12, z) * (1 - smooth(-300, -350, z));
export const RIVER = -24.5; // water level
export const riverAt = z => -141 - 13 * Math.sin(z / 130) - 5 * Math.sin(z / 47); // where the river runs, metres from the road
const plain = (x, z) => -22 + 3.2 * fbm(x / 190, z / 190, 40, 3) + 0.00000 * z + 70 * smooth(1300, 3000, Math.hypot(x + 300, z + 300)) * (0.65 + 0.7 * fbm(x / 800, z / 800, 44, 3));
// heaps of earth and stone left beside the road: across, along, height, size
export const HEAPS = [[9.6, 9, 1.55, 2.9], [11.2, 13.5, 1.1, 2.3], [8.9, -131, 1.3, 2.6], [-9.4, -352, 1.5, 2.8], [9.8, -300, 1.2, 2.4]];
export function height(x, z) {
  const t = x - cx(z), a = Math.abs(t), r = ry(z);
  if (a <= HALF) return r - 0.018 * a - rut(t, z);
  // verge, ditch, then the forest floor
  const edge = r - 0.018 * HALF, out = a - HALF, lumps = fbm(x / 9, z / 9, 3) * 0.55 * smooth(3, 14, out) + fbm(x / 1.7, z / 1.7, 7, 3) * 0.13 * smooth(0.2, 2.5, out);
  const ditch = -0.62 * Math.exp(-(((out - 3.6) / 1.25) ** 2)), bank = 0.55 * smooth(4.6, 9.5, out) + (t > 0 ? 0.035 * Math.max(0, out - 10) : 0.0);
  let y = edge - 0.05 * smooth(0, 0.7, out) - 0.06 * smooth(0.3, 2, out) + ditch + bank + lumps;
  for (const h of HEAPS) { const q = Math.hypot(t - h[0], (z - h[1]) * 0.8) / h[3] + 0.22 * noise(x * 0.9, z * 0.9, 31); if (q < 1.3) y += h[2] * (1 - smooth(0, 1.3, q)) ** 0.8 * (1 + 0.25 * noise(x * 2.3, z * 2.3, 32)); }
  if (t < 0) { // left: the land drops to the river, near the road where the view opens and further back elsewhere
    const g = open(z), start = mix(74 + 10 * noise(z / 40, 0, 9), 3.4 + 0.8 * noise(z / 14, 0, 8), g), d = out - start; y = mix(y, edge - 0.10 - 0.10 * out + lumps * 0.7, g * smooth(0.4, 3, out));
    if (d > 0) { const w = 46 + 6 * noise(z / 60, 3, 9), k = clamp(d / w, 0, 1), low = plain(x, z), prof = k < 0.12 ? k * k / 0.24 : (k - 0.06) / 0.94 , face = y + (low - y) * smooth(0, 1, prof) + fbm(x / 6, z / 6, 21, 4) * 1.6 * Math.sin(Math.PI * k); y = face;
      }
    if (t < -80) y -= 6.5 * (1 - smooth(13, 25, Math.abs(t - riverAt(z)))) * smooth(-80, -100, t);
  } else if (out > 120) y = mix(y, y + 6 + 16 * smooth(120, 500, out) * (0.7 + 0.6 * fbm(x / 260, z / 260, 60, 3)), smooth(120, 260, out));
  return y;
}
// wheel tracks and old potholes in the road surface
export const HOLES = []; for (let i = 0; i < 46; i++) { const z = Z0 + 30 + (Z1 - Z0 - 60) * (i + hash(i, 1)) / 46, t = (hash(i, 2) * 2 - 1) * 4.5; HOLES.push({ z, t, r: 0.35 + 1.15 * hash(i, 3) ** 1.6, d: 0.025 + 0.05 * hash(i, 4), k: 0.6 + 1.5 * hash(i, 5) }); }
HOLES.push({ z: 27.5, t: 2.1, r: 1.25, d: 0.075, k: 1.9 }, { z: 21, t: 3.4, r: 0.9, d: 0.06, k: 1.2 }, { z: -8, t: -2.7, r: 1.3, d: 0.08, k: 1.5 }, { z: -118, t: 1.8, r: 1.5, d: 0.085, k: 1.6 }, { z: -240, t: -1.5, r: 1.3, d: 0.08, k: 1.5 });
function rut(t, z) {
  let d = 0.012 * (Math.exp(-(((Math.abs(t) - 2.7) / 0.55) ** 2)) + Math.exp(-(((Math.abs(t) - 1.05) / 0.5) ** 2))) + 0.010 * fbm(t / 2.3, z / 3.1, 14, 3);
  for (const h of HOLES) { const dz = (z - h.z) / h.k; if (Math.abs(dz) < h.r * 1.5) { const q = Math.hypot(t - h.t, dz) / h.r + 0.28 * noise(t * 1.9, z * 1.9, 15); if (q < 1.25) d += h.d * (1 - smooth(0.35, 1.2, q)); } } return d;
}
export const normal = (x, z, e = 0.25) => { const a = height(x + e, z) - height(x - e, z), b = height(x, z + e) - height(x, z - e), l = Math.hypot(a, 2 * e, b); return [-a / l, 2 * e / l, -b / l]; };

// ---------- woods ----------
// kind: 0-2 tall forest trees, 3-4 edge trees with low branches, 5-6 birches, 7 young tree; 8-9 fir (far only)
export const HEIGHTS = [19, 16.5, 21, 12, 13.5, 15, 12.5, 7.5, 13, 9.5];
export function trees() {
  const out = [], step = 3.1;
  for (let i = 0; i * step < Z1 + 160 - (Z0 - 160); i++) for (let j = 0; j < 78; j++) for (const sd of [-1, 1]) {
    const q = (n) => hash(i, j * sd * 2 + (sd > 0 ? 1 : 0), 100 + n), z = Z0 - 160 + (i + q(1)) * step, d = 5.2 + (j + q(2)) * step * (1 + j * 0.022); if (d > 215 && sd > 0 || d > 150) continue; const t = sd * (HALF + d), x = cx(clamp(z, Z0 - 160, Z1 + 160)) + t;
    if (sd > 0 && d < 12 && Math.abs(((400 - z) % 43 + 64.5) % 43 - 21.5) < 3.2) continue; /* room for the power poles */ const deep = smooth(5, 16, d), g = sd < 0 ? open(z) : 0, clump = fbm(x / 17, z / 17, 70, 3), want = 0.40 * (0.55 + 0.45 * deep) + clump * 0.75 - 0.10; if (q(3) > want) continue;
    if (g > 0.02) { if (d < 12 + 30 * g && q(4) < 0.985) continue; if (q(4) > 0.25 + 0.4 * (1 - g)) continue; } const y = height(x, z); if (y < RIVER + 0.6) continue;
    if (sd < 0 && d > 70 && q(4) > 0.55) continue; let k; const r = q(5);
    if (d < 9.5) k = r < 0.42 ? 3 : r < 0.72 ? 4 : r < 0.88 ? 7 : 6; else if (fbm(x / 30, z / 30, 75, 2) > 0.17) k = r < 0.6 ? 5 : r < 0.85 ? 6 : 1; else k = r < 0.30 ? 0 : r < 0.6 ? 1 : r < 0.82 ? 2 : r < 0.93 ? 7 : 5;
    if (d > 26 && fbm(x / 38, z / 38, 78, 2) > 0.13 && q(8) < 0.6) k = q(9) < 0.6 ? 8 : 9;
    out.push({ x, y: y - 0.08, z, k, s: 0.78 + 0.42 * q(6), a: q(7) * 6.283, d, lean: (q(10) - 0.5) * 0.10 });
  } return out;
}
// bare bushes: along the forest edge, in the ditch, on the slope
export function shrubs() {
  const out = [], step = 1.55; for (let i = 0; i * step < Z1 - Z0 + 120; i++) for (let j = 0; j < 24; j++) for (const sd of [-1, 1]) {
    const q = n => hash(i, j * sd * 2 + (sd > 0 ? 1 : 0), 300 + n), z = Z0 - 60 + (i + q(1)) * step, d = 2.7 + (j + q(2)) * step; const x = cx(z) + sd * (HALF + d), g = sd < 0 ? open(z) : 0;
    const belt = Math.exp(-(((d - 7) / 3.6) ** 2)), want = (0.42 * belt + 0.05) * (0.7 + 1.3 * fbm(x / 7, z / 7, 90, 3)) * (1 - 0.62 * g) + 0.10 * g * smooth(9, 14, d); if (q(3) > want) continue;
    out.push({ x, y: height(x, z) - 0.05, z, k: Math.floor(q(4) * 4), s: (0.55 + 0.75 * q(5)) * (d < 4.5 ? 0.6 : 1) * (g > 0.5 && d < 9 ? 0.55 : 1), a: q(6) * 6.283, d });
  } return out;
}
// how shaded the ground is, on a grid along the road: u across (-80..80 m), v along. 1 = open sky
export function shade(list, W = 640, H = 2140) {
  const a = new Float32Array(W * H), at = (t, z) => [(t + 80) / 160 * W, (z - Z0) / (Z1 - Z0) * H], sx = W / 160, sz = H / (Z1 - Z0);
  for (const p of list) { const t = p.x - cx(p.z), [u, v] = at(t, p.z); if (u < -20 || u > W + 20 || v < -20 || v > H + 20) continue; const R = 5.2 * p.s * (HEIGHTS[p.k] / 16), fir = p.k > 7;
    for (let j = Math.max(0, Math.floor(v - R * sz)); j <= Math.min(H - 1, v + R * sz); j++) for (let i = Math.max(0, Math.floor(u - R * sx)); i <= Math.min(W - 1, u + R * sx); i++) { const d = Math.hypot((i + 0.5 - u) / sx, (j + 0.5 - v) / sz); if (d < R) a[j * W + i] += (fir ? 0.40 : 0.105) * (1 - d / R) ** 0.7 + (d < 1.5 ? 0.42 * (1 - d / 1.5) ** 2 : 0); } }
  const o = new Uint8Array(W * H); for (let i = 0; i < a.length; i++) o[i] = 255 * Math.max(0.16, Math.exp(-a[i])); return { data: o, W, H };
}
