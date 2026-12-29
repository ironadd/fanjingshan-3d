import { sides } from './geometry.js';
export function architecture(g, m, random, obstacles) {
  const { at, box, pillar, tube, sheet, oval, panel, flush } = g;
  function hall(name, x, y, z, angle, scale = 1, grey = false) {
    const w = 3.65,
      d = 2.75,
      h = 3.42;
    const brick = grey ? m.paving[1] : m.lacquer;
    at(
      x,
      y,
      z,
      angle,
      () => {
        box(m.base, 0, 0.02, 0, 8.5, 0.38, 6.78);
        box(m.stoneRail, 0, 0.24, 0, 8.63, 0.14, 6.97);
        box(brick, 0, 1.85, -0.24, 7.24, 3.13, 4.86);
        for (const s of sides) {
          at(s * 3.65, 0, -0.15, (s * Math.PI) / 2, () => {
            box(brick, 0, 1.91, 0, 5.82, 3.22, 0.25);
            if (grey)
              for (let j = 0; j < 12; j++)
                for (let k = 0; k < 10; k++)
                  box(
                    m.paving[Math.floor(4 * random())],
                    -2.58 + k * 0.551 + (j % 2) * 0.244,
                    0.44 + j * 0.254,
                    0.133,
                    0.54,
                    0.239,
                    0.041,
                  );
            for (const t of sides) {
              box(brick, 0, 4.18, 0, 0.41, 1.69, 0.27);
              for (let i = 0; i < 4; i++)
                box(
                  m.paving[2],
                  t * (1.46 - i * 0.17),
                  3.66 + 0.43 * i,
                  0,
                  2.96 - i * 0.66,
                  0.52,
                  0.29,
                );
              tube(
                m.cap,
                [
                  [t * 3, 3.6, 0],
                  [t * 1.21, 4.28, 0],
                  [0, 5.21, 0],
                ],
                0.154,
                8,
              );
            }
          });
          for (let i = 0; i < 4; i++) {
            const X = s * (0.51 + i * 0.84);
            box(m.timber, X, 1.78, 2.225, 0.818, 2.85, 0.18);
            box(m.shade, X, 2.07, 2.33, 0.641, 1.62, 0.04);
            for (let k = -2; k <= 2; k++) box(m.frame, X + k * 0.118, 2.07, 2.36, 0.03, 1.6, 0.047);
            for (let k = -5; k <= 5; k++)
              box(m.timber, X, 2.07 + k * 0.138, 2.389, 0.64, 0.03, 0.033);
            box(m.frame, X, 0.86, 2.34, 0.64, 0.57, 0.06);
            if (!i) oval(m.brass, 0.211 * s, 1.34, 2.4, 0.067, 0.067, 0.054);
          }
          for (let i = 0; i < 2; i++) {
            const X = s * (i ? 3.41 : 1.65);
            pillar(grey ? m.paving[3] : m.lacquer, X, 1.91, 2.79, 0.128, 0.114, 3.19, 12);
            pillar(m.base, X, 0.46, 2.79, 0.19, 0.145, 0.31);
            for (let j = 0; j < 3; j++)
              box(m.timber, X, 3.08 + j * 0.16, 2.79, 0.46 + 0.29 * j, 0.114, 0.56 + 0.13 * j);
          }
          const W = grey ? 3.81 : 4.42,
            D = grey ? 3.42 : 3.85;
          function roof(u, v) {
            const end = Math.abs(u * 2 - 1),
              X = (u * 2 - 1) * (W - 0.13 * (1 - v));
            return [
              X,
              h + 0.18 + 1.66 * (1 - v) ** 1.55 + (0.16 + 0.35 * v) * end ** 6 * v,
              s * D * v,
            ];
          }
          sheet(m.tile, 34, 13, roof, 5, 2);
          for (let i = 0; i <= 44; i++) {
            const line = Array.from({ length: 10 }, (_, j) => roof(i / 44, j / 9));
            tube(i % 3 ? m.cap : m.tile, line, 0.053, 6);
            const [a, b, c] = line.at(-1);
            at(a, b, c, s === 1 ? 0 : Math.PI, () =>
              oval(m.cap, 0, -0.046, 0, 0.068, 0.075, 0.038, 0, 6, 4),
            );
          }
          tube(
            m.cap,
            Array.from({ length: 25 }, (_, i) => roof(i / 24, 1)),
            0.093,
            7,
          );
          const end = W * s;
          tube(
            m.cap,
            [
              [0, 5.24, 0],
              [end * 0.78, 5.24, 0],
              [end * 0.97, 5.34, 0],
              [end, 5.57, 0],
              [end * 0.97, 5.68, 0],
            ],
            [0.135, 0.134, 0.125, 0.111, 0.069],
            8,
            2,
          );
          for (const side of sides) {
            const line = Array.from({ length: 10 }, (_, j) => roof(side > 0 ? 1 : 0, j / 9));
            tube(m.paving[3], line, 0.12, 8);
            const [a, b, c] = line.at(-1);
            tube(
              m.cap,
              [
                [a, b, c],
                [a + 0.155 * side, b + 0.134, c + 0.096 * s],
                [a + 0.19 * side, b + 0.33, c + 0.19 * s],
              ],
              [0.104, 0.083, 0.05],
              7,
            );
          }
        }
        box(m.timber, 0, 3.014, 2.86, 7.44, 0.27, 0.24);
        box(m.frame, 0, 2.993, 3.032, 2.01, 0.62, 0.15);
        panel(m.lettering(name, 'plaque'), 0, 2.995, 3.12, 1.91, 0.566);
        for (let i = 0; i < 2; i++)
          box(m.paving[1], 0, 0.086 + 0.124 * i, 3.96 - 0.31 * i, 2.91, 0.165, 0.37);
      },
      scale,
    );
    flush(name);
    const W = scale * (angle ? 3.57 : 4.21),
      D = scale * (angle ? 4.15 : 3.68);
    obstacles.push([x - W, z - D, x + W, z + D, y + 5.68 * scale]);
  }
  function balustrade(x, y, z, X, Z, stone = true) {
    const length = Math.hypot(X - x, Z - z),
      n = Math.ceil(length / 1.86),
      run = length / n;
    at(x, y, z, Math.atan2(z - Z, X - x), () => {
      for (let i = 0; i <= n; i++) {
        const p = i * run,
          j = p + run / 2;
        box(m.paving[2], p, 0.48, 0, 0.188, 1.01, 0.188);
        box(m.stoneRail, p, 0.964, 0, 0.233, 0.089, 0.23);
        oval(m.stoneRail, p, 1.081, 0, 0.107, 0.123, 0.108, 0, 9, 5);
        pillar(m.cap, p, 1.21, 0, 0.059, 0.012, 0.082, 7);
        if (i === n) break;
        for (const Y of [0.185, 0.7, 0.9]) box(m.stoneRail, j, Y, 0, run - 0.152, 0.103, 0.149);
        for (const s of sides) {
          box(m.paving[1], j + s * run * 0.409, 0.442, 0, run * 0.079, 0.57, 0.137);
          box(m.stoneRail, j + s * run * 0.137, 0.379, 0, run * 0.34, 0.158, 0.12, s * -0.42);
          oval(m.stoneRail, j + s * run * 0.149, 0.466, 0, 0.141, 0.086, 0.064, s * -0.39, 8, 5);
        }
        oval(m.paving[2], j, 0.47, 0, 0.142, 0.207, 0.076, 0, 7, 5);
      }
    });
  }
  for (const s of sides) {
    const x = s * 10.1;
    box(m.base, x, -0.73, 0, 13.35, 1.29, 14.55);
    box(m.paving[2], x, -0.13, 0, 13.48, 0.252, 14.65);
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 11; k++)
        box(m.paving[(j + k) % 4], x - 5.97 + k * 1.19, -0.31 - j * 0.244, 7.27, 1.18, 0.226, 0.19);
    balustrade(s * 3.48, 0, 7.11, s * 16.56, 7.11);
    balustrade(s * 16.56, 0, 7.11, s * 16.56, -7.11);
    balustrade(s * 16.56, 0, -7.11, s * (s < 0 ? 7.25 : 3.48), -7.11);
    balustrade(s * 3.49, 0, 7.11, s * 3.49, 1.2);
    balustrade(s * 3.49, 0, -7.11, s * 3.49, -1.2);
    flush(s < 0 ? '释迦殿月台' : '弥勒殿月台');
    hall(s < 0 ? '释迦殿' : '弥勒殿', s * 11.5, 0, 0, (-s * Math.PI) / 2, 1.16, true);
  }
  for (let k = 0; k < 25; k++) {
    const a = (Math.PI * (k + 0.5)) / 25;
    at(0, -2.6, 0, 0, () =>
      box(
        k % 2 ? m.paving[2] : m.paving[1],
        3.06 * Math.cos(a),
        2.56 * Math.sin(a),
        0,
        0.65,
        0.411,
        2.28,
        a,
      ),
    );
  }
  for (let k = -12; k <= 12; k++) {
    const x = k * 0.273,
      b = -2.6 + Math.sqrt(Math.max(0, 1 - (x / 3.2) ** 2)) * 2.48,
      t = 0.24 - Math.abs(x) * 0.117;
    box(m.base, x, (b + t) / 2, 0, 0.278, t - b, 2.09);
  }
  flush('金刀峡石拱');
  // Monastery courtyards along the saddle.
  for (const [x, y, z, W, D] of [
    [91, -117, -29, 50, 40],
    [427, -308, 293, 33, 23],
    [68, 157, -884, 22, 20],
  ]) {
    box(m.base, x, y - 1.42, z, W, 2.52, D);
    box(m.paving[1], x, y - 0.139, z, W + 0.3, 0.26, D + 0.3);
  }
  flush('院落铺地');
  hall('天王殿', 91, -117, -25, 0, 1.45);
  hall('大雄宝殿', 91, -117, -39, 0, 1.96);
  hall('东配殿', 109, -117, -31, -Math.PI / 2, 1.19);
  hall('西配殿', 73, -117, -31, Math.PI / 2, 1.19);
  hall('燃灯殿', 68, 157, -890, 0, 1.32, true);
  for (const x of [68, 114]) {
    box(m.lacquer, x, -115.81, -35, 0.48, 2.62, 26);
    box(m.cap, x, -114.39, -35, 0.87, 0.31, 26);
    obstacles.push([x - 0.45, -48, x + 0.45, -22, -114.23]);
  }
  for (const x of [76, 106]) {
    box(m.lacquer, x, -115.81, -10, 19, 2.62, 0.48);
    box(m.cap, x, -114.39, -10, 19, 0.31, 0.87);
    obstacles.push([x - 9.5, -10.44, x + 9.5, -9.56, -114.21]);
  }
  flush('承恩寺山墙');
  // The cableway is static in the exported scene.
  box(m.plaster, 426, -305.4, 287, 23, 5.2, 10);
  box(m.tile, 426, -302.58, 287, 24.2, 0.5, 11.2);
  for (let j = -6; j <= 6; j++) box(m.glass, 426 + j * 1.62, -305.18, 292.02, 1.49, 3.79, 0.16);
  box(m.timber, 426, -303.31, 292.35, 6.1, 1, 0.26);
  panel(m.lettering('梵净山索道', 'plaque'), 426, -303.31, 292.5, 5.78, 0.9);
  obstacles.push([414, 282, 438, 292.43, -302.3]);
  for (const x of [439, 442]) {
    tube(
      m.iron,
      [
        [x, -301, 288],
        [515 + x - 439, -343, 389],
        [626 + x - 439, -407, 519],
      ],
      0.062,
      6,
      6,
    );
    const k = x === 439 ? 0.24 : 0.68;
    const u = x + 76 * k,
      v = -301 - 42 * k,
      w = 288 + 101 * k;
    pillar(m.iron, u, v - 0.8, w, 0.098, 0.089, 1.84);
    box(m.lacquer, u, v - 3.12, w, 2.33, 0.67, 2.74);
    box(m.glass, u, v - 2.09, w, 2.33, 1.39, 2.74);
    box(m.cap, u, v - 1.32, w, 2.41, 0.24, 2.85);
  }
  flush('索道上站');
}
