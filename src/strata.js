import { Color } from 'three';
import { noise, smooth, clamp } from './height.js';
import { near } from './route.js';
const pow = (x, n) => Math.sign(x) * Math.abs(x) ** n;
const tau = Math.PI * 2;
// Each profile consists of elevation, centre, half-width and half-depth.
// A band follows a single inclined bedding plane all the way around a buttress.
export function strata(g, m, random) {
  const seeds = [];
  const ink = new Color();
  function age(geo, mat) {
    if (![m.rock, m.edge, m.weathered].includes(mat)) return;
    mat.vertexColors = true;
    const p = geo.attributes.position,
      n = geo.attributes.normal,
      col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const wet =
        noise(x * 0.247 - z * 0.303, y * 0.06) + noise(z * 0.835 - x * 0.91, y * 0.13) * 0.53;
      const seam = Math.sin((y + 0.065 * x - 0.039 * z) * 11 + noise(x * 0.4, z * 0.4) * 1.8);
      const edge = clamp(n.getY(i), -0.92, 1);
      const tone = clamp(
        0.42 +
          0.16 * wet +
          0.034 * seam +
          0.17 * edge +
          noise(x * 0.826 + y * 0.9, z * 0.67 - y * 0.87) * 0.14,
        0.085,
        0.84,
      );
      const moss = smooth(0.11, 0.77, edge + wet * 0.29 + noise(x * 0.21, z * 0.22) * 0.46);
      ink.setRGB(tone * (0.88 - 0.5 * moss), tone * (0.87 - 0.38 * moss), tone * (0.86 - 0.7 * moss));
      ink.toArray(col, 3 * i);
    }
    geo.setAttribute('color', new p.constructor(col, 3));
  }
  function pillar(name, profile, options = {}) {
    const {
      step = 0.65,
      facets = 64,
      grain = 0.76,
      power = 0.64,
      cap = true,
      green = 0.19,
    } = options;
    const start = profile[0][0],
      end = profile.at(-1)[0];
    const seed = random() * 80;
    let k = 1;
    const levels = [];
    function add(y, drag) {
      while (k < profile.length - 1 && profile[k][0] < y) k++;
      const a = profile[k - 1],
        b = profile[k],
        t = clamp((y - a[0]) / (b[0] - a[0]));
      levels.push([y, ...[1, 2, 3, 4].map((j) => a[j] * (1 - t) + b[j] * t), drag]);
    }
    add(start, 0);
    let y = start;
    while (y < end - 0.0001) {
      const thick = Math.min(end - y, (0.33 + 1.32 * random()) * step);
      const protrusion = (random() - 0.27) * grain * 0.55;

      add(y + thick * 0.09, protrusion);
      add(y + thick * 0.78, protrusion + grain * (random() - 0.5) * 0.23);
      add(y + thick, -grain * (0.07 + random() * 0.33));
      y += thick;
    }
    const radial = (u, j) => {
      const [h, cx, cz, w, d, lip] = levels[j],
        a = u * tau;
      const dx = pow(Math.sin(a), power),
        dz = pow(Math.cos(a), power);
      const x0 = cx + w * dx,
        z0 = cz + d * dz;
      const joint = noise(x0 * 0.23 + seed, z0 * 0.22 + h * 0.036);
      const broad = noise((x0 - z0) * 0.34 + seed, h * 0.12 + z0 * 0.11);
      const veins = noise(x0 * 0.72 + z0 * 0.33, h * 0.17 - z0 * 0.26);
      const fine = noise(x0 * 0.84 + h * 0.8, z0 * 0.74 - seed);
      const cleft = smooth(0.0, 0.24, Math.abs(veins + 0.064 * joint));
      const drift =
        grain * (joint * 0.68 + broad * 0.49 + veins * 0.22 + fine * 0.165 - (1 - cleft) * 0.49) +
        lip;
      const roll =
        (0.037 * (z0 - cz) -
          0.067 * (x0 - cx) +
          grain * (0.18 * broad + 0.29 * joint + 0.068 * fine)) *
        smooth(0, step * 3, end - h);
      let x = x0 + dx * drift,
        z = z0 + dz * drift;
      const Y = h + roll;
      const q = near(x, z, Y - 1);
      if (q && q.d < q.width + 1.7 && Y > q.y - 0.38 && Y < q.y + 4.2 && q.style !== 'bridge') {
        const distance =
          (q.width + 1.7 - q.d) * smooth(-0.45, 0.1, Y - q.y) * (1 - smooth(3, 4.55, Y - q.y));
        const ax = x - cx,
          az = z - cz,
          scale = distance / Math.max(0.01, Math.hypot(ax, az));
        x -= ax * scale;
        z -= az * scale;
      }
      return [x, Y, z];
    };
    g.sheet(
      m.rock,
      facets,
      levels.length - 1,
      (u, v, i, j) => {
        const pt = radial(u, j);
        if (j % 3 === 2 && i < facets && random() < green && pt[1] < end - 1.3)
          seeds.push([...pt, (0.3 + random()) * grain]);
        return pt;
      },
      Math.max(1, Math.round(((profile[0][3] + profile[0][4]) * Math.PI) / 6)),
      (end - start) / 6,
    );
    if (cap) {
      const [Y, X, Z] = levels.at(-1);
      g.sheet(m.rock, facets, 1, (u, v) => (v ? [X, Y, Z] : radial(u, levels.length - 1)), 3, 2);
    }
    g.flush(name, age);
  }
  function scrub() {
    for (const [x, y, z, s] of seeds) {
      if (s < 0.13) continue;
      const q = near(x, z, y);
      if (q && q.d < q.width + s * 2 + 0.76 && Math.abs(q.y - y) < 4 + s) continue;
      if (Math.abs(x) < 18 && Math.abs(z) < 10 && y > -3) continue;
      if (noise(x * 0.2 - y * 0.12, z * 0.25 + y * 0.17) < -0.14 || random() > 0.43) continue;
      const mat = random() < 0.58 ? m.shrub : m.moss;
      g.oval(mat, x, y, z, s * 0.82, s * 0.54, s * 0.76, (random() - 0.5) * 1.1, 5, 3);
      for (let i = 0; i < 2; i++) {
        const r = s * random() * 0.47 + 0.05;
        g.oval(
          i ? mat : m.shrub,
          x + s * (random() - 0.5),
          y + s * random() * 0.52,
          z + s * (random() - 0.5),
          r * 1.12,
          r * 0.88,
          r,
          (random() - 0.5) * 1.4,
          5,
          3,
        );
      }
    }
    g.flush('岩缝灌丛');
  }
  return { pillar, scrub, age };
}
