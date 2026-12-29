// Gariplikler. Her biri: id, ad (deftere yazılır), kur (koridor kurulurken), her (her karede), afis (önceden çizilen afişler), tehlike.
const GARIP = (() => {
  const L = [], ek = (id, ad, o) => L.push({ id, ad, ...o }), P = id => OY.parca[id], M = MT, hep = f => [0, 1, 2, 3, 4, 5].map(f), kac = () => OY.o, uz = (x, z) => Math.hypot(OY.o.x - x, OY.o.z - z), don = (h, a) => { let d = (h - a) % 6.28318; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return d; }, yn = (dx, dz) => Math.atan2(dx, -dz);
  const cerceve = (i, m) => { for (const k of ['cer', 'afis']) P(k + i).M = m; };
  // ---------- afişler ----------
  ek('goz', 'Afişteki göz seni izliyor', { her(A) { const z = GEO.AF[5], dz = OY.o.z - z, x = Math.max(-1, Math.min(1, -dz / 3.2)); if (Math.abs((A.gx ?? 9) - x) > .06 && Math.abs(dz) < 13) { A.gx = x; CIZ.afis(5, YZ.afis[5]({ x, y: 0, buyuk: Math.abs(dz) < 1.4 })); } } });
  ek('kapaligoz', 'Afişteki göz kapalı', { afis: () => ({ 5: YZ.afis[5]({ kapali: 1 }) }) });
  ek('bos', 'Bütün afişler boş', { afis: () => { const b = YZ.bos(); return Object.fromEntries(hep(i => [i, b])); } });
  ek('ayni', 'Bütün afişler aynı', { afis: () => { const b = OY.asil[2]; return Object.fromEntries([0, 1, 3, 4, 5].map(i => [i, b])); } });
  ek('tersafis', 'Bir afiş baş aşağı', { kur() { const i = OY.rs() * 6 | 0; P('afis' + i).uv = [-1, -1, 1, 1]; } });
  ek('buyuyen', 'Afiş sen yaklaştıkça büyüyor', { kur(A) { A.b = 1; }, her(A, dt) { const i = 3, z = GEO.AF[i], h = Math.max(1, Math.min(1.72, 1 + (9 - Math.abs(OY.o.z - z)) * .095)); A.b += (Math.max(A.b, h) - A.b) * Math.min(1, dt * .9); const m = M.cevre(-2, 1.2, z, 0, 0, 0, A.b); cerceve(i, m); } });
  ek('eksikafis', 'Bir afiş eksik', { kur() { const i = 1 + (OY.rs() * 4 | 0); P('cer' + i).gizli = P('afis' + i).gizli = 1; } });
  ek('aynayazi', 'Afişlerdeki yazılar ters', { kur() { hep(i => { P('afis' + i).uv = [-1, 1, 1, 0]; }); } });
  ek('kediyok', 'Pamuk afişte yok', { afis: () => ({ 2: YZ.afis[2]({ yok: 1 }) }) });
  ek('kayipadam', 'Kayıp ilanındaki kişi yanından geçti', { afis: () => ({ 2: YZ.afis[2]({ yok: 1, adam: 1, ad: 'BENİ GÖRDÜN MÜ?', s: 'Her gün buradan geçerdi.', s2: 'Sekiz yıldır eve dönmedi.' }) }) });
  ek('geridon', 'Afişlerde GERİ DÖN yazıyor', { afis: () => { const b = YZ.geri(); return Object.fromEntries(hep(i => [i, b])); } });
  ek('sende', 'Afişlerde aynı yüz', { afis: () => { const b = YZ.ayni(); return Object.fromEntries(hep(i => [i, b])); } });
  ek('donen', 'Afişteki yüz sana dönüyor', { kur(A) { A.t = 0; A.k = INS.yeni({ kadin: 1 }); }, her(A, dt) { const z = GEO.AF[1], dz = OY.o.z - z; if (Math.abs(dz) > 9) return; const h = Math.max(-1.15, Math.min(1.15, Math.atan2(-dz, Math.max(.6, OY.o.x + 2)))); A.h = (A.h || 0) + (h - (A.h || 0)) * Math.min(1, dt * 3); A.t -= dt; if (A.t > 0 || Math.abs(A.h - (A.s ?? 9)) < .015) return; A.t = CIZ.kalite > 1 ? .05 : .16; A.s = A.h; A.k.bas = [A.h, 0, 0]; INS.yuru(A.k, 0); CIZ.afis(1, YZ.afis[1]({ por: OY.portreAl(A.k), s: 'Şimdi neden gülmüyorsun?' })); } });
  // ---------- yolcu ----------
  const ad = (id, a, o) => ek(id, a, { adam: 1, ...o });
  ad('yuzsuz', 'Yolcunun yüzü yok', { kur(A) { A.a.yuzsuz = 1; } });
  ad('dev', 'Yolcu çok uzun', { kur(A) { A.a.boy = 1.42; A.a.v = 1.05; } });
  ad('cuce', 'Yolcu küçücük', { kur(A) { A.a.boy = .45; A.a.v = .9; } });
  ad('gerigeri', 'Yolcu geri geri yürüyor', { kur(A) { A.a.gerigeri = 1; A.a.v = .95; } });
  ad('ikiz', 'İki aynı yolcu', { kur(A) { const b = OY.yolcu(); b.x = -A.a.x; b.iz = -A.a.iz; b.z = A.a.z; b.faz = A.a.faz; OY.kisi.push(b); } });
  ad('kalabalik', 'Aynı yolcudan bir kuyruk', { kur(A) { for (let i = 1; i < 5; i++) { const b = OY.yolcu(); b.z = A.a.z - i * 1.15; b.faz = i * .13; OY.kisi.push(b); } } });
  ad('duvar', 'Yolcu yüzünü duvara dönmüş', { kur(A) { const a = A.a; a.canta = 0; a.dav = () => { a.hiz = 0; }; a.x = 1.62; a.z = -22.0; a.yon = Math.PI / 2; a.egik = .02; a.bas = [0, -.25, 0]; } });
  ad('bakan', 'Yolcu gözünü senden ayırmıyor', { kur(A) { const a = A.a; a.dav = (i, dt) => { i.hiz = 0; const h = don(yn(OY.o.x - i.x, OY.o.z - i.z), i.yon); i.bas = [Math.max(-1.35, Math.min(1.35, h)), .05, Math.abs(h) > .9 ? h * .12 : 0]; if (Math.abs(h) > 1.3) i.yon += don(i.yon + h, i.yon) * Math.min(1, dt * .8); }; a.x = 1.1; a.z = -14.6; a.yon = Math.PI; a.canta = 0; } });
  ad('takip', 'Yolcu dönüp peşine takıldı', { kur(A) { A.a.dav = (i, dt) => { const u = uz(i.x, i.z); if (!A.d && i.z > OY.o.z + 1.2) A.d = 1; if (!A.d) return OY.duzYuru(i, dt); const h = yn(OY.o.x - i.x, OY.o.z - i.z), f = don(h, i.yon); i.yon += f * Math.min(1, dt * 4); i.v2 = (i.v2 || 0) + ((u > 1.9 ? Math.min(2.2, u * .75) : 0) - (i.v2 || 0)) * Math.min(1, dt * 5); i.hiz = i.v2; i.bas = [Math.max(-.9, Math.min(.9, f)), .06, 0]; i.x += Math.sin(i.yon) * i.hiz * dt; i.z -= Math.cos(i.yon) * i.hiz * dt; }; } });
  ad('kosan', 'Yolcu üstüne koştu', { tehlike: 1, kur(A) { A.a.canta = 0; A.a.z = -29; A.a.x = 0; A.a.iz = 0; A.a.dav = (i, dt) => { if (!A.k) { i.hiz = 0; i.yon = Math.PI; if (OY.o.z < -8.5) { A.k = 1; A.t = .9; SES.cal('kovala'); OY.sars = .4; } return; } A.t -= dt; const h = yn(OY.o.x - i.x, OY.o.z - i.z); if (A.t > 0) { i.bas = [Math.sin(A.t * 30) * .1, .1, .35]; return; } i.yon += don(h, i.yon) * Math.min(1, dt * 9); i.hiz += (5.0 - i.hiz) * Math.min(1, dt * 3); i.bas = [0, .15, 0]; i.x += Math.sin(i.yon) * i.hiz * dt; i.z -= Math.cos(i.yon) * i.hiz * dt; if (uz(i.x, i.z) < .85) OY.yakalan('Koşmadan önce durmuştu.'); }; } });
  ad('tavanda', 'Yolcu tavanda yürüyor', { kur(A) { A.a.ters = 1; A.a.y = GEO.Y; A.a.canta = 0; A.a.iz = A.a.x = .9; } });
  ad('kadin', 'Yolcu başka biri', { kur(A) { const b = OY.yolcu(1); OY.kisi[0] = b; A.a = b; } });
  ad('bassiz', 'Yolcunun başı yok', { kur(A) { A.a.kafa = .004; } });
  ad('yalnizyansi', 'Yerde bir gölge yürüyor, sahibi yok', { kur(A) { A.a.yalnizYansi = 1; } });
  ad('golge', 'Yolcu kapkara', { kur(A) { A.a.golge = 1; A.a.canta = 0; A.a.sessiz = 1; } });
  ad('basbuyuk', 'Yolcunun başı kocaman', { kur(A) { A.a.kafa = 1.9; } });
  ad('karoadam', 'Duvarda karodan bir insan', { kur(A) { const a = A.a; a.dav = i => { i.hiz = 0; const u = uz(i.x, i.z); i.x = 2.0 - .16 * Math.min(1, Math.max(0, (8 - u) / 6)); }; a.karo = 1; a.canta = 0; a.golgesiz = 1; a.x = 2.0; a.z = -10.4; a.yon = -Math.PI / 2; } });
  ad('oturan', 'Bankta biri oturuyor, yüzü sana dönük', { kur(A) { const a = A.a; a.canta = 0; a.x = 1.56; a.z = -16.8; a.yon = -Math.PI / 2; a.dav = i => { i.hiz = 0; const h = don(yn(OY.o.x - i.x, OY.o.z - i.z), i.yon); i.bas = [Math.max(-1.3, Math.min(1.3, h)), 0, h * .1]; }; a.poz = E => OY.otur(E); } });
  // ---------- kapılar ----------
  ek('aralik', 'Kapı aralık, içeride biri var', { kur(A) { A.i = 1; A.a = .02; OY.goster('goz0', 1); }, her(A, dt) { const z = GEO.KA[1], u = uz(1.9, z); if (u < 5.5 && !A.s) { A.s = 1; SES.cal('gicir', [1.9, 1.2, z]); } if (A.s) A.a += (.42 - A.a) * Math.min(1, dt * 1.1); OY.kapiAc(1, A.a); const g = u < 1.6 ? 0 : 1; for (const [k, dx] of [['goz0', 0], ['goz1', 0]]) { const e = P(k); e.gizli = !g || A.a < .12; e.M = M.yer(1.94, 1.52, z - .40 + .03, 0); } } });
  ek('kapiyok', 'Bir kapı yok olmuş', { kur() { const i = OY.rs() * 3 | 0; for (const k of ['kasa', 'kapi', 'levha', 'karan', 'kol']) P(k + i).gizli = 1; } });
  ek('kolyeri', 'Kapı kolu yanlış yerde', { kur() { const i = OY.rs() * 3 | 0; P('kol' + i).M = M.yer(1.965, 1.05, GEO.KA[i] + .30, Math.PI, 1); P('kol' + i).M = M.yer(1.965, 1.62, GEO.KA[i] - .06, 0); } });
  ek('kapivuran', 'Kapının arkasından biri vuruyor', { kur(A) { A.t = 1; }, her(A, dt) { const z = GEO.KA[2], u = uz(1.9, z); if (u > 9) return; A.t -= dt; if (A.t < 0) { A.t = OY.rs() < .5 ? .28 : 1.6 + OY.rs() * 1.5; A.d = 1; SES.cal('kapi', [1.9, 1.3, z], 1.2); if (u < 3) OY.sars = .12; } A.d = Math.max(0, (A.d || 0) - dt * 9); OY.kapiAc(2, A.d * .012); P('kol2').M = M.carp(M.yer(1.965, 1.02, z - .42, 0, 1, null, null, A.d * .5), M.bir()); } });
  ek('levha', 'Kapı levhasında SEN yazıyor', { tab: () => ({ 0: YZ.levha('SEN', 'İçeride bekleniyorsun') }) });
  ek('minikapi', 'Bir kapı küçücük', { kur() { const i = 0, m = M.carp(M.yer(1.985, 0, GEO.KA[i], 0, 1, .45, .45), M.yer(-1.985, 0, -GEO.KA[i])); for (const k of ['kasa', 'kapi', 'levha', 'karan']) P(k + i).M = m; P('kol' + i).M = M.carp(m, OY.kolM(i)); } });
  // ---------- ışık ----------
  ek('sonus', 'Bütün ışıklar söndü', { her(A, dt) { if (!A.k && OY.o.z < -13) { A.k = 1; SES.cal('sonme', [0, 2.8, OY.o.z]); OY.sars = .1; } if (A.k) { A.t = (A.t || 0) + dt; OY.isik = [.016, .016, Math.max(0, .5 - A.t * .7) + .05]; if (A.t > 1.2) OY.gozAl = .62; } } });
  ek('kirmizi', 'Kırmızı ışık yandı', { her(A) { if (OY.o.z < -9) A.k = 1; if (A.k) { const s = .75 + .25 * Math.sin(OY.t * 3.2); OY.isik = [.003, .003, .05]; OY.kirm = 1.25 * s; OY.lambaK = 1; } } });
  ek('tekduze', 'Lambaların yarısı yanmıyor', { her() { OY.isik = [1, 0, 1]; } });
  ek('titrek', 'Işıklar titriyor', { her(A, dt) { A.t = (A.t || 0) - dt; if (A.t < 0) { A.t = .03 + OY.rs() * .16; A.v = OY.rs() < .45 ? .12 + OY.rs() * .4 : 1; if (A.v < .5 && OY.rs() < .4) SES.cal('cizirti', [0, 2.8, OY.o.z - 2]); } if (OY.o.z < -5) OY.isik = [A.v, 1.1 - A.v * .5, 1]; } });
  ek('yesil', 'Işığın rengi değişti', { her() { OY.ton = [.62, 1.12, .70]; } });
  // ---------- koridor ----------
  ek('tavan', 'Tavan alçalıyor', { tehlike: 1, her(A, dt) { if (OY.o.z < -10 && !A.k) { A.k = 1; SES.cal('tas', [0, 2.8, OY.o.z]); } if (A.k) { A.y = Math.min(1.42, (A.y || 0) + dt * .085); A.t = (A.t || 0) - dt; if (A.t < 0) { A.t = 2.6; SES.cal('tas', [0, 2.6, OY.o.z]); } OY.tavanIn(A.y); if (A.y < 1.4) OY.sars = Math.max(OY.sars, .05); if (A.y > 1.34) OY.yakalan('Tavan bir insandan alçaktı.'); } } });
  ek('izyok', 'Sarı kılavuz izi kesilmiş', { kur() { P('izs').gizli = 1; } });
  ek('izkayik', 'Sarı kılavuz izi kaymış', { kur() { P('izs').M = M.yer(-.95, .0004, 0); } });
  ek('sel', 'Geçidi su bastı', { tehlike: 1, her(A, dt) { if (OY.o.z < -9 && !A.k) { A.k = 1; SES.cal('su'); } if (A.k) { OY.suH += dt * (.035 + OY.suH * .075); A.t = (A.t || 0) - dt; if (A.t < 0) { A.t = 7; SES.cal('su'); } if (OY.suH > 1.45) OY.yakalan('Su tavana kadar çıktı.'); } } });
  ek('kamera', 'Güvenlik kamerası seni izliyor', { kur() { P('kamG').gizli = 0; P('kam').M = P('kamG').M = M.yer(1.2, GEO.Y, -12, 0, 1); }, her(A, dt) { const h = yn(OY.o.x - 1.2, OY.o.z + 12), u = uz(1.2, -12), e = Math.atan2(1.2, u); A.h = (A.h ?? h) + don(h, A.h ?? h) * Math.min(1, dt * 4); const m = M.carp(M.yer(1.2, GEO.Y - .045, -12, A.h, 1, null, null, 0), M.yer(0, -Math.sin(e) * .078 + .01, -Math.cos(e) * .078, 0, 1, null, null, -.9)); P('kamG').M = m; P('kam').M = M.yer(1.2, GEO.Y, -12, 0, 1.25); P('kamG').boya = Math.sin(OY.t * 9) > 0 ? [9, 1, 1] : [2, .4, .4]; } });
  ek('saat', 'Saat geriye doğru işliyor', { kur() { OY.saatHiz = -14; } });
  ek('cikisyok', 'Tabelada ÇIKIŞ YOK yazıyor', { tab: () => ({ 5: YZ.yonT('ÇIKIŞ YOK', 'Boşuna yürüyorsun', 0), 7: YZ.yonT('ÇIKIŞ YOK', 'Boşuna yürüyorsun', 0) }) });
  ek('okters', 'Çıkış oku yeri gösteriyor', { tab: () => ({ 5: YZ.yonT('ÇIKIŞ', 'Sokağa 8 kat', Math.PI / 2) }) });
  ek('katnumara', 'Kat tabelasında sayı yok', { tab: () => ({ 4: YZ.kat('??') }) });
  ek('kural', 'Kural levhası değişmiş', { tab: () => ({ 6: YZ.kural(['Arkana bakma.', 'Arkana bakma.', 'Arkana bakma.', 'O da kuralları okuyor.']) }) });
  ek('ayakizi', 'Tavanda ayak izleri var', { kur() { for (let i = 0; i < 26; i++) OY.ekle({ o: OY.es.iz, M: M.carp(M.yer(.5 + (i % 2 ? .1 : -.1), GEO.Y - .004, -8 - i * .55, 0, 1.15, -1), M.bir()), yer: [.5, 1.5, -8 - i * .55], cift: 1, par: .5 }); } });
  ek('eliz', 'Duvarda el izleri var', { kur() { for (let i = 0; i < 22; i++) { const z = -11.0 - OY.rs() * 9.5, y = .5 + OY.rs() * 2.1; OY.ekle({ o: OY.es.elIz, M: M.yer(-1.948, y, GEO.AF[2 + (i % 3)] - .5 + OY.rs(), 0, 1.0, null, null, (OY.rs() - .5) * 1.2), yer: [-1.4, 1.4, z], cift: 1, par: .35 }); } } });
  ek('bank', 'Bank tavana yapışmış', { kur() { P('bank').M = M.carp(M.yer(1.7, GEO.Y, -16.8, 0, 1, -1), M.yer(-1.7, 0, 16.8)); P('bank').ters = 1; OY.bankYok = 1; } });
  ek('cop', 'Çöp kutusu sen bakmayınca yer değiştiriyor', { kur(A) { A.x = 1.72; A.z = -18.75; }, her(A, dt) { const o = OY.o, h = don(yn(A.x - o.x, A.z - o.z), o.yon), u = uz(A.x, A.z); if (Math.abs(h) > 1.15 && u < 16 && u > 1.5) { if (!A.s) { SES.cal('surt', [A.x, .3, A.z]); A.s = 1; } const k = Math.min(1, dt * 2.6 / u); A.x += (o.x - A.x) * k; A.z += (o.z - A.z) * k; } else A.s = 0; OY.copYer(A.x, A.z); } });
  ek('egik', 'Koridor yana yatıyor', { her(A, dt) { if (OY.o.z < -6) A.a = Math.min(.17, (A.a || 0) + dt * .013); OY.yat = A.a || 0; } });
  ek('gri', 'Bütün renkler silindi', { her(A, dt) { if (OY.o.z < -4) A.g = Math.min(1, (A.g || 0) + dt * .5); OY.gri = A.g || 0; } });
  ek('ekadim', 'Seninle birlikte biri daha yürüyor', { her(A, dt) { if (OY.adimAn) A.s = .24; if (A.s > 0) { A.s -= dt; if (A.s <= 0) { const y = OY.o.yon; SES.adim([OY.o.x - Math.sin(y) * 1.7, .1, OY.o.z + Math.cos(y) * 1.7], 1.25); } } } });
  ek('menfez', 'Menfezden biri bakıyor', { kur(A) { }, her() { const z = GEO.AF && -10.2, u = uz(2, z); for (const k of ['goz0', 'goz1']) { P(k).gizli = u < 1.4; P(k).M = M.yer(1.972, 2.39, z + Math.max(-.2, Math.min(.2, (OY.o.z - z) * .06)), 0, 1.15); } } });
  ek('bant', 'Duvardaki şerit kırmızı', { her() { OY.bant = [.42, .035, .03]; } });
  ek('sis', 'Geçidi sis kaplamış', { her(A, dt) { A.s = Math.min(.17, (A.s || 0) + dt * .03); OY.sis = OY.o.z < -2 ? A.s : A.s * .5; } });
  ek('dolap', 'Yangın dolabında SÖNDÜRME yazıyor', { tab: () => ({ 3: YZ.dolapT('SÖNDÜRME') }) });
  ek('ayna', 'Koridor sağıyla soluyla yer değiştirmiş', { kur() { const m = M.yer(0, 0, 0, 0, 1, 1, 1); m[0] = -1; for (const c of OY.K.liste) if (c.esyaMi) { c.M = M.carp(m, c.M || M.bir()); c.ters = !c.ters; if (c.id && /^(afis|levha|dolapY|kural|kat|yon)/.test(c.id)) c.uv = [-1, 1, 1, 0]; } OY.aynali = 1; } });
  return L;
})();
