// Eksi Sekiz: geçidin geometrisi. Aynı liste hem ışık hesabında (isik-uret) hem oyunda kullanılır.
// Salon x -2..2, z 0..-30. İki ucundaki dönemeçler 180 derece simetriktir; bu yüzden geçit sonsuza dek kendine bağlanır.
(function (g) {
  const Y = 2.9, HX = 2, HZ = 30, PX = 14, PZ = 34, D = 60, AT = 2048; // D: metrede ışık noktası
  const MAT = { karo: 0, zemin: 1, tavan: 2, iz: 3, kapi: 4, celik: 5, afis: 6, isik: 7, koyu: 8, ahsap: 9, tabela: 10, kirmizi: 11, beton: 12, gok: 13, izgara: 14 };
  const ALB = [[.74, .73, .69], [.42, .41, .39], [.72, .73, .72], [.72, .5, .06], [.3, .37, .36], [.5, .5, .5], [.5, .46, .42], [0, 0, 0], [.05, .05, .055], [.4, .24, .12], [.05, .09, .12], [.5, .03, .02], [.35, .34, .32], [0, 0, 0], [.12, .12, .12]];
  const kutular = [], yuzler = [], kartlar = [];
  const kart = (w, h) => { const k = { w: Math.max(2, Math.round(w * D) + 1), h: Math.max(2, Math.round(h * D) + 1), x: 0, y: 0 }; kartlar.push(k); return k; };
  // yüz: köşe o, kenarlar u ve v (metre), normal n
  const yuz = (id, o, u, v, n, mat, ek = {}) => { const w = Math.hypot(...u), h = Math.hypot(...v), f = { id, o, u, v, n, mat, w, h, k: ek.k || (ek.isiksiz ? null : kart(w * (ek.d || 1), h * (ek.d || 1))), uv: ek.uv || null, c: ek.c || [1, 1, 1], cift: ek.cift || 0, gizli: ek.gizli || 0 }; yuzler.push(f); return f; };
  const don = (cx, cz) => p => [2 * cx - p[0], p[1], 2 * cz - p[2]], T0 = don(-7, 2), TH = don(0, -15), yon = p => [-p[0], p[1], -p[2]];
  const kopya = (f, id, T) => { const c0 = T([0, 0, 0]), yon = p => T(p).map((v, i) => v - c0[i]); const n = { ...f, id, o: T(f.o), u: yon(f.u), v: yon(f.v), n: yon(f.n), uv: f.uv || dunyaUV(f), kopya: 1 }; yuzler.push(n); return n; };
  // doku koordinatı: dünya metresi; salonun ikinci yarısı ilkinin 180 derece dönmüşü
  const dunyaUV = f => [f.o, f.u, f.v].map((p, i) => { const y = Math.abs(f.n[1]) > .5; return y ? [p[0], p[2]] : Math.abs(f.n[0]) > .5 ? [p[2], p[1]] : [p[0], p[1]]; });
  const salon = (id, z0, z1, uvT) => { const L = z1 - z0, a = []; const e = (o, u, v, n, m) => { const f = yuz(id, o, u, v, n, m); f.uv = dunyaUV(uvT ? { ...f, o: TH(o), u: yon(u), v: yon(v), n: yon(n) } : f); a.push(f); };
    e([-HX, 0, z0], [2 * HX, 0, 0], [0, 0, L], [0, 1, 0], 1); { const n0 = id; id = 'tavan'; e([-HX, Y, z0], [2 * HX, 0, 0], [0, 0, L], [0, -1, 0], 2); id = n0; } e([-HX, 0, z0], [0, 0, L], [0, Y, 0], [1, 0, 0], 0); e([HX, 0, z0], [0, 0, L], [0, Y, 0], [-1, 0, 0], 0); return a; };
  const bas = salon('kabuk', -4, 0); salon('kabuk', -15, -4); salon('kabuk', -26, -15, 1); salon('kabuk', -30, -26, 1);
  // dönemecin yarısı: x -7..2, z 0..4
  const K = [yuz('kabuk', [-7, 0, 0], [9, 0, 0], [0, 0, 4], [0, 1, 0], 1), yuz('kabuk', [-7, Y, 0], [9, 0, 0], [0, 0, 4], [0, -1, 0], 2), yuz('kabuk', [2, 0, 0], [0, 0, 4], [0, Y, 0], [-1, 0, 0], 0), yuz('kabuk', [-7, 0, 4], [5, 0, 0], [0, Y, 0], [0, 0, -1], 0), yuz('kabuk', [-7, 0, 0], [5, 0, 0], [0, Y, 0], [0, 0, 1], 0)];
  const KP = yuz('kabuk', [-2, 0, 4], [4, 0, 0], [0, Y, 0], [0, 0, -1], 0);
  for (const f of [...K, KP]) { kopya(f, 'kabuk', T0); kopya(f, f === KP ? 'kapak' : 'kabuk', TH); kopya(f, 'kabuk', p => TH(T0(p))); }
  for (const f of bas) { kopya(f, 'kabuk', T0); kopya(f, 'kabuk', p => TH(T0(p))); }
  yuz('tavan', [-HX, Y, 0], [2 * HX, 0, 0], [0, 1, 0], [0, 0, 1], 0, { isiksiz: 1 }); yuz('tavan', [-HX, Y, -HZ], [2 * HX, 0, 0], [0, 1, 0], [0, 0, -1], 0, { isiksiz: 1 });
  // sarı kılavuz izi: salon ortası ve dönemeçler
  const iz = (x0, x1, z0, z1, uv) => yuz('iz', [x0, .006, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], [0, 1, 0], 3, { uv });
  { iz(-.15, .15, -30, -26); const izb = iz(-.15, .15, -4, 0); for (const [a, b] of [[-26, -15], [-15, -4]]) iz(-.15, .15, a, b).id = 'izs'; const d1 = iz(-.15, .15, 0, 1.85), d2 = iz(-7, .15, 1.85, 2.15); d2.c = [1, 1, .9]; for (const f of [d1, d2]) { kopya(f, 'iz', T0); kopya(f, 'iz', TH); kopya(f, 'iz', p => TH(T0(p))); } const u = izb; kopya(u, 'iz', T0); kopya(u, 'iz', p => TH(T0(p))); }
  // ışık hesabının duvarları
  const kutu = (a, b, mat, ek = {}) => kutular.push({ a, b, mat, alb: ek.alb || ALB[mat], e: ek.e || null, grup: ek.grup ?? -1, sahne: ek.sahne || 0 });
  kutu([-17, -.2, -45], [17, 0, 15], 1); kutu([-17, Y, -34.2], [17, Y + .2, 15], 2); kutu([2.2, Y, -45], [17, Y + .2, -34], 2); kutu([-17, Y, -45], [-2.2, Y + .2, -34], 2); kutu([-2.2, Y, -45], [2.2, Y + .2, -34], 2, { sahne: 1 });
  const dv = (x0, z0, x1, z1, sahne) => { kutu([x0, 0, z0], [x1, Y, z1], 0, { sahne }); const p = TH([x0, 0, z0]), q = TH([x1, 0, z1]); kutu([q[0], 0, q[2]], [p[0], Y, p[2]], 0); };
  dv(-2.2, -34.2, -2, 0); dv(2, -34.2, 12, -34); dv(2, -30, 16.2, -29.8); dv(16, -38.2, 16.2, -29.8); dv(11.8, -38.2, 12, -34); dv(11.8, -38.2, 16.2, -38); kutu([-2, 0, -34.2], [2, Y, -34], 0, { sahne: 1 }); kutu([-2, 0, 4], [2, Y, 4.2], 0);
  // ---------- eşyalar ----------
  // yüzleri kutudan üret: y = görünmeyen yüzler ('l' sol x-, 'r' x+, 'a' alt, 'u' üst, 'o' ön z+, 'g' arka z-)
  const esya = (id, a, b, mat, yok = '', ek = {}) => { const [x0, y0, z0] = a, [x1, y1, z1] = b, w = x1 - x0, h = y1 - y0, d = z1 - z0, q = { c: ek.c, d: ek.d }; if (!ek.kutusuz) kutu(a, b, mat, { alb: ek.alb, sahne: ek.sahne });
    const f = (k, o, u, v, n, uw, vh) => { if (!yok.includes(k)) yuz(id, o, u, v, n, ek[k] ?? mat, { ...q, uv: [[0, 0], [uw, 0], [0, vh]], isiksiz: ek.isiksiz }); };
    f('r', [x1, y0, z1], [0, 0, -d], [0, h, 0], [1, 0, 0], d, h); f('l', [x0, y0, z0], [0, 0, d], [0, h, 0], [-1, 0, 0], d, h); f('o', [x0, y0, z1], [w, 0, 0], [0, h, 0], [0, 0, 1], w, h); f('g', [x1, y0, z0], [-w, 0, 0], [0, h, 0], [0, 0, -1], w, h); f('u', [x0, y1, z1], [w, 0, 0], [0, 0, -d], [0, 1, 0], w, d); f('a', [x0, y0, z0], [w, 0, 0], [0, 0, d], [0, -1, 0], w, d); };
  // tavan ışıkları: 0 tek, 1 çift, 2 dönemeç, 3 kırmızı
  const ISIK = []; const lamba = (x, z, enx, enz, grup) => { const e = grup === 3 ? [9, .35, .2] : [6.2, 6, 5.5]; ISIK.push({ x, z, enx, enz, grup, e }); const y = grup === 3 ? Y - .1 : Y - .012; kutu([x - enx, y, z - enz], [x + enx, y + .008, z + enz], 7, { e, grup, alb: [0, 0, 0] }); yuz('isik' + grup, [x - enx, y, z - enz], [2 * enx, 0, 0], [0, 0, 2 * enz], [0, -1, 0], 7, { isiksiz: 1, uv: [[0, 0], [1, 0], [0, 1]] });
    if (grup < 3) for (const [a, b] of [[[x - enx - .04, Y - .03, z - enz - .04], [x - enx, Y, z + enz + .04]], [[x + enx, Y - .03, z - enz - .04], [x + enx + .04, Y, z + enz + .04]], [[x - enx, Y - .03, z - enz - .04], [x + enx, Y, z - enz]], [[x - enx, Y - .03, z + enz], [x + enx, Y, z + enz + .04]]]) esya('cerceve', a, b, 5, 'u', { kutusuz: 1, d: .5 }); };
  for (let i = 0; i < 10; i++) lamba(0, -1.5 - i * 3, .16, .75, i % 2);
  for (const s of [0, 1]) for (const x of [0, 3.5, 7, 10.5, 14]) { const p = s ? TH([x, 0, -32]) : [x, 0, -32]; lamba(p[0], p[2], .75, .16, 2); }
  lamba(0, -15, .1, .1, 3);
  for (const [z, gr] of [[-1.5, 0], [-28.5, 1]]) { const kp = z > -10 ? T0 : p => TH(T0(TH(p))), q = kp([0, 0, z]); yuz('isik' + gr, [q[0] - .16, Y - .012, q[2] - .75], [.32, 0, 0], [0, 0, 1.5], [0, -1, 0], 7, { isiksiz: 1, uv: [[0, 0], [1, 0], [0, 1]] }); kutu([q[0] - .16, Y - .012, q[2] - .75], [q[0] + .16, Y - .004, q[2] + .75], 7, { e: [6.2, 6, 5.5], grup: gr, alb: [0, 0, 0] }); }
  const AF = [-5.6, -8.8, -12, -15.2, -18.4, -21.6]; AF.forEach((z, i) => { esya('cer' + i, [-2, .72, z - .6], [-1.955, 2.38, z + .6], 5, 'l', { r: 8 }); yuz('afis' + i, [-1.952, .76, z + .56], [0, 0, -1.12], [0, 1.58, 0], [1, 0, 0], 6, { c: [i, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] }); });
  const KA = [-7, -13.4, -20]; KA.forEach((z, i) => { const s = (a, b) => esya('kasa' + i, a, b, 5, 'r', { d: .6 }); s([1.93, 0, z - .58], [2, 2.18, z - .5]); s([1.93, 0, z + .5], [2, 2.18, z + .58]); s([1.93, 2.1, z - .5], [2, 2.18, z + .5]); esya('kapi' + i, [1.965, .015, z - .5], [2, 2.1, z + .5], 4, 'r'); yuz('levha' + i, [1.962, 1.5, z - .2], [0, 0, .4], [0, .2, 0], [-1, 0, 0], 10, { c: [i, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] }); yuz('karan' + i, [1.999, 0, z - .5], [0, 0, 1], [0, 2.1, 0], [-1, 0, 0], 7, { isiksiz: 1, c: [0, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] }); });
  [-10.2, -23.6].forEach((z, i) => { esya('menfez' + i, [1.975, 2.2, z - .4], [2, 2.6, z + .4], 5, 'r', { l: 14 }); });
  esya('dolap', [-2, .75, -24.75], [-1.86, 1.65, -24.05], 11, 'l'); yuz('dolapY', [-1.857, .8, -24.1], [0, 0, -.6], [0, .8, 0], [1, 0, 0], 10, { c: [3, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] });
  esya('kural', [1.975, 1.08, -5.75], [2, 1.92, -4.55], 5, 'r'); yuz('kural', [1.972, 1.11, -5.72], [0, 0, 1.14], [0, .78, 0], [-1, 0, 0], 10, { c: [6, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] });
  for (let i = 0; i < 4; i++) esya('bank', [1.46 + i * .125, .43, -17.7], [1.565 + i * .125, .47, -15.9], 9, ''); for (const z of [-17.4, -16.2]) { esya('bank', [1.5, 0, z - .03], [1.55, .43, z + .03], 5, 'au', { d: .6 }); esya('bank', [1.88, 0, z - .03], [1.93, .43, z + .03], 5, 'au', { d: .6 }); esya('bank', [1.47, .39, z - .03], [1.95, .43, z + .03], 5, 'u', { d: .6 }); }
  const asma = (id, z, w) => { esya(id, [-w / 2, 2.26, z - .05], [w / 2, 2.68, z + .05], 8, 'og'); yuz(id, [-w / 2, 2.26, z + .05], [w, 0, 0], [0, .42, 0], [0, 0, 1], 10, { c: [id === 'kat' ? 4 : 5, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] }); yuz(id + 'g', [w / 2, 2.26, z - .05], [-w, 0, 0], [0, .42, 0], [0, 0, -1], 10, { c: [id === 'kat' ? 4 : 7, 0, 0], uv: [[0, 0], [1, 0], [0, 1]] }); for (const s of [-1, 1]) esya(id, [s * w * .36 - .012, 2.68, z - .012], [s * w * .36 + .012, Y, z + .012], 5, 'au', { d: .5 }); };
  asma('kat', -5.2, 1.7); asma('yon', -25, 1.7);
  esya('oluk', [1.72, 0, -26], [1.84, .004, -4], 14, 'alrog');
  // ---------- son: sokağa çıkan merdiven ----------
  const N = 20; for (let i = 0; i < N; i++) { const z = -34.6 - i * .32, y = (i + 1) * .17; esya('son', [-2, y - .17, z - .32 - (i === N - 1 ? 3 : 0)], [2, y, z], 1, 'lrag', { sahne: 2 }); }
  yuz('son', [-2, 0, -34.6], [4, 0, 0], [0, 0, .6], [0, 1, 0], 1); { const uz = 10; yuz('son', [-2, 0, -34 - uz], [0, 0, uz], [0, 7, 0], [1, 0, 0], 0); yuz('son', [2, 0, -34 - uz], [0, 0, uz], [0, 7, 0], [-1, 0, 0], 0); kutu([-2.2, 0, -45], [-2, 7, -34], 0, { sahne: 2 }); kutu([2, 0, -45], [2.2, 7, -34], 0, { sahne: 2 }); kutu([-2, Y, -35.4], [2, Y + .3, -34], 2, { sahne: 2 }); yuz('son', [-2, Y, -35.4], [4, 0, 0], [0, 0, 1.4], [0, -1, 0], 2); yuz('son', [2, Y, -35.4], [-4, 0, 0], [0, 4.1, 0], [0, 0, -1], 12); kutu([-2, 0, -45], [2, 9, -44.4], 13, { sahne: 2, e: [5.5, 3.4, 1.9], grup: 4 }); kutu([-2, 7, -44.4], [2, 7.2, -35], 13, { sahne: 2, e: [1.5, 2, 3.2], grup: 4 }); }
  yuz('gok', [-3, 0, -44.05], [6, 0, 0], [0, 9, 0], [0, 0, 1], 13, { isiksiz: 1 }); yuz('gok', [-3, 7, -44.4], [6, 0, 0], [0, 0, 10], [0, -1, 0], 13, { isiksiz: 1 });
  // ---------- atlas ----------
  { const l = [...kartlar].sort((a, b) => b.h - a.h || b.w - a.w); // uzun kartları yatır
    for (const k of l) if (k.h > k.w) { k.don = 1; [k.w, k.h] = [k.h, k.w]; } l.sort((a, b) => b.h - a.h || b.w - a.w); const raf = []; let y = 0; for (const k of l) { const W = k.w + 4, H = k.h + 4; let r = raf.find(q => q.x + W <= AT && q.h >= H); if (!r) { r = { x: 0, y, h: H }; y += H; raf.push(r); } k.x = r.x + 2; k.y = r.y + 2; r.x += W; } g.ATLASY = y; if (y > AT) console.error('atlas taşti ' + y); }
  const lm = (f, s, t) => { const k = f.k; if (!k) return [-1, -1]; const [a, b] = k.don ? [t, s] : [s, t]; return [(k.x + .5 + a * (k.w - 1)) / AT, (k.y + .5 + b * (k.h - 1)) / AT]; };
  // köşe: konum3 normal3 doku2 ışık2 malzeme1 renk3 = 14
  function orgu(sec) {
    const v = [], ix = []; let n = 0; for (const f of yuzler) { if (!sec(f)) continue; const q = f.uv || dunyaUV(f), ko = [[0, 0], [1, 0], [1, 1], [0, 1]], cr = [f.u[1] * f.v[2] - f.u[2] * f.v[1], f.u[2] * f.v[0] - f.u[0] * f.v[2], f.u[0] * f.v[1] - f.u[1] * f.v[0]], ters = cr[0] * f.n[0] + cr[1] * f.n[1] + cr[2] * f.n[2] < 0;
      for (const [s, t] of ko) v.push(...f.o.map((o, i) => o + f.u[i] * s + f.v[i] * t), ...f.n, q[0][0] + q[1][0] * s + q[2][0] * t, q[0][1] + q[1][1] * s + q[2][1] * t, ...lm(f, s, t), f.mat, ...f.c); ix.push(...(ters ? [n, n + 2, n + 1, n, n + 3, n + 2] : [n, n + 1, n + 2, n, n + 2, n + 3])); n += 4; }
    return { v: new Float32Array(v), i: new Uint16Array(ix) };
  }
  g.GEO = { Y, HX, HZ, PX, PZ, D, AT, MAT, ALB, kutular, yuzler, kartlar, ISIK, AF, KA, orgu, T0, TH };
})(globalThis);
