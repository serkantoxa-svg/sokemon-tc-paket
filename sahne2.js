// Yeni destelerin saldırıları: her kartın "zip kesik son:ikiye" gibi tarifi 3B sahnede oynatılır.
// Adımların yönü, boyu, dönüşü ve temposu kartın adından çıkar; iki kartın saldırısı birbirinin aynısı olmaz.
(function (g) {
  const { orta } = FX;
  const tohum = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; }; };
  const NES = { alev: { boy: 52, dag: 50 }, gulle: { boy: 40, yay: 110 }, nota: { boy: 40, yay: 90, dag: 90 }, yildiz: { boy: 36, dag: 70, don: 360 }, ok: { boy: 46, yay: 30, dag: 40 }, tuy: { boy: 38, dag: 80, don: 260 }, disli: { boy: 38, don: 720 }, damla: { boy: 34, yay: 80, dag: 50 }, bicak: { boy: 44, don: 1080, yay: 16, dag: 70 }, kemik: { boy: 44, don: 900, yay: 80, dag: 60 }, sayfa: { boy: 42, don: 420, dag: 110 }, kaya: { boy: 50, yay: 120, don: 300 }, boya: { boy: 48, dag: 80 }, kod: { boy: 38, dag: 90, yay: 20 }, simsek: { boy: 60, yay: 0, dag: 50 }, top: { boy: 38, yay: 130, don: 500 } };

  const ADIM = { // s: sahne, c: { r rastgele, y yön (±1), ren, soy }, n: sayı, ne: nesne
    async zip(s, c) { const x = c.y * (34 + c.r() * 26); await s.a([{ t: -.1, sx: 1.15, sy: .85 }], 110); await s.a([{ t: .35, x, yat: c.y * 16, z: 8 }, { t: .6, x: -x, yat: -c.y * 16, z: 14 }, { t: .84, x: 0, yat: 0, z: 6 }], 330 + c.r() * 90, 'ease-in'); s.vur(6); await s.dur(110); },
    async atil(s, c, n = 1) { for (let i = 0; i < n; i++) { const x = c.y * (i % 2 ? -1 : 1) * (18 + c.r() * 26); await s.a([{ t: .34, x, z: 16 + i * 6, yat: -x * .3, sx: .94, sy: 1.08 }], 170, 'ease-out'); await s.a([{ t: .92, x: 0, z: 6, yat: x * .3, sx: 1.12, sy: .94 }], 100, 'ease-in'); s.vur(6 + i); await s.dur(70); } },
    async dal(s, c) { const z = 130 + c.r() * 70; await s.a([{ t: .2, sy: .7, sx: 1.2 }], 120); await s.a([{ t: .75, z, sx: .95, sy: 1.2, yat: c.y * 20 }], 340, 'ease-out'); await s.a([{ t: .86, z: z + 12, yat: c.y * 160 }], 170); await s.a([{ t: .95, z: 26, yat: c.y * 180, sx: .9, sy: 1.3 }], 130, 'ease-in'); s.vur(10); await s.a([{ t: .74, z: 40, yat: c.y * 360 }], 200, 'ease-out'); s.A.d.yat = 0; },
    async takla(s, c) { await s.a([{ t: .3, z: 70, yat: c.y * 180 }, { t: .66, z: 20, yat: c.y * 360 }], 330, 'linear'); await s.a([{ t: .92, z: 66, yat: c.y * 600 }, { t: .9, z: 10, yat: c.y * 720 }], 260, 'ease-in'); s.vur(8); s.A.d.yat = 0; await s.dur(80); },
    async don(s, c) { const t = 2 + (c.r() * 3 | 0); await s.a([{ t: .1, don: c.y * 360, z: 20 }], 220, 'ease-in'); const f = s.a([{ t: .94, don: c.y * 360 * (t + 1), z: 12, sx: 1.2 }], 420, 'linear'); await s.dur(300); s.vur(6); await s.dur(110); s.vur(7); await f; s.A.d.don = 0; },
    async dev(s, c) { for (let i = 1; i < 4; i++) { const b = 1 + i * (.14 + c.r() * .05); await s.a([{ sx: b * 1.08, sy: b * .92, x: c.y * 4 }, { sx: b, sy: b, x: 0 }], 170); FX.sars(3 + i * 2); } c.b = 1.4; const p = orta(s.A.el); FX.halka(p.x, p.y, c.ren, 3, 600); },
    async kaybol(s, c) { const p = orta(s.A.el); FX.parla(p.x, p.y, c.ren, 1.8, 420); FX.sac(p.x, p.y, c.soy, 14, 120); await s.a([{ sx: .04, sy: 1.5 }], 150, 'ease-in'); await s.dur(170); const x = c.y * (40 + c.r() * 30); s.A.d = { ...s.A.d, t: 1.16, x, z: 26 }; await s.a([{ t: 1.16, x, z: 34, sx: 1.12, sy: 1.12, yat: -c.y * 26 }], 150, 'ease-out'); await s.a([{ t: 1, x: 0, z: 14, yat: c.y * 24 }], 110, 'ease-in'); s.vur(9); await s.dur(90); await s.a([{ t: .74, x: 0, z: 20 }], 170); },
    async yeralti(s, c) { const p = orta(s.A.el); FX.sac(p.x, p.y + 20, 'toprak', 12, 90); await s.a([{ sy: 1.15, z: 14 }, { sy: 0, sx: 1.2 }], 300, 'ease-in'); for (let i = 1; i < 4; i++) { s.A.d = { ...s.A.d, t: i * .3, x: c.y * (i % 2 ? 12 : -12) }; const q = orta(s.A.el); FX.sars(2 + i); FX.sac(s.A.w ? q.x : 0, q.y, 'toprak', 5, 50); await s.dur(90); } s.A.d = { ...s.A.d, t: .98, x: 0, z: 0, sx: .8, sy: .1 }; s.d([{ z: 90, yat: c.y * -30 }, {}], 460, 'ease-out'); s.vur(9); await s.a([{ t: .96, z: 70, sx: .95, sy: 1.35 }], 200, 'ease-out'); await s.a([{ t: .76, z: 6 }], 220, 'ease-in'); },
    async sek(s, c) { for (let i = 1; i < 4; i++) { await s.a([{ t: i * .3 - .15, z: 40 + i * 14, x: c.y * (i % 2 ? 16 : -16), sy: 1.12, sx: .92 }], 140, 'ease-out'); await s.a([{ t: i * .3, z: 0, x: c.y * (i % 2 ? 20 : -20), sy: .74, sx: 1.22 }], 110, 'ease-in'); FX.sars(3); } s.vur(7); await s.dur(80); },
    async cekic(s, c) { await s.a([{ t: .6, z: 60, yat: -c.y * 60, sx: 1.1, sy: 1.2 }], 280, 'ease-out'); await s.dur(80 + c.r() * 80); await s.a([{ t: .88, z: 4, yat: c.y * 62, sx: 1.2, sy: 1.05 }], 110, 'ease-in'); FX.sars(12); s.vur(11); await s.dur(130); await s.a([{ t: .7, z: 10, yat: 0 }], 160); },
    async sarka(s, c) { for (let i = 0; i < 3; i++) { const y = c.y * (i % 2 ? -1 : 1); await s.a([{ t: .3 + i * .22, x: y * 62, z: 56, yat: y * 34 }, { t: .4 + i * .22, x: 0, z: 14, yat: 0 }], 250, 'ease-in-out'); if (i) s.vur(5 + i); } },
    async daire(s, c) { const x = 58 + c.r() * 16, y = c.y; const f = s.a([{ t: .7, x: x * y, z: 14 }, { t: 1.24, x: x * y, z: 26 }, { t: 1.24, x: -x * y, z: 38 }, { t: .7, x: -x * y, z: 48 }, { t: .8, x: 0, z: 34 }], 640, 'linear'); for (let i = 0; i < 3; i++) { await s.dur(180); s.vur(5); } await f; },
    async titre(s, c) { for (let i = 0; i < 6; i++) await s.a([{ x: (i % 2 ? 5 : -5) * (1 + i * .15), sx: 1 + i * .035, sy: 1 + i * .035, yat: i % 2 ? 3 : -3 }], 55); FX.sars(6); const p = orta(s.A.el); FX.parla(p.x, p.y, c.ren, 1.8, 360); await s.a([{ x: 0 }], 60); },
    async lazer(s, c) { const p = orta(s.A.el); FX.parla(p.x, p.y, c.ren, 1.4, 300); SES.cal('isik', .7); await s.a([{ t: s.A.d.t > .6 ? .3 : .06, z: 22, sx: 1.1, sy: 1.1 }], 200); const n = 9; for (let i = 0; i < n; i++) { const a = orta(s.A.el), b = orta(s.D.el); FX.mermi({ x: a.x, y: a.y }, { x: b.x + Math.sin(i * 1.3) * 16 * c.y, y: b.y }, i % 3 ? c.ren : '#ffffff', 170, 2.1); if (i % 3 === 2) s.vur(5 + i / 3); await s.dur(42); } await s.dur(120); },
    async simsek(s, c, n = 2) { await s.at('simsek', n, 130, { t0: 1, z0: 260, z1: 30, yay: 0, ara: 130, dag: 40, boy: 74 }); s.vur(9); FX.sars(9); },
    async yagmur(s, c, n = 6, ne = 'yildiz') { const o = NES[ne] || {}, f = s.at(ne, n, 330, { boy: 38, dag: 90, don: 240, ...o, t0: .95, z0: 250, z1: 24, yay: 0, ara: 60 }); await s.dur(340); for (let i = 0; i < 3; i++) { s.vur(5 + i); await s.dur(n * 60 / 3); } await f; },
    async at(s, c, n = 3, ne = 'yildiz') { const o = { boy: 38, yay: 50, dag: 40, don: 0, ara: 80, ...NES[ne], t0: s.A.d.t }; await s.a([{ ...s.A.d, yat: -c.y * 16, sx: .92, sy: 1.1 }], 120); s.a([{ ...s.A.d, yat: c.y * 12, sx: 1.08, sy: .95 }, { ...s.A.d, yat: 0, sx: 1, sy: 1 }], 260); const f = s.at(ne, n, 330, o); await s.dur(350); for (let i = 0; i < Math.min(n, 4); i++) { s.vur(5 + i); await s.dur(n * o.ara / Math.min(n, 4)); } await f; },
    async cek(s, c) { const a = orta(s.A.el), b = orta(s.D.el); for (let i = 0; i < 4; i++) { FX.mermi(b, a, c.ren, 210, 1.1); await s.dur(45); } s.d([{ t: .5, z: 24, yat: c.y * 14, sx: 1.1, sy: .9 }, { t: .62, z: 10 }], 300, 'ease-in'); await s.a([{ t: .1, sx: .9, sy: 1.12 }, { t: .3 }], 300); s.vur(8); await s.d([{ t: 1.12, z: 20 }, {}], 260, 'ease-out'); },
    async geri(s, c) { await s.a([{ t: -.3, sx: 1.12, sy: .86, x: c.y * 10 }], 260, 'ease-out'); await s.dur(70 + c.r() * 90); await s.a([{ t: .94, sx: .86, sy: 1.12, z: 10 }], 150, 'ease-in'); FX.sars(8); s.vur(9); await s.dur(70); },
    async kesik(s, c) { c.k = (c.k || 0) + 1; const y = c.y * (c.k % 2 ? 1 : -1); await s.a([{ t: .78, x: y * 50, z: 40, yat: -y * 40 }], 150, 'ease-out'); await s.a([{ t: 1.02, x: -y * 50, z: 16, yat: y * 40 }], 95, 'ease-in'); const p = orta(s.D.el); FX.kesik(p.x, p.y); s.vur(6 + c.k); await s.dur(80); await s.a([{ t: .74, x: 0, z: 14, yat: 0 }], 110); },
    async halka(s, c) { SES.cal('ofke', .4); for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y, i % 2 ? '#ffffff' : c.ren, 2.6 + i * .8, 520); await s.a([{ ...s.A.d, sx: 1.18, sy: 1.18, z: 12 }, { ...s.A.d, sx: 1, sy: 1, z: 6 }], 170); if (i) s.vur(5 + i); } },
    async karart(s, c) { const p = orta(s.A.el); FX.parla(p.x, p.y, '#0a0614', 6, 900); SES.cal('isik', .4); await s.a([{ z: 34, sx: 1.25, sy: 1.25 }], 420); const b = orta(s.D.el); FX.parla(b.x, b.y, c.ren, 1.6, 420); s.vur(6); await s.dur(180); },
    async isin(s, c) { const p = orta(s.A.el); SES.cal('isik', .8); FX.isin(p.x, p.y, c.ren); FX.parla(p.x, p.y, '#ffffff', 2.4, 520); await s.a([{ z: 60, sx: 1.18, sy: 1.18, don: c.y * 360 }], 420, 'ease-out'); s.A.d.don = 0; const b = orta(s.D.el); FX.isin(b.x, b.y, c.ren); s.vur(8); await s.dur(150); }
  };

  // Bitirişten hemen önceki son hamle: bitişin türüne uyar
  const SONCU = {
    ez: (s, c) => s.a([{ t: .92, z: 120 }, { t: .97, z: s.ust, sx: 1.25, sy: .9 }], 330, 'ease-in'),
    firlat: (s, c) => s.a([{ t: .5, z: -2, yat: c.y * 24, sy: .8 }, { t: .97, z: 26, yat: -c.y * 30 }], 300, 'ease-in'),
    parcala: (s, c) => s.a([{ t: .4, z: 40, sx: 1.2, sy: 1.2 }, { t: .97, z: 12, sx: 1.3, sy: 1.3 }], 260, 'ease-in'),
    yut: (s, c) => s.a([{ t: .6, z: 34, sx: 1.4, sy: 1.5 }, { t: .9, z: 10, sx: 1.6, sy: 1.4 }], 320, 'ease-in'),
    sar: (s, c) => s.a([{ t: .8, x: c.y * 50, z: 20 }, { t: 1.2, x: 0, z: 40 }, { t: .84, x: -c.y * 40, z: 50 }, { t: .8, x: 0, z: 20 }], 380, 'linear'),
    yak: async (s, c) => { const f = s.at('alev', 6, 280, { t0: s.A.d.t, z0: 50, z1: 30, yay: 20, ara: 40, dag: 50, boy: 54 }); await s.dur(300); await f; },
    ikiye: async (s, c) => { await s.a([{ t: .7, x: c.y * 60, z: 70, yat: -c.y * 60, sx: 1.15, sy: 1.15 }], 220, 'ease-out'); await s.dur(90); await s.a([{ t: 1.04, x: -c.y * 60, z: 10, yat: c.y * 60 }], 90, 'ease-in'); const p = orta(s.D.el); FX.kesik(p.x, p.y); },
    sel: async (s, c) => { s.at('dalga', 1, 380, { t0: .1, z0: 30, z1: 30, yay: 20, boy: 130 }); await s.a([{ t: .3, z: 30 }, { t: .86, z: 16 }], 380, 'ease-in'); },
    yassi: (s, c) => s.a([{ t: .97, z: 200, sx: 1.2, sy: 1.2 }, { t: .97, z: 200, sx: 1.4, sy: .9 }, { t: .97, z: s.ust, sx: 1.5, sy: .85 }], 440, 'ease-in'),
    toz: (s, c) => s.a([{ t: .8, z: 30, sx: 1.2, sy: 1.2 }, { t: .84, z: 20 }], 260),
    buru: (s, c) => s.a([{ t: .9, z: 26, sx: 1.15, don: c.y * 180 }, { t: .92, z: 10, don: c.y * 360 }], 320, 'ease-in'),
    kuyu: (s, c) => s.a([{ t: .7, z: 90, yat: c.y * 20 }, { t: .84, z: 0, sx: 1.25, sy: .8 }], 300, 'ease-in')
  };
  const oku = t => t.split(' ').map(p => { const [ad, a, b] = p.split(':'); return ad === 'son' ? { ad, tur: a } : isNaN(a || 0) ? { ad, ne: a, n: +b || undefined } : { ad, n: +a || undefined }; });

  for (const d of g.DESTELER) for (const k of d.k) {
    const id = k[0], adim = oku(k[9]), nadir = k[3], r0 = tohum(id)();
    SAHNE.HAREKET[id] = async s => {
      const r = tohum(id), c = { r, y: r() < .5 ? -1 : 1, ren: d.acik, soy: d.soy, id };
      if (nadir > 2) { const p = orta(s.A.el); FX.halka(p.x, p.y, d.acik, 2.6, 620); FX.sac(p.x, p.y, d.soy, 16, 150); await s.a([{ z: 22, sx: 1.14, sy: 1.14, don: r0 > .5 ? 360 : -360 }], 380, 'ease-out'); s.A.d.don = 0; } // nadide kart önce gösterir kendini
      for (const h of adim) {
        if (h.ad !== 'son') { await ADIM[h.ad](s, c, h.n, h.ne); continue; }
        await SONCU[h.tur](s, c); s.A.d.don = 0; await s.son(h.tur, 10 + nadir * 2);
      }
    };
  }
  Object.assign(SAHNE.BITIR, {
    async toz(s) { for (let i = 0; i < 4; i++) { s.sac('kum', 9, 70 + i * 34); await s.d([{ sx: 1 - i * .08, sy: 1 - i * .24, x: (i % 2 ? 5 : -5) }], 130); } await s.d([{ sx: .7, sy: 0 }], 130); },
    async buru(s) { await s.d([{ sx: .8, sy: .7, yat: 30, don: 90 }, { sx: .45, sy: .5, yat: -60, z: 30, don: 200 }, { sx: .22, sy: .26, yat: 200, z: 46 }], 460, 'ease-in'); await s.dur(110); await s.d([{ t: 1.9, z: 150, yat: 900, sx: .2, sy: .2 }, { t: 2.6, z: 0, yat: 1500, sx: 0, sy: 0 }], 460); },
    async kuyu(s) { const q = orta(s.D.el); FX.parla(q.x, q.y + 20, '#08040c', 2.4, 700); s.sac('toprak', 14, 90); await s.d([{ yat: 12, sy: .9 }, { yat: -14, sy: .6, sx: .95 }, { yat: 10, sy: .3, sx: .9 }, { sy: 0, sx: .8 }], 620, 'ease-in'); s.sac('toprak', 10, 60); }
  });
  SAHNE.ADIM = ADIM; SAHNE.SONCU = SONCU;
})(this);
