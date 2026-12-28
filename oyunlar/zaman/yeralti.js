// Büyük soygun ve çeteler.
S.soy = S.soy || { gun: -99, n: 0, en: 0 }; S.cete = S.cete || { al: {}, sal: null, yen: 0 };
// ---------- soygun: ekip kur, plan seç, kasayı ileri sararak aç, çantaları doldur, limana kaç ----------
const PLN = {
  gece: { ad: 'Gece sessizliği', not: 'Saat 21.00 ile 06.00 arası. Alarm geç çalar, ganimet normal.', al: 75, kat: 1, uy: () => S.saat >= 1260 || S.saat < 360 },
  baskin: { ad: 'Gündüz baskını', not: 'Her saatte. Alarm hemen çalar ama kasa dolu: ganimet 1,5 katı.', al: 16, kat: 1.5, uy: () => 1 },
  zaman: { ad: 'Zaman planı', not: 'Alarm kısa. İçeride zamanı durdur: alarm da durur. Ganimet 1,25 katı.', al: 34, kat: 1.25, uy: () => 1 }
}, EKP = { sofor: { ad: 'Şoför', not: 'Kapıda hızlı bir araba bekletir, polis izini çabuk kaybeder' }, elektrik: { ad: 'Elektronikçi', not: 'Alarmı 30 saniye geciktirir' }, guclu: { ad: 'Güçlü', not: 'Çantaları iki kat hızlı doldurursunuz' } };
let SG = null, SGs = null; const CNT = [[-5.2, -6.2], [-5.2, -8.2], [-5.2, -10.2], [5.2, -6.2], [5.2, -8.2], [5.2, -10.2]], soyCan = () => SG ? CNT.length - SG.al_.size : 0, soyVar = r => SG && SG.e.some(q => q.r === r), BKX = () => [Y.banka.x, Y.banka.z - 15.5];
const soyKur = () => SGs || (SGs = { p: 'gece', e: {} }), soyAdi = r => { const d = soyKur().e[r]; return !d ? '' : d === 'usta' ? 'Kiralık usta' : (dostB(d) || { ad: '' }).ad; };
function soyPanel() {
  const g = soyKur(), ay = Object.keys(EKP).filter(r => g.e[r]), bek = S.soy.gun + 2 - S.gun, F = ay.filter(r => g.e[r] === 'usta').length * pf(90), b = kulL().length;
  panel('Büyük soygun', `<p>Hedef: Merkez Bankası’nın kasası. Ekibini kur, planını seç, kasayı ileri sararak aç, çantaları doldurup limandaki depoya kaç.</p>${bek > 0 ? `<p><b>Banka tetikte.</b> ${bek} gün sonra yeniden denenebilir.</p>` : ''}${S.soy.n ? `<p>Başarılı soygun: ${S.soy.n} · en büyüğü ${tl(S.soy.en)}</p>` : ''}`, [
    ...Object.keys(PLN).map(k => ({ y: `${g.p === k ? '● ' : ''}Plan: ${PLN[k].ad}`, alt: PLN[k].not, sinif: g.p === k ? 'ozel' : '', f() { g.p = k; soyPanel(); } })),
    ...Object.keys(EKP).map(r => ({ y: `${EKP[r].ad}: ${soyAdi(r) || 'boş'}`, alt: EKP[r].not, f: () => soyEkip(r) })),
    { y: 'Başlat', alt: `${ay.length ? `Ekip ganimetin %${ay.length * 12}’sini alır${F ? `, ustalara peşin ${tl(F)}` : ''}` : 'Tek başına: ganimetin hepsi senin'}${b ? ` · çevrim içi ${b} arkadaşın da çağrılır` : ''}`, sinif: 'ozel', kapali: bek > 0 || !!is || mesgul() || !!CF || !PLN[g.p].uy() || (F > 0 && dilim(F)), f() { if (F) para(-F); soyBasla(g.p, ay.map(r => ({ r, ad: soyAdi(r), id: g.e[r] }))); if (AG.oda) AG.yolla({ t: 'sg', p: g.p }); } },
    { y: 'Geri', f: () => telefon('yeralti') }]);
}
function soyEkip(r) {
  const g = soyKur(), dolu = d => Object.keys(g.e).some(q => q !== r && g.e[q] === d.id), l = S.dost.filter(d => !dolu(d)).slice(0, 8);
  panel(EKP[r].ad, `<p>${EKP[r].not}. Arkadaşların bu işe en az 40 dostlukla gelir.</p>`, [...l.map(d => ({ y: d.ad, alt: `Dostluk ${Math.round(d.p)}`, kapali: d.p < 40, f() { g.e[r] = d.id; soyPanel(); } })), { y: 'Kiralık usta', alt: `Peşin ${tl(pf(90))}`, f() { g.e[r] = 'usta'; soyPanel(); } }, { y: 'Boş bırak', f() { delete g.e[r]; soyPanel(); } }]);
}
function soyBasla(p, e, ortak) {
  if (is || CF) return; SG = { p, e, as: 0, sn: PLN[p].al + (e.some(q => q.r === 'elektrik') ? 30 : 0), cal: 0, al_: new Set(), dol: 0, hangi: -1, ortak: ortak || 0, tik: 0 }; kapat(); SES.gorev(); tost('Soygun başladı. Bankaya git, dikkat çekme.', 'gorev'); const [bx, bz] = BKX();
  if (soyVar('sofor')) { const v = aracKoy('spor', bx + 9, bz + 27, PI / 2, { c: '#22252b', kasa: 0, y: D.zemin(bx + 9, 1, bz + 27) }); if (v) { v.ad = 'Kaçış arabası'; SG.v = v; } }
}
function soyBit(m, ok) { if (!SG) return; const v = SG.v; if (v && v !== O.arac) setTimeout(() => { if (v !== O.arac) sil(v); }, 9000); SG = null; if (m) tost(m, ok ? 'gorev' : 'kotu'); }
const soyAlarm = m => { if (SG.cal) return; SG.cal = 1; SES.siren(); suc(2, m); };
function soyBak(dg, dt) {
  if (!SG) return; if (S.hapis > 0) { soyBit('Soygun bitti: ganimete el konuldu.'); S.soy.gun = S.gun; kaydet(); return; } const [bx, bz] = BKX(), ic = Math.abs(O.x - bx) < 14 && Math.abs(O.z - bz) < 12.5 && O.y < 5;
  if (SG.as === 0 && ic) { SG.as = 1; tost(kapiAcik('kasa') ? 'Kasa zaten açık! Çantaları doldur.' : 'Kasa kapısının önünde zamanı ileri sar.', 'gorev'); }
  if (SG.as === 1 && kapiAcik('kasa')) { SG.as = 2; tost('Kasa açık! Çantaları doldur.', 'gorev'); }
  if (SG.as > 0 && SG.as < 3 && !SG.cal && dg > 0) { const e = Math.ceil(SG.sn); SG.sn -= Math.min(dg, dt); if (SG.sn < 10 && Math.ceil(SG.sn) !== e) SES.tiktak(); if (SG.sn <= 0) soyAlarm('Alarm çalıyor! Polis yolda.'); } else if (SG.cal && ic && (SG.tik -= dt) < 0) { SG.tik = .9; ton(980, 700, .4, .07, 'square'); }
  if (SG.dol > 0) { const c = CNT[SG.hangi]; if (Math.hypot(O.x - bx - c[0], O.z - bz - c[1]) > 2.8) SG.dol = 0; else if ((SG.dol -= dt) <= 0) { SG.dol = 0; soyAldi(SG.hangi); if (AG.oda) AG.yolla({ t: 'sgc', i: SG.hangi }); } }
  if (SG.as === 2 && SG.al_.size && (!ic || !soyCan())) { if (!ic) { SG.as = 3; soyAlarm('Bekçi kasayı boş buldu! Polis yolda.'); tost('Limandaki depoya kaç, önce polisi atlat!', 'gorev'); } }
  if (SG.as === 3) { if (soyVar('sofor') && S.ara) arat += dt * .7; if (uzO(Y.liman.x, Y.liman.z) < 13) { if (S.ara) { if (!SG.uy) { SG.uy = 1; tost('Polis peşinde, depo kapıyı açmıyor. Önce izini kaybettir.', 'olmaz'); } } else soyPay(); } else SG.uy = 0; }
}
function soyAldi(i) { if (!SG || SG.al_.has(i)) return; SG.al_.add(i); SES.para(); if (SG.hangi === i) SG.dol = 0; if (!soyCan()) tost('Kasa boşaldı! Şimdi çık ve kaç.', 'gorev'); }
function soyPay() {
  const t = Math.round(uf(150) * SG.al_.size * PLN[SG.p].kat * (1 + Math.min(3, SG.ortak + kulL().filter(k => k.sg).length) * .2)), pay_ = Math.round(t * .12 * SG.e.length), n = t - pay_; para(n); iyilik(-8); S.soy = { gun: S.gun, n: S.soy.n + 1, en: Math.max(S.soy.en, n) }; for (const q of SG.e) if (dostB(q.id)) dostPuan(dostB(q.id), 8); yaptim('soygun'); if (SG.al_.size === CNT.length) yaptim('soygunT'); haber('Merkez Bankası’nın kasası esrarengiz biçimde boşaltıldı. Görgü tanıkları: “Bir an vardılar, bir an yoktular.”'); parlat('#ffe2a0'); const e = SG.e.map(q => q.ad); soyBit(); panel('Soygun tamam!', `<p class="buyuk">${tl(n)}</p><p>Toplam ganimet ${tl(t)}${e.length ? `. Ekibin payı ${tl(pay_)}: ${e.join(', ')}` : ', hepsi senin'}.</p>`, [{ y: 'Harika', sinif: 'ozel', f: kapat }]); kaydet();
}
const soyHedef = () => { const [bx, bz] = BKX(); if (SG.as === 0) return Y.banka; if (SG.as === 1) return { x: bx, z: bz - 4.6, y: .2 }; if (SG.as === 2 && soyCan()) { let e = null, u = 1e9; CNT.forEach((c, i) => { const d = Math.hypot(O.x - bx - c[0], O.z - bz - c[1]); if (!SG.al_.has(i) && d < u) { u = d; e = c; } }); return { x: bx + e[0], z: bz + e[1], y: .2 }; } return SG.as === 2 ? Y.banka : Y.liman; };
const soyYazi = () => [`Büyük soygun · ${PLN[SG.p].ad}`, SG.as === 0 ? 'Merkez Bankası’na gir' : SG.as === 1 ? 'Kasa kapısının önünde zamanı ileri sar' : SG.as === 2 ? soyCan() ? `Çantaları doldur (${SG.al_.size}/${CNT.length}), istediğin an çık` : 'Bankadan çık!' : S.ara ? 'Polisi atlat, sonra limana git' : 'Ganimeti limandaki depoya götür', SG.as > 0 && SG.as < 3 && !SG.cal ? Math.max(1, SG.sn) : 0];
function soyEt() {
  if (!SG || SG.as !== 2 || O.arac) return null; const [bx, bz] = BKX(); if (SG.dol > 0) return { y: `Dolduruyorsun... ${Math.ceil(SG.dol * 10) / 10} sn`, f() { } };
  for (let i = 0; i < CNT.length; i++) if (!SG.al_.has(i) && Math.hypot(O.x - bx - CNT[i][0], O.z - bz - CNT[i][1]) < 2) return { y: 'Çantayı doldur', f() { SG.hangi = i; SG.dol = soyVar('guclu') ? .8 : 1.6; SES.al(); } }; return null;
}
function soyOlay(v, k, mes) { // ağ iletileri; true: işlendi
  if (v.t === 'sg') { if (!PLN[v.p]) return true; k.sg = 1; if (SG || mes) { tost(`${k.ad} soygun başlattı.`, 'gorev'); return true; } panel('Soygun daveti', `<p>${k.ad} Merkez Bankası’nı soymaya gidiyor. Planı: ${PLN[v.p].ad}. Çantaları birlikte doldurursunuz, ganimet ikinize de yeter.</p>`, [{ y: 'Varım', sinif: 'ozel', f() { kapat(); if (is || mesgul() || CF) return; AG.yolla({ t: 'sgk' }); soyBasla(v.p, [], 1); } }, { y: 'Şimdi olmaz', f: kapat }]); return true; }
  if (v.t === 'sgk') { k.sg = 1; if (SG) tost(`${k.ad} soyguna katıldı!`, 'gorev'); return true; } if (v.t === 'sgc') { const i = v.i | 0; if (SG && i >= 0 && i < CNT.length) soyAldi(i); return true; } return false;
}
// ---------- çeteler ----------
const CETE = [{ ad: 'Kara Kargalar', c: '#3b3b46', k: '#8d7bd6' }, { ad: 'Kızıl Zincir', c: '#c2382e', k: '#ff6a55' }, { ad: 'Mavi Yumruk', c: '#2b62c4', k: '#5aa0ff' }], CSM = { 0: 2, 1: 0, 2: 0, 3: 1, 4: 0, 8: 2, 11: 1, 14: 2, 15: 1 }, SEMTAD = i => D.SEHIR[0].semt[i], semtNo = (x, z) => Math.abs(x) >= 246 || Math.abs(z) >= 246 ? -1 : sinir(Math.floor((x + 240) / 120), 0, 3) + 4 * sinir(Math.floor((z + 240) / 120), 0, 3);
const ceteGelir = i => uf(14 + (i * 7) % 5 * 3), ceteKac = () => Object.keys(S.cete.al).length, ceteDolu = i => i in CSM && (!S.cete.al[i] || (S.cete.sal && S.cete.sal.i === i)); let CF = null, CK_ = { i: -1, l: [] };
const cYer = {}; function ceteYer(i) { if (cYer[i]) return cYer[i]; const cx = -240 + 60 + (i % 4) * 120, cz = -240 + 60 + (i >> 2) * 120; let e = null; for (let r = 9.5; r < 26 && !e; r += 1.5) for (let q = 0; q < 16 && !e; q++) { const a = q / 16 * 6.283, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (Math.abs(x - cx) < 7.5 || Math.abs(z - cz) < 7.5) continue; let ok = 1; for (const [u, w] of [[0, 0], [1.8, 0], [-1.8, 0], [0, 1.8], [0, -1.8]]) if (D.dolu(x + u, .17, z + w, .4)) ok = 0; if (ok) e = { x, z, y: .17, yon: Math.atan2(cx - x, -(cz - z)) }; } return cYer[i] = e || { x: cx + 8, z: cz + 8, y: .17, yon: 0 }; }
function ceteUye(i, a, lider) { const c = CETE[CSM[i]], p = ceteYer(i), r = lider ? .2 : 2.1, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r; const k = { tip: 'yaya', id: 'cete', ad: lider ? `${c.ad} lideri` : c.ad, x, z, y: D.zemin(x, .6, z), yon: p.yon, faz: 0, adim: 0, sozt: 0, dur: 9, dusuk: 0, tur: 0, hiz: 1, selam: 1e9, sevgi: 0, i: 0, j: 0, k: 0, cete: i, lider, hp: lider ? 8 : 3, b: boya([c.c, '#23232b', sec(TEN), sec(SAC.slice(0, 3)), '#16161a']) }; kisiler.push(k); return k; }
function ceteTopla() { for (const k of CK_.l) if (!k.rag || uzO(k.x, k.z) > 40) sil(k); CK_ = { i: -1, l: [] }; }
function ceteBak(dg) {
  if (!(dg > 0)) return; const i = semtNo(O.x, O.z), p = i in CSM ? ceteYer(i) : null;
  if (CK_.i >= 0 && !CF && (CK_.i !== i || !ceteDolu(CK_.i))) { if (uzO(ceteYer(CK_.i).x, ceteYer(CK_.i).z) > 95 || !ceteDolu(CK_.i)) ceteTopla(); }
  if (CK_.i < 0 && p && ceteDolu(i) && uzO(p.x, p.z) < 80 && !S.hapis) { CK_ = { i, l: [0, 1, 2, 3].map(q => ceteUye(i, q * 1.57 + .5)).concat(ceteUye(i, 0, 1)) }; }
  for (const k of CK_.l) { if (!CF && !(k.dusuk > 0) && !(k.sarsT > 0)) { k.hedef = null; k.sapma = 0; k.takip = 0; if (k.kavga > 0) { ceteBasla(1); break; } k.dur = 2; k.adim = 0; if (k.hp < (k.lider ? 8 : 3)) ceteBasla(1); else if (uzO(k.x, k.z) < 9 && !CK_.l.some(q => q.sozt > 0) && Math.random() < dg * .25) { k.yon = Math.atan2(O.x - k.x, -(O.z - k.z)); soyle2(k, sec(['Burası bizim mahalle.', 'Yolunu mu şaşırdın?', 'Buradan haraçsız geçilmez.', 'Ne bakıyorsun?'])); } } }
  if (!CF) return; const f = CF, y = ceteYer(f.i); f.t += dg; if (S.can <= 0 || S.hapis > 0 || uzO(y.x, y.z) > 62) { CF = null; for (const k of CK_.l) { k.kavga = 0; } ceteTopla(); tost('Çete kavgası yarım kaldı. Hazır olunca geri dön.', 'kotu'); return; }
  let ay = 0; for (const k of f.el) { if (k.dusuk > 0) { k.dusuk = 99; k.yat = true; continue; } ay++; k.takip = 0; k.sapma = 0; k.hedef = null; const u = uzO(k.x, k.z); if (u < 13 && !O.arac && !(k.sarsT > 0)) { k.kavga = 5; k.dur = 0; } else if (!(k.sarsT > 0)) { k.kavga = 0; k.dur = 0; k.yon += acifark(k.yon, Math.atan2(O.x - k.x, -(O.z - k.z))) * Math.min(1, dg * 6); if (u > 4) { yuru(k, 3.6 * dg); k.faz += dg * 9; k.adim = .75; } k.dur = .05; } }
  if ((f.yt -= dg) < 0) { f.yt = 2.4; const h = f.el.filter(k => !(k.dusuk > 0)), d = kisiler.find(k => k.dost && k.takip > 0 && !(k.dusuk > 0) && uzO(k.x, k.z) < 14); if (d && h.length) { const k = sec(h); yarala(k, 1, [k.x - d.x, 0, k.z - d.z], 'dost'); d.soz = sec(['Al sana!', 'Arkandayım!', 'Yetiştim!']); d.sozt = 1.6; SES.carp(); } }
  if (!ay) { if (!f.lid) { f.lid = 1; const k = CK_.l.find(q => q.lider); if (k && !(k.dusuk > 0)) { f.el = [k]; k.hp = 8; k.dur = 0; soyle2(k, 'Adamlarımı yendin. Sıra bende!'); tost(`${CETE[CSM[f.i]].ad} lideri geliyor!`, 'gorev'); return; } } ceteKazan(); }
}
const soyle2 = (k, t) => { k.soz = t; k.sozt = 3; };
function ceteBasla(sessiz) { const i = CK_.i; if (i < 0 || CF || is || SG) return; const L = CK_.l.find(k => k.lider); CF = { i, t: 0, yt: 3, lid: 0, el: CK_.l.filter(k => !k.lider) }; if (L && L.kavga > 0) { L.kavga = 0; } kapat(); SES.gorev(); tost(sessiz ? 'Çeteyi kızdırdın!' : 'Kapışma başladı! Zaman gücünü de kullanabilirsin.', 'gorev'); }
function ceteKazan() {
  const f = CF, i = f.i, sav = S.cete.sal && S.cete.sal.i === i; CF = null; S.cete.al[i] = S.cete.al[i] || S.gun; if (sav) S.cete.sal = null; S.cete.yen++; for (const k of CK_.l) setTimeout(() => sil(k), 12000); CK_ = { i: -1, l: [] }; para(uf(sav ? 60 : 90)); iyilik(sav ? 4 : 7); parlat('#c9ffd0'); yaptim('cete'); if (ceteKac() === Object.keys(CSM).length) yaptim('ceteT'); haber(sav ? `${SEMTAD(i)} halkı saldırıyı püskürttü.` : `${SEMTAD(i)} artık ${CETE[CSM[i]].ad} çetesinden kurtuldu. Esnaf teşekkür etti.`); kaydet();
  panel(sav ? 'Semtini korudun!' : `${SEMTAD(i)} senin!`, `<p>${sav ? 'Çete geldiği gibi gitti.' : `Esnaf sana her gün ${tl(ceteGelir(i))} koruma payı verecek.`} Aldığın semt: ${ceteKac()}/${Object.keys(CSM).length}</p>`, [{ y: 'Tamam', sinif: 'ozel', f: kapat }]);
}
function ceteEt() { if (CF || CK_.i < 0 || O.arac) return null; const y = CK_.l.some(k => !(k.dusuk > 0) && uzO(k.x, k.z) < 3 && Math.abs(k.y - O.y) < 2); return y ? { y: `${CETE[CSM[CK_.i]].ad}: meydan oku`, f: cetePanel } : null; }
function cetePanel() { const i = CK_.i, c = CETE[CSM[i]]; panel(c.ad, `<p class="buyuk">Bu mahalle bizim. Beğenmiyorsan gel al.</p><p>${SEMTAD(i)}: 4 kişi ve liderleri. Kazanırsan her gün ${tl(ceteGelir(i))}. Yanında gezen arkadaşların da yardım eder.</p>`, [{ y: 'Kapışalım', sinif: 'ozel', kapali: !!is || !!SG || S.can < 30, alt: S.can < 30 ? 'Önce biraz iyileş' : '', f: () => ceteBasla() }, { y: 'Sonra', f: kapat }]); }
function ceteGun(not_) {
  const l = Object.keys(S.cete.al); if (S.cete.sal) { const i = S.cete.sal.i; S.cete.sal = null; if (rs() < .6) { delete S.cete.al[i]; not_.push(`${SEMTAD(i)} yeniden çetenin eline geçti`); } else not_.push(`${SEMTAD(i)} halkı saldırıya dayandı`); } let t = 0; for (const i of Object.keys(S.cete.al)) t += ceteGelir(+i); if (t) { para(t, '', 'Semt geliri'); not_.push(`semtlerden +${tl(t)}`); }
  if (l.length > 1 && rs() < .28) { const a = Object.keys(S.cete.al); if (a.length) { const i = +sec(a); S.cete.sal = { i }; not_.push(`${CETE[CSM[i]].ad} ${SEMTAD(i)} semtine saldırıyor, bugün savun`); } }
}
function yeraltiTel() {
  const l = [{ y: 'Büyük soygun', alt: SG ? 'Şu an sürüyor' : 'Ekip kur, plan seç', sinif: 'ozel', kapali: !!SG, f: soyPanel }]; if (SG) l.push({ y: 'Soygundan vazgeç', f() { if (SG.al_.size) S.soy.gun = S.gun; soyBit('Soygundan vazgeçtin.'); telefon('yeralti'); } });
  for (const i in CSM) { const c = CETE[CSM[i]], b = S.cete.al[i], s = S.cete.sal && S.cete.sal.i === +i, p = ceteYer(+i); l.push({ y: `${SEMTAD(i)}${b ? s ? ': saldırı altında!' : ': senin' : ''}`, alt: `${b && !s ? 'Günde' : c.ad + ' · günde'} ${tl(ceteGelir(+i))}${b && !s ? '' : ' · yolu göster'}`, sinif: s ? 'ozel' : '', kapali: !!b && !s, f: () => yolGoster(p, `${c.ad}, ${SEMTAD(i)}`) }); }
  return { h: `<h2>Soygun ve çeteler</h2><p>Zaman şehrinde ${Object.keys(CSM).length - ceteKac()} semt çetelerin elinde, ${ceteKac()} semt senin. Semtini aldığın her yerden her gün para gelir. Çeteler bazen geri almaya kalkar, o gün gidip savunman gerekir.</p>`, l };
}
const ceteHarita = (x, p, k, bu) => { for (const i in CSM) { const b = S.cete.al[i], s = S.cete.sal && S.cete.sal.i === +i, [u, v] = p(-240 + (i % 4) * 120, -240 + (i >> 2) * 120); x.globalAlpha = bu ? .34 : .26; x.fillStyle = b && !s ? '#3fce74' : CETE[CSM[i]].k; x.fillRect(u, v, 120 * k, 120 * k); x.globalAlpha = 1; } };
// ---------- ortak kancalar ----------
const ekHedef = () => SG ? soyHedef() : CF ? CF.el.find(k => !(k.dusuk > 0)) || null : null, ekYazi = () => SG ? soyYazi() : CF ? [`${SEMTAD(CF.i)} için kapışma`, CF.lid ? 'Lideri yen' : `Çeteyi yen (${CF.el.filter(k => k.dusuk > 0).length}/${CF.el.length})`, 0] : null;
function yeraltiOrgu() {
  M.canta = yukle(SK.yeni(o => { o.kutu(0, 0, 0, .75, .42, .42, [58, 64, 58]); o.kutu(0, .42, 0, .68, .05, .36, [40, 46, 42]); for (const e of [-.16, .16]) { o.cubuk([-.2, .44, e], [-.12, .62, e * .4], .02, [30, 32, 30]); o.cubuk([-.12, .62, e * .4], [.12, .62, e * .4], .02, [30, 32, 30]); o.cubuk([.12, .62, e * .4], [.2, .44, e], .02, [30, 32, 30]); } for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) o.kutu(-.24 + i * .16, .47 + j * .05, (i % 2) * .08 - .04, .15, .045, .09, [120, 176, 112]); }));
  M.deste = yukle(SK.yeni(o => { o.kutu(0, 0, 0, 1.1, .12, .9, [150, 112, 70], 16); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { o.kutu(-.39 + i * .26, .12 + j * .13, -.27 + k * .27, .24, .12, .24, [118 + (i + j) % 3 * 8, 174, 112]); o.kutu(-.39 + i * .26, .125 + j * .13, -.27 + k * .27, .06, .122, .245, [236, 228, 206]); } }));
  M.bayrakC = yukle(SK.yeni(o => { o.boru([[0, 0, 0, .06, .06], [4.2, 0, 0, .04, .04], [4.3, 0, 0, .07, .07], [4.36, 0, 0, .01, .01]], 8, [90, 96, 104], 17); for (const s of [1, -1]) { const n = 6, q = i => [i / n * 1.7, Math.sin(i * 1.1) * .09]; for (let i = 0; i < n; i++) { const [a, b] = q(i), [c, d] = q(i + 1), P4 = [[a, 3, b], [c, 3, d], [c, 4.1, d], [a, 4.1, b]]; if (s < 0) P4.reverse(); o.dort(...P4, 0, 0, s, BYZ, 10); } } }));
}
function yeraltiCiz(H, gor, uz, yaz, gol) {
  if (SG && SG.as < 3 && uz(Y.banka) < 70) { const [bx, bz] = BKX(); CNT.forEach((c, i) => { const v = { x: bx + c[0], z: bz + c[1], y: .2 }; if (!gor(v, 1, 60)) return; if (SG.al_.has(i)) return; H(M.deste, v.x, v.y, v.z, PI / 2, { golge: 1 }); if (SG.hangi === i && SG.dol > 0) H(M.canta, v.x - Math.sign(c[0]) * .95, v.y, v.z, PI / 2, {}); }); }
  if (Math.abs(O.x) < 400 && Math.abs(O.z) < 400) for (const i in CSM) { const p = ceteYer(+i); if (gor(p, 5, 130)) { const b = S.cete.al[i] && !(S.cete.sal && S.cete.sal.i === +i); H(M.bayrakC, p.x + Math.sin(p.yon) * -1.3, p.y, p.z + Math.cos(p.yon) * 1.3, p.yon + 1.2 + Math.sin(donZ * 1.3) * .12, { b: [renk(b ? '#3fce74' : CETE[CSM[i]].k), BYZ], golge: uz(p) < gol }); } }
}
