// 4x4 matematik (Eksi Sekiz ile ortak)
const MT = { // sütun sıralı 4x4
  bir: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  carp(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) o[i * 4 + j] = a[j] * b[i * 4] + a[4 + j] * b[i * 4 + 1] + a[8 + j] * b[i * 4 + 2] + a[12 + j] * b[i * 4 + 3]; return o; },
  bakis(aci, or, n, f) { const t = 1 / Math.tan(aci / 2); return new Float32Array([t / or, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
  // kamera: yon 0 = -z, sağa artar; eg yukarı; yat yana yatma
  goz(p, yon, eg, yat = 0, aynaY = null) {
    const cy = Math.cos(yon), sy = Math.sin(yon), ce = Math.cos(eg), se = Math.sin(eg); let f = [sy * ce, se, -cy * ce], r = [cy, 0, sy], u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    if (yat) { const c = Math.cos(yat), s = Math.sin(yat), r2 = r.map((v, i) => v * c + u[i] * s); u = u.map((v, i) => v * c - r[i] * s); r = r2; }
    let P = p; if (aynaY !== null) { P = [p[0], 2 * aynaY - p[1], p[2]]; f = [f[0], -f[1], f[2]]; r = [r[0], -r[1], r[2]]; u = [u[0], -u[1], u[2]]; }
    const d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -d(r, P), -d(u, P), d(f, P), 1]);
  },
  yer(x, y, z, yon = 0, ol = 1, oy = null, oz = null, eg = 0, yat = 0) { const c = Math.cos(yon), s = Math.sin(yon), a = [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1], M = new Float32Array(a); let R = M; if (eg) { const e = Math.cos(eg), g = Math.sin(eg); R = MT.carp(R, new Float32Array([1, 0, 0, 0, 0, e, g, 0, 0, -g, e, 0, 0, 0, 0, 1])); } if (yat) { const e = Math.cos(yat), g = Math.sin(yat); R = MT.carp(R, new Float32Array([e, g, 0, 0, -g, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); } const S = [ol, oy ?? ol, oz ?? Math.abs(ol)]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 4 + j] *= S[i]; R[12] = x; R[13] = y; R[14] = z; return R; },
  // bir noktanın çevresinde dönüş
  cevre(px, py, pz, yon = 0, eg = 0, yat = 0, ol = 1) { return MT.carp(MT.yer(px, py, pz, yon, ol, null, null, eg, yat), MT.yer(-px, -py, -pz)); }
};
const MT3 = { nokta: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], capraz: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm: v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l); } };
