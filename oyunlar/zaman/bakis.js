// Bakış açısı: F3 ile göz, arka, ön. Dışarıdan bakarken oyuncunun kendisi de çizilir.
const BAKAD = ['Kendi gözünden', 'Arkadan', 'Önden'], KAMC = [0, 0, 0, 3]; let hrT = -1;
const bakisi = () => ayna() ? 2 : O.arac ? +S.ayar.dis || 0 : +S.ayar.bk || 0, onden = () => !RG && !yolcu && bakisi() === 2;
function bakisDegis() { if (ayna() || RG || yolcu || S.hapis > 0 && 0) return; const n = (bakisi() + 1) % 3; if (O.arac) S.ayar.dis = n; else S.ayar.bk = n; if (n && O.eg > .3) O.eg = -.05; if (n === 1) O.eg = Math.min(O.eg, -.1); O.gy = O.yon; SES.tik(); tost(`Bakış: ${BAKAD[n]}`, ''); }
function bakisTus(dt, K) { // kumandada Create kısa basınca harita, basılı tutunca bakış
  if (K.bas.bakis) bakisDegis(); if (KUMANDA.kumandada && K.bas.harita) { hrT = 0; K.bas.harita = false; } if (hrT < 0) return; if (K.tut.harita) { hrT += dt; if (hrT > .4) { hrT = -1; bakisDegis(); } } else { hrT = -1; K.bas.harita = true; }
}
// Omuz üstünden nişan: imlecin gösterdiği noktayı bulup atışı oraya yöneltir
function nisYon(o, uz) {
  const d = bak(); if (!(O.dis > .5) || O.arac || onden()) return d; const u0 = Math.max(0, (o[0] - KAMC[0]) * d[0] + (o[1] - KAMC[1]) * d[1] + (o[2] - KAMC[2]) * d[2]) + .35, p = [0, 1, 2].map(i => KAMC[i] + d[i] * u0); let t = uz; for (const f of [D.isin, isinKisi, isinArac]) { const q = f(p, d, t); if (q && q.t < t) t = q.t; }
  t = Math.max(t, 1.5); const v = [0, 1, 2].map(i => p[i] + d[i] * t - o[i]), l = Math.hypot(...v) || 1; return v.map(q => q / l);
}
function kolIK(P, s, h) { // s: 0 sol 1 sağ. Eli hedefe götürür, dirseği aşağı büker
  const A = P[1 + s], a = .242, b = .283; let v = [0, 1, 2].map(i => h[i] - A[i]), l = Math.hypot(...v) || 1; v = v.map(q => q / l); l = sinir(l, .12, a + b - .004); const c = (a * a + l * l - b * b) / (2 * a * l), n = Math.sqrt(Math.max(0, 1 - c * c)), g = [s ? .45 : -.45, -1, .25], k = g[0] * v[0] + g[1] * v[1] + g[2] * v[2], e = g.map((q, i) => q - v[i] * k), m = Math.hypot(...e) || 1;
  P[5 + s] = [0, 1, 2].map(i => A[i] + v[i] * a * c + e[i] / m * a * n); P[7 + s] = [0, 1, 2].map(i => A[i] + v[i] * l);
}
function oyPoz(z, el) { // bağlantı noktaları, yüz -z. z: durum
  const P = RP.map(p => p.slice()), dy = z.otur ? -.37 : z.egil ? -.34 : 0, kay = z.kay;
  if (kay) { for (let i = 0; i < 9; i++) { const y = P[i][1] - .88; P[i] = [P[i][0], .2 + y * .62, .1 + y * .78]; } for (const s of [0, 1]) { P[9 + s] = [P[9 + s][0] * 1.1, .34 + s * .1, -.27]; P[11 + s] = [P[11 + s][0] * 1.1, .1, -.6 - s * .1]; kolIK(P, s, [s ? .34 : -.34, .14, .42]); } return P; }
  for (let i = 0; i < 9; i++) P[i][1] += dy; if (z.egil) for (let i = 0; i < 9; i++) P[i][2] -= Math.max(0, P[i][1] - .54) * .28 - .05;
  for (const s of [0, 1]) { const y = s ? 1 : -1, g = z.ad || 0; let a = Math.sin(z.faz) * g * y, b = a - g * 1.5 * Math.max(0, Math.cos(z.faz) * y) - .03; if (z.otur) { a = 1.52; b = .02; } if (z.egil) { a = 1.05 + a * .6; b = -.72 + (b - a) * .3; b = Math.min(b, -.35); } const H = P[3 + s], k = P[9 + s] = [RP[9 + s][0], H[1] - .41 * Math.cos(a), H[2] - .41 * Math.sin(a)]; P[11 + s] = [RP[11 + s][0], k[1] - .4 * Math.cos(b), k[2] - .4 * Math.sin(b)]; if (!el) { const c = Math.sin(z.faz) * g * -y * .9; kolIK(P, s, [P[1 + s][0] + y * .04, P[1 + s][1] - .5 * Math.cos(c), P[1 + s][2] - .5 * Math.sin(c) - .03 - g * .1]); } }
  if (z.egil || z.otur) { const f = z.otur ? 0 : Math.max(.07 - P[11][1], .07 - P[12][1]); if (f) for (const p of P) p[1] += f; } if (z.otur && !el) for (const s of [0, 1]) kolIK(P, s, [s ? .13 : -.13, .6, -.34]); return P;
}
function oyuncuCiz(H, dt) {
  if (O.arac || RG || yolcu || KAMC[3] < .75) return; const k = elSilah(), s = k && SLH[k], hx = O.hx || 0, hz = O.hz || 0, hh = Math.hypot(hx, hz), yk = Math.min(1, dt * 11), yum = YUM.t > 0, yk_ = cep.length > 0, guc_ = elA > .25, kl_ = kolAcik(); let ters = 1, h = O.gy ?? O.yon;
  if (k || yum || yk_ || O.ot || guc_ || kl_) h = O.ot ? O.ot.yon : O.yon; else if (hh > .6) { h = Math.atan2(hx, -hz); if (Math.cos(h - O.yon) < -.35) { h += PI; ters = -1; } } else if (Math.abs(acifark(O.gy ?? O.yon, O.yon)) > 1.1) h = O.yon; if (hh > .6 && (k || yum || yk_ || guc_ || kl_) && Math.cos(Math.atan2(hx, -hz) - O.yon) < -.35) ters = -1; O.gy = (O.gy ?? O.yon) + acifark(O.gy ?? O.yon, h) * yk;
  const faz = ters * (O.adimf + (O.ayak > 0 ? 0 : PI)) || 0, hava = !O.yerde && !O.tir && O.y > D.SU - .4, ad = hava ? .55 : O.tir ? .6 : O.y < D.SU - .6 ? .35 : Math.min(.95, (O.yurH || 0) * 1.0), f2 = hava ? 1.1 : faz, b = benB(), kay = O.kay > 0;
  if (!k && !yum && !yk_ && !O.ot && !O.egil && !kay && !guc_ && !kl_) { benCiz(H, O.x, O.y, O.z, O.gy, { b, faz: f2, adim: O.tir ? -1 : ad, golge: true }); return; }
  const el = !kay && (k || yum || yk_ || guc_), P = oyPoz({ faz: f2, ad, egil: O.egil && !O.ot && !kay, otur: !!O.ot, kay }, el), eg = sinir(O.eg, -1.1, 1.1), yon = [0, Math.sin(eg), -Math.cos(eg)], R = P[2], L = P[1]; let sq = null, so = null;
  if (el) {
    if (yum) { const t = 1 - YUM.t / YSN, i = t < .34 ? (t / .34) ** 2 : t < .5 ? 1 : 1 - (t - .5) / .5, e = YUM.el > 0 ? 1 : 0, A = P[1 + e], y = e ? 1 : -1; kolIK(P, e, [A[0] - y * .15 * i, A[1] - .1 * (1 - i) + yon[1] * .5 * i, A[2] - .2 - .33 * i]); kolIK(P, 1 - e, [-y * .1, A[1] - .04, A[2] - .25]); }
    else if (k === 'sopa') { const t = sopT > 0 ? 1 - sopT / s.ara : 0, v = t ? Math.sin(Math.min(1, t * 1.5) * PI) : 0, a = t ? Math.min(1, t * 1.7) : 0, g = [.27 - a * .42 * v, R[1] - .34 + v * .3, R[2] - .26 - v * .22]; kolIK(P, 1, g); kolIK(P, 0, [L[0] - .04, L[1] - .48, L[2] - .05]); so = P[8]; sq = QC(QE(0, 1, 0, t ? .9 - a * 2.1 : 0), QE(1, 0, 0, t ? .9 - v * 1.0 : .95)); }
    else if (k) { const u = s.iki ? .27 : .47, hi = dolT > 0 ? Math.sin(Math.min(1, dolT / s.dol) * PI) : 0, r = tepA * .04, y = k === 'roket' ? .12 : 0, g = [R[0] - (s.iki ? .09 : .1), R[1] - .03 + y + yon[1] * u - hi * .14, R[2] + yon[2] * u + r]; kolIK(P, 1, g); so = P[8]; sq = QE(1, 0, 0, eg + tepA * .1 - hi * .5); if (s.iki) { const q = QV(sq, [0, 0, -(k === 'roket' ? .16 : .23)]); kolIK(P, 0, [so[0] + q[0] - .02, so[1] + q[1], so[2] + q[2]]); } else kolIK(P, 0, nisA > .4 ? [so[0] - .04, so[1] - .03, so[2] + .03] : [L[0] - .04, L[1] - .48, L[2] - .06]); }
    else if (yk_) { kolIK(P, 0, [-.17, R[1] - .36, R[2] - .36]); kolIK(P, 1, [.17, R[1] - .36, R[2] - .36]); } else { kolIK(P, 0, [.0, L[1] - .06, L[2] - .33]); kolIK(P, 1, [R[0] + .04, R[1] - .5, R[2] - .04]); }
  }
  if (kl_ && !yum && !k && !yk_) kolPoz(P, yon);
  benCiz(H, O.x, O.y, O.z, 0, { b, rag: kemik(pozKoy(P, O.x, O.y, O.z, O.gy), O.x, O.y, O.z), golge: true });
  if (so) { const q = QV(sq, k === 'sopa' ? [0, .03, -.10] : [0, .055, -.085]), p = pozKoy([[so[0] + q[0], so[1] + q[1], so[2] + q[2]]], O.x, O.y, O.z, O.gy)[0]; H(M['s_' + k], p[0], p[1], p[2], O.gy, { q: sq, pv: [0, 0, 0], golge: true }); }
}
