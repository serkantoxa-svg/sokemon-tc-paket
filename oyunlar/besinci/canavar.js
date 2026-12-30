// Nöbetçi'nin gövdesi ve duruşları. İnsan iskeletini kullanır; 1.6 kat büyük.
const NOB = (() => {
  const { TP, OL, CK, N3, iki, UK, OK } = INS, O = [];
  function ac(k) { if (O[k]) return O[k]; const s = atob(MODELLER.nobetci[k]), u = Uint8Array.from(s, c => c.charCodeAt(0)), d = new DataView(u.buffer), n = d.getUint32(0, true), t = d.getUint32(4, true), v = new Float32Array(n * 14); for (let i = 0; i < n; i++) { const b = 8 + i * 14, o = i * 14; for (let j = 0; j < 3; j++) { v[o + j] = d.getInt16(b + j * 2, true) / 16000; v[o + 3 + j] = d.getInt8(b + 6 + j) / 127; } v[o + 6] = u[b + 9]; v[o + 7] = u[b + 10]; v[o + 8] = u[b + 11] / 255; v[o + 10] = u[b + 12]; v[o + 11] = v[o + 12] = v[o + 13] = u[b + 13] / 255; } return O[k] = CIZ.orgu(v, new Uint16Array(u.buffer.slice(8 + n * 14, 8 + n * 14 + t * 2))); }
  const kar = (a, b, t) => a + (b - a) * t, kar3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // uzan: kolları ileri; yaz: defter; tut: iki elle kavra; ur: titreme
  function poz(E, i) { const s = CIZ.saat, g = Math.min(1, Math.abs(i.hiz) / 2.5); for (const t of [0, 1]) { const y = t ? 1 : -1, sh = E[1 + t], w = i.w0 + t * 2.1; let el = E[7 + t], h2 = TP(sh, [y * (.07 + .03 * Math.sin(s * .9 + w)), -.50, -.07 + Math.sin(s * .7 + w) * .02 - g * .05 * Math.cos(i.faz * 6.283 + t * 3.14)]); el = h2; let ka = [y * .9, -.1, .6];
      if (i.uzan) { const q = i.uzan, h = [sh[0] * .45 + Math.sin(s * 9 + w) * .015, sh[1] + .02 + t * .05 + Math.sin(s * 11 + w) * .02, sh[2] - .52]; el = kar3(el, h, q); ka = [y * 1, -.55, .1]; } if (i.tut) { el = kar3(el, [y * .07, sh[1] - .10, sh[2] - .40], i.tut); ka = [y, -.3, 0]; } if (i.yaz) { el = kar3(el, t ? [.02 + Math.sin(s * 13) * .02, sh[1] - .22 + Math.sin(s * 17) * .01, -.30] : [-.04, sh[1] - .26, -.30], i.yaz); ka = [y, -.6, .2]; } if (i.duvar && t === i.duvar - 1) { el = [y * .42, sh[1] + .12, -.18]; ka = [y * .3, -1, .2]; }
      const [d, e] = iki(sh, el, UK, OK, ka); E[5 + t] = d; E[7 + t] = e; }
    const tk = i.tik > 0 ? Math.sin(s * 60) * .25 * i.tik : 0; E.bas = [(i.bas[0] || 0) + tk * .6 + Math.sin(s * .63 + i.w0) * .10, (i.bas[1] || 0) + (i.egik || 0) * .55 + tk * .3, (i.bas[2] || 0) + Math.sin(s * .47 + i.w0) * .12 + tk]; }
  function yeni(o = {}) { const i = INS.yeni({ o: ac(CIZ.kalite ? 0 : 1), canavar: 1, boy: 1.6, w0: Math.random() * 6, egik: .12, uzan: 0, tut: 0, yaz: 0, tik: 0, poz, ...o }); return i; }
  return { yeni, ac };
})();
