// Evcil hayvan: barınaktan sahiplen, besle, oyna. Peşinden gelir, arabana biner; köpek kapkaççıyı kovalar.
S.pet = S.pet || null; S.mama = S.mama || 0;
const HAY = {
  kopek: { ad: 'Köpek', s: 1, f: 80, r: [['Sarı', '#c98f4e', '#f1dcb6'], ['Kahverengi', '#7a4a2a', '#d9b48a'], ['Siyah', '#33323a', '#c9a27a'], ['Beyaz', '#ece6da', '#ffffff']], ad_: ['Karabaş', 'Zeytin', 'Çakır', 'Paşa', 'Boncuk'], ses: ['Hav!', 'Hav hav!', 'Vuf!'] },
  kedi: { ad: 'Kedi', s: .6, f: 60, r: [['Tekir', '#8d7a63', '#e2d3bb'], ['Turuncu', '#db8a3c', '#f7e2c2'], ['Siyah', '#2c2b32', '#54525c'], ['Gri', '#8b929c', '#eef0f2']], ad_: ['Pamuk', 'Duman', 'Mırnav', 'Tarçın', 'Minnoş'], ses: ['Miyav!', 'Mırr...', 'Miyaaav!'] }
};
const PT = { x: 0, y: 0, z: 0, yon: 0, faz: 0, hz: 0, ot: 0, dt: 0, kal: 0, sozt: 0, soz: '', sev: 0, ic: 0, var: 0, top: null, hap: 0, tas: 0 }; let hirsizT = 260, HRS = null;
const petK = () => HAY[S.pet.t], petB = () => { const p = S.pet, r = petK().r[p.r]; return p.bb || (Object.defineProperty(p, 'bb', { value: [renk(r[1]), renk(r[2]), renk('#d98b86'), renk('#2b2622'), renk(p.t === 'kedi' ? '#3f8fd0' : '#d0413a')], configurable: true, writable: true }), p.bb); }, petSes = (n = 0) => { const k = S.pet.t === 'kopek'; PT.soz = petK().ses[n]; PT.sozt = 1.8; if (k) { ton(430, 190, .11, .26, 'sawtooth'); if (n) ton(460, 200, .11, .26, 'sawtooth', .2); } else { ton(620, 860, .16, .09, 'triangle'); ton(860, 520, .26, .09, 'triangle', .15); } };
function petOrgu() {
  for (const t of ['kopek', 'kedi']) {
    const k = t === 'kopek', m = (ad, f) => { M[t + ad] = yukle(SK.yeni(o => f(o))); }, B = BYZ, KOY = [30, 26, 26];
    m('G', o => { o.kure(0, .01, -.17, .125, k ? .155 : .13, .2, 14, 9, B, 10); o.kure(0, 0, .02, .11, k ? .125 : .12, .24, 14, 9, B, 10); o.kure(0, .01, .19, .118, .135, .16, 14, 9, B, 10); o.kure(0, -.055, -.2, .085, .1, .13, 10, 7, B, 11); o.cubuk([0, .05, -.27], [0, k ? .21 : .15, -.38], .075, B, 10); o.kure(0, k ? .15 : .105, -.345, .088, .026, .088, 12, 6, B, 14); });
    m('K', o => {
      o.kure(0, .03, -.04, .1, .092, .105, 14, 10, B, 10); if (k) { o.kure(0, -.012, -.16, .052, .044, .09, 12, 8, B, 11); o.kure(0, .012, -.245, .024, .019, .016, 8, 6, KOY); o.kure(0, -.05, -.185, .018, .007, .045, 8, 5, B, 12); for (const s of [-1, 1]) { o.kure(s * .1, .025, -.01, .022, .085, .052, 10, 7, B, 13); o.kure(s * .045, .058, -.122, .016, .018, .01, 8, 6, KOY); o.kure(s * .041, .064, -.13, .005, .005, .004, 6, 4, [255, 255, 255]); } }
      else { o.kure(0, -.012, -.125, .05, .034, .035, 10, 7, B, 11); o.kure(0, .003, -.158, .013, .01, .009, 8, 5, B, 12); for (const s of [-1, 1]) { o.cubuk([s * .062, .09, -.02], [s * .078, .155, -.02], .034, B, 10); o.kure(s * .08, .165, -.02, .016, .035, .012, 8, 6, B, 10); o.kure(s * .045, .045, -.125, .022, .022, .012, 10, 7, [140, 205, 96]); o.kure(s * .045, .045, -.135, .006, .019, .005, 6, 5, KOY); for (const q of [-.4, 0, .4]) o.cubuk([s * .035, -.012, -.15], [s * .13, -.012 + q * .05, -.14], .0022, [245, 245, 245]); } }
    });
    m('Q', o => { const P = k ? [[0, 0, 0], [0, .09, .1], [0, .2, .13], [0, .27, .08]] : [[0, 0, 0], [0, .03, .16], [0, .13, .28], [0, .27, .3], [0, .38, .24]]; for (let i = 0; i < P.length - 1; i++) { o.cubuk(P[i], P[i + 1], k ? .034 - i * .005 : .03 - i * .003, B, i === P.length - 2 ? 11 : 10); o.kure(...P[i + 1], k ? .032 - i * .005 : .029 - i * .003, k ? .032 - i * .005 : .029 - i * .003, .028, 8, 6, B, i === P.length - 2 ? 11 : 10); } });
    m('B', o => { o.kure(0, -.05, 0, .055, .1, .07, 10, 7, B, 10); o.cubuk([0, -.06, .01], [0, -.22, .02], .036, B, 10); o.cubuk([0, -.22, .02], [0, -.39, 0], .028, B, 10); o.kure(0, -.392, -.022, .038, .026, .056, 10, 6, B, 11); });
  }
  M.oyTop = yukle(SK.yeni(o => { o.kure(0, 0, 0, .06, .06, .06, 12, 9, [214, 232, 60]); }));
}
const petKoyul = u => { const y = yanYer(u) || [O.x, O.y, O.z]; [PT.x, PT.y, PT.z] = y; PT.tas = 0; PT.var = 1; };
// Yanında yürüyen herkes (hayvan, çocuk) için ortak yürüyüş: hedefe koşar, takılırsa yanına ışır
function izle(v, tx, tz, uz, hiz, dt) { const dx = tx - v.x, dz = tz - v.z, d = Math.hypot(dx, dz); let h = 0; if (d > uz) { h = Math.min(hiz, 1.6 + (d - uz) * 1.7); v.yon += acifark(v.yon, Math.atan2(dx, -dz)) * Math.min(1, dt * 8); const X = v.x, Zz = v.z; yuru(v, h * dt); v.tas = Math.hypot(v.x - X, v.z - Zz) < h * dt * .3 ? (v.tas || 0) + dt : 0; } else v.tas = 0; v.hz += (h - v.hz) * Math.min(1, dt * 9); v.faz += v.hz * dt * 4.6; return d; }
function petBak(dt) {
  if (!S.pet) { PT.var = 0; return; } if (!(dt > 0)) return; const p = S.pet; PT.sozt -= dt; PT.sev -= dt; PT.dt += dt; if (O.arac || yolcu) { if (!p.bek) PT.ic = 1; if (PT.ic) return; } else if (PT.ic) { PT.ic = 0; petKoyul(1.8); }
  if (!PT.var) { petKoyul(3); PT.yon = O.yon; } const u = uzO(PT.x, PT.z); if (!p.bek && !HRS && (u > 32 || Math.abs(PT.y - O.y) > 5 || PT.tas > 2.5)) petKoyul(u > 32 ? 4 : 2); const ac = p.ac < 12, hz = ac ? 4 : 8.8; let d = 9;
  if (HRS && p.t === 'kopek') { const k = HRS.k; d = izle(PT, k.x, k.z, .7, 9.4, dt); if (PT.dt > 1.1) { PT.dt = 0; petSes(1); } if (d < 1 && !(k.dusuk > 0)) savurK(k, Math.sin(PT.yon) * 4, 2, -Math.cos(PT.yon) * 4, 30); }
  else if (PT.top) { const t = PT.top; if (!t.el) { t.vy -= 14 * dt; const x = t.x + t.vx * dt, z = t.z + t.vz * dt; if (D.dolu(x, t.y - .05, t.z, .06, .12, .05)) t.vx *= -.5; else t.x = x; if (D.dolu(t.x, t.y - .05, z, .06, .12, .05)) t.vz *= -.5; else t.z = z; t.y += t.vy * dt; const y = D.zemin(t.x, t.y + .1, t.z, .05, .1) + .06; if (t.y < y) { t.y = y; t.vy = t.vy < -1.5 ? -t.vy * .5 : 0; const f = Math.max(0, 1 - dt * 2.4); t.vx *= f; t.vz *= f; } t.t += dt; if (t.t > .35) d = izle(PT, t.x, t.z, .3, hz, dt); if (d < .42 && t.y < PT.y + .5) { t.el = 1; SES.koy(); } if (t.t > 14) PT.top = null; } else { d = izle(PT, O.x, O.z, 1.3, hz, dt); const s = petK().s; t.x = PT.x + Math.sin(PT.yon) * .55 * s; t.z = PT.z - Math.cos(PT.yon) * .55 * s; t.y = PT.y + .55 * s; if (d < 1.5) { PT.top = null; PT.sev = 1.6; petSes(0); if (!gunlukVar('petoy')) { gunluk('petoy'); p.sv = Math.min(100, p.sv + 10); ye2(0, 4); } yaptim('petoyna'); tost(`${p.ad} topu getirdi!`, ''); } } }
  else if (p.bek) { PT.hz = 0; } else d = izle(PT, O.x, O.z, 2.1, hz, dt);
  PT.ot += ((PT.hz < .2 && PT.kal > 2.2 ? 1 : 0) - PT.ot) * Math.min(1, dt * 5); PT.kal = PT.hz < .2 ? PT.kal + dt : 0; if (PT.kal > 1 && u < 5 && !p.bek) PT.yon += acifark(PT.yon, Math.atan2(O.x - PT.x, -(O.z - PT.z))) * Math.min(1, dt * 2);
  if (PT.dt > 26) { PT.dt = rs() * 8; if (u < 9) { if (p.ac < 25) { PT.soz = 'Acıktım...'; PT.sozt = 2.5; tost(`${p.ad} acıktı. Telefonda Bugün bölümünden besle.`, ''); } else petSes(rs() * 3 | 0); } }
  hirsizBak(dt);
}
// ---------- kapkaççı: köpeğin varsa ara sıra biri cüzdanını kapar ----------
function hirsizBak(dt) {
  if (HRS) { const k = HRS.k; HRS.t += dt; if (!kisiler.includes(k) || k.rag || k.dusuk > 0 || k.yat) { k.tutK = 0; k.dur = 0; k.calindi = 1; para(HRS.n + uf(35), `${S.pet.ad} hırsızı yakaladı! Paran geri geldi, üstüne ödül verdiler.`); S.pet.sv = Math.min(100, S.pet.sv + 8); yaptim('pethirsiz'); iyilik(2); HRS = null; return; } const d = uzO(k.x, k.z); k.yon += acifark(k.yon, Math.atan2(k.x - O.x, -(k.z - O.z)) + Math.sin(HRS.t * 1.3) * .5) * Math.min(1, dt * 5); yuru(k, 5.4 * dt); k.adim = .85; k.faz += dt * 11; if (d > 95 || HRS.t > 30) { k.tutK = 0; tost('Hırsız kaçtı. Bir dahaki sefere!', 'kotu'); HRS = null; } return; }
  if (S.pet.t !== 'kopek' || S.pet.bek || is || S.ara || S.hapis || O.arac || pan || soz || S.para < 20 || O.y > 6) return; if ((hirsizT -= dt) > 0) return; const l = kisiler.filter(k => k.tip === 'yaya' && !k.dost && !k.cepte && !k.dusuk && !k.takip && !k.tutK && uzO(k.x, k.z) < 12 && Math.abs(k.y - O.y) < 1); if (!l.length) { hirsizT = 6; return; } hirsizT = 420 + rs() * 300; const k = sec(l), y = yanYer(2); if (y) [k.x, k.y, k.z] = y; const n = Math.min(Math.round(uf(40)), Math.round(S.para * .3)); para(-n); k.tutK = 2; k.soz = 'Cüzdan bende!'; k.sozt = 2; HRS = { k, n, t: 0 }; O.sars = .6; hisir(700, 250, .2, .25); tost(`Kapkaççı! ${tl(n)} gitti. ${S.pet.ad} peşinde!`, 'kotu');
}
const petGun = () => { const p = S.pet; if (!p) return; p.ac = Math.max(0, p.ac - 38); if (p.ac < 12) p.sv = Math.max(5, p.sv - 14); };
// ---------- pencereler ----------
function barinak(geri, t = 'kopek') {
  if (S.pet) { panel('Barınak', `<p>Barınaktakiler ${S.pet.ad} için sevindi. Mama buradan alınır; sende ${S.mama} öğün var.</p>`, [mamaAl(() => barinak(geri)), { y: 'Geri', f: geri }]); return; } const H = HAY[t], f = pf(H.f);
  panel('Barınak', `<p>Bir yuva bekliyorlar. Sahiplendiğin peşinden gelir, arabana biner. Köpek, cüzdanını kapan hırsızı da kovalar.</p><label>Adı ne olsun <input id="petad" maxlength="14" value="${sec(H.ad_)}" autocomplete="off"></label>`, [...H.r.map((r, i) => ({ y: `<i class="rk" style="background:${r[1]}"></i> ${r[0]} ${H.ad.toLowerCase()}`, alt: tl(f), sinif: 'ozel', kapali: dilim(f), f() { const ad = temiz($('#petad').value) || sec(H.ad_); para(-f); S.pet = { t, ad, r: i, ac: 80, sv: 40, g: S.gun }; S.mama += 2; PT.var = 0; yaptim('pet'); kaydet(); kapat(); PT.sev = 3; setTimeout(() => S.pet && petSes(1), 600); tost(`${ad} artık seninle! İki öğün mama hediye.`, 'gorev'); } })), { y: t === 'kopek' ? 'Kedilere bak' : 'Köpeklere bak', f: () => barinak(geri, t === 'kopek' ? 'kedi' : 'kopek') }, { y: 'Geri', f: geri }]);
}
const mamaAl = git => ({ y: 'Mama al: 5 öğün', alt: tl(pf(12)), kapali: dilim(pf(12)), f() { para(-pf(12)); S.mama += 5; SES.koy(); kaydet(); git(); } });
function petPanel() {
  const p = S.pet; if (!p) return; const cub = (a, n, c) => `<div class="dcub"><i style="width:${n}%;background:${c}"></i><span>${a} ${Math.round(n)}</span></div>`;
  panel(p.ad, `<p>${petK().r[p.r][0]} ${petK().ad.toLowerCase()} · ${S.gun - p.g + 1} gündür birliktesiniz</p>${cub('Sevgi', p.sv, '#ff7a8a')}${cub('Tokluk', p.ac, '#ffb84d')}`, [
    { y: 'Sev', alt: gunlukVar('petsev') ? '' : 'Sağlığına da iyi gelir', sinif: 'ozel', f() { kapat(); PT.sev = 2.6; petSes(p.t === 'kedi' ? 1 : 0); if (!gunlukVar('petsev')) { gunluk('petsev'); p.sv = Math.min(100, p.sv + 8); ye2(0, 5, 5); } kaydet(); } },
    { y: 'Top at', alt: 'Koşup getirir', kapali: !!(O.arac || p.bek || uzO(PT.x, PT.z) > 12), f() { kapat(); petTop(); } },
    { y: 'Besle', alt: `${S.mama} öğün maman var`, kapali: !S.mama || p.ac > 92, f() { S.mama--; p.ac = Math.min(100, p.ac + 45); p.sv = Math.min(100, p.sv + 3); PT.sev = 1.6; hisir(1800, 900, .3, .1); kaydet(); petPanel(); } }, mamaAl(petPanel),
    { y: p.bek ? 'Gel!' : 'Burada bekle', f() { p.bek = p.bek ? 0 : 1; if (!p.bek && uzO(PT.x, PT.z) > 20) petKoyul(6); kapat(); petSes(0); } }, { y: 'Kapat', f: kapat }]);
}
function petTop() { const c = Math.cos(O.eg), s = Math.sin(O.yon), k = -Math.cos(O.yon); PT.top = { x: O.x + s * .5, y: O.y + O.goz - .15, z: O.z + k * .5, vx: s * 10, vy: 4.4 + Math.sin(O.eg) * 6, vz: k * 10, t: 0 }; YUM.el = 1; hisir(500, 1500, .14, .12); }
const petEt = () => S.pet && !PT.ic && PT.var && uzO(PT.x, PT.z) < 2.6 && Math.abs(PT.y - O.y) < 1.6 && Math.abs(acifark(O.yon, Math.atan2(PT.x - O.x, -(PT.z - O.z)))) < .7 ? { y: `${S.pet.ad}: ilgilen`, f: petPanel } : null;
// ---------- çizim ----------
function petCiz(H, gor, uz, yaz, gol) {
  if (PT.top) H(M.oyTop, PT.top.x, PT.top.y, PT.top.z, PT.top.t * 5, {}); if (!S.pet || PT.ic || !PT.var || !gor(PT, .9, 70)) return; const p = S.pet, k = petK(), s = k.s, d = uz(PT), b = petB(), t = PT.ot, a = Math.min(.75, PT.hz * .14), f = PT.faz, zp = Math.abs(Math.sin(f)) * a * .06, py = .43 - .1 * t + zp, eg = .62 * t + Math.sin(f * 2) * a * .05, c = Math.cos(eg), n = Math.sin(eg), g = d < gol;
  const kon = (m, x, y, z, q, o) => { const [dx, dz] = dunyaya(PT, x * s, z * s); H(M[p.t + m], PT.x + dx, PT.y + y * s, PT.z + dz, PT.yon, { b, q, pv: [0, 0, 0], s, ...o }); }, gv = (x, y, z) => [x, py + y * c - z * n, y * n + z * c];
  kon('G', 0, py, 0, QE(1, 0, 0, eg), { golge: g }); const bas = gv(0, p.t === 'kopek' ? .25 : .19, -.41), bak_ = PT.sev > 0 ? .3 : 0; kon('K', bas[0], bas[1], bas[2], QN(QC(QE(1, 0, 0, bak_ + Math.sin(donZ * 1.7) * .05 - a * .1), QE(0, 0, 1, PT.sev > 0 ? Math.sin(donZ * 5) * .2 : 0))), { golge: g });
  const q = gv(0, .05, .33), sal = Math.sin(donZ * (PT.sev > 0 || PT.hz > .3 ? 15 : p.t === 'kopek' ? 8 : 2)) * (p.t === 'kopek' ? .55 : .3); kon('Q', q[0], q[1], q[2], QE(0, 0, 1, sal));
  for (const [x, z, ph] of [[-.075, -.2, 0], [.075, -.2, PI], [-.08, .2, PI], [.08, .2, 0]]) { const h = gv(x, -.03, z), on = z < 0, w = Math.sin(f + ph) * a * 1.1 * (1 - t) + (on ? 0 : 1.2 * t); kon('B', h[0], h[1] - (on ? 0 : .02 * t), h[2], QE(1, 0, 0, w), { s: [s, on ? s * Math.min(1.25, h[1] / .41) : s, s] }); }
  if (PT.sev > 0) yaz(PT, 1.15 * s, '♥♥♥'.slice(0, 1 + (donZ * 2 % 3 | 0)), 'can'); else if (PT.sozt > 0 && d < 15) yaz(PT, 1.15 * s, PT.soz, 'balon'); else if (d < 7) yaz(PT, 1.05 * s, p.ad, 'ark');
}
