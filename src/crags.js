import { strata } from './strata.js';
import { near, parts } from './route.js';
import { noise } from './height.js';
export function crags(g, m, random, obstacles) {
  const { pillar, scrub, age } = strata(g, m, random);
  pillar(
    '红云金顶 · 叠岩',
    [
      [-144, 0, 1, 47, 37],
      [-103, 1, 2, 38, 32],
      [-89, -1, 3, 31, 25],
      [-81, 0, 2, 29, 23],
      [-71, 0, 2, 25, 19],
      [-63, -1, 0, 22, 18],
      [-54, -1, 0, 23, 17],
      [-49, 0, 0, 21, 17],
      [-39, 0, 1, 21, 16],
      [-34, 0, 0, 19, 14],
      [-29, -1, 1, 17, 13],
      [-26, -1, 1, 16, 11],
    ],
    { step: 0.67, facets: 126, grain: 1.69, green: 0.31 },
  );
  for (const s of [-1, 1]) {
    // The backs of the stone halls face out into the valley. The inner faces
    // of the rock masses diverge, leaving daylight beneath the arch.
    pillar(
      s < 0 ? '释迦峰' : '弥勒峰',
      [
        [-56, s * 9, 0, 12.8, 15],
        [-37, s * 9.4, 0.4, 10.7, 14],
        [-29, s * 10.6, 1, 10.3, 14.5],
        [-23, s * 10.9, 0.5, 10, 13],
        [-16, s * 10.7, 1, 9.11, 11.7],
        [-11, s * 10.8, 1, 8.93, 11],
        [-7.3, s * 10.5, 0.6, 8.25, 10.6],
        [-4.5, s * 10.4, 0, 8.03, 9.9],
        [-1, s * 10.2, 0, 7.7, 9.3],
        [-0.33, s * 10.1, 0, 7.4, 9.2],
      ],
      { step: 0.45, facets: 104, grain: 1.05, power: 0.53, green: 0.31 },
    );
    for (let i = 0; i < 5; i++) {
      const x = s * (7 + random() * 8),
        z = 9 + random() * 3,
        w = 2 + random() * 2.64,
        Y = -4 - random() * 21;
      pillar(
        '金刀峡 · 刃脊',
        [
          [-41, x, z, w + 1, w + 2],
          [Y - 4, x - 0.4, z + 0.21, w, w],
          [Y, x, z, w * 0.69, w * 0.85],
        ],
        { grain: 0.63, facets: 28, step: 0.6, green: 0.1 },
      );
    }
  }
  // Stone packing under the steep outer stair, keyed into the mountain core.
  for (const s of parts[2].sections) {
    const n = Math.ceil(s.run / 0.47);
    g.sheet(
      m.weathered,
      n,
      20,
      (u, t) => {
        const [x, y, z] = s.edge(u * s.n);
        const r = Math.hypot(x, z);
        const v = Math.min(1, 4.5 * t);
        const h = y - 0.4 - 16.8 * t;
        const relief =
          (0.94 * noise(x / 2.3 + z / 1.85, h * 0.64) +
            0.26 * Math.sin(h * 6.9) +
            noise(x * 0.92 + 2.13, z * 0.74 + h * 0.27) * 0.42) *
          v;
        const k = 1 + (0.78 + relief + 0.28 * Math.min(1, t * 2.5) - 10.1 * t ** 2.4) / r;
        return [k * x, h, k * z];
      },
      s.run / 5,
      2.6,
    );
  }
  g.flush('悬阶石基', age);
  // Uneven stacks at the foot of the pillar and alongside the eastern ridge.
  for (let k = 0; k < 20; k++) {
    const a = k * 2.4,
      x = Math.cos(a) * 31,
      z = Math.sin(a) * 24;
    const sx = 4 + random() * 6,
      sz = 4 + random() * 6,
      h = -89 + random() * 24;
    if (near(x, z)?.d < 10 || (x > 15 && z < 0)) continue;
    pillar(
      '山腰层台',
      [
        [-124, x, z, sx * 1.6, sz * 1.45],
        [h - 6, x, z, sx, sz],
        [h, x + 0.8, z - 0.5, sx * 0.81, sz * 0.79],
      ],
      { facets: 34, step: 0.93, grain: 1.1, green: 0.29 },
    );
  }
  // Narrow stem and offset cap are separate, individually bedded rock stacks.
  pillar(
    '蘑菇石 · 柱身',
    [
      [26.8, 134, -743, 1.5, 1.34],
      [28.3, 134, -743, 1.05, 1],
      [29.22, 134.12, -743, 0.94, 0.91],
      [30.52, 134.56, -743, 1.23, 0.91],
      [31, 134.66, -743, 1.14, 0.93],
      [31.35, 134.44, -743, 0.8, 0.81],
    ],
    { step: 0.12, facets: 56, grain: 0.134, power: 0.61, green: 0 },
  );
  pillar(
    '蘑菇石 · 大盖',
    [
      [31.21, 134.11, -743, 1.25, 1.11],
      [31.51, 133.97, -743, 1.57, 1.09],
      [32.4, 133.96, -743, 1.64, 1.21],
      [33.49, 133.8, -743, 1.97, 1.42],
      [34, 134.1, -743, 1.68, 1.36],
      [34.28, 134.13, -743, 1.37, 1.22],
    ],
    { step: 0.116, facets: 68, grain: 0.19, power: 0.47, green: 0 },
  );
  obstacles.push([131.92, -744.7, 136.22, -741.4, 34.31]);
  for (let i = 0; i < 8; i++) {
    const x = 170 + (i % 3) * 3,
      z = -729 + 5 * Math.floor(i / 3),
      b = 1 + random() * 2.25,
      y = 30 + random() * 5.6;
    pillar(
      '万卷书',
      [
        [21, x, z, b * 1.32, b * 1.58],
        [y - 1, x + 0.15, z, b, b * 1.3],
        [y, x, z + 0.2, b * 0.95, b * 1.14],
      ],
      { step: 0.154, facets: 28, grain: 0.28, power: 0.52, green: 0.025 },
    );
    obstacles.push([x - b, z - 1.3 * b, x + b, z + 1.3 * b, y]);
  }
  for (const [x, z, w, d, y] of [
    [45, -882, 14, 18, 156],
    [79, -894, 23, 16, 154],
    [103, -901, 11, 22, 149],
    [42, -860, 14, 16, 142],
    [53, -841, 9, 10, 123],
    [96, -880, 12, 12, 148],
    [129, -847, 13, 15, 127],
    [63, -804, 9, 16, 99],
    [136, -874, 18, 21, 128],
    [116, -877, 7, 9, 136],
  ]) {
    pillar(
      '老金顶 · 月镜岩',
      [
        [y - 95, x, z, w * 1.6, d * 1.72],
        [y - 32, x + 1, z, w * 1.27, d * 1.33],
        [y - 9, x - 1, z, w, d],
        [y, x, z, w * 0.8, d * 0.83],
      ],
      { facets: 42, grain: 1.3, step: 1.68, green: 0.19 },
    );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 12; i++) {
      const x = s * (10.32 + random() * 4.94),
        z = -9 - random() * 1.5,
        h = -2.3 - random() * 18,
        r = 0.68 + random() * 1.41;
      if (s < 0 && h > -14) continue;
      pillar(
        '岩脊与草甸',
        [
          [h - 13, x, z, r * 1.27, r * 1.26],
          [h - 4, x, z + 0.3, r, r],
          [h, x - 0.23, z, r * 0.78, r * 0.66],
        ],
        { facets: 21, grain: 0.42, step: 0.45, green: 0.43 },
      );
    }
  scrub();
}
