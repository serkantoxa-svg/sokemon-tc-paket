// Paket çeşitleri, turnuva, haftalık özel rakip ve rozetler.
(function (g) {
  const K = typeof module !== 'undefined' ? require('./kartlar.js') : g;
  const { KARTLAR, SOY } = K;
  // Tohumlu zar: aynı tohum hep aynı desteyi verir (haftalık rakip bütün hafta aynı kalsın diye).
  const zar = t => () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const karistir = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Bir soydan deste kurar: ucuzlardan üçer, ortalardan ikişer, pahalılardan güç kadar birer kart.
  function soyDeste(soy, guc, r = Math.random, ultra) {
    const s = KARTLAR.filter(k => k.soy === soy && k.nadir < 4), b = f => karistir(s.filter(f).map(k => k.id), r);
    const d = [...b(k => k.bedel <= 2).slice(0, 3).flatMap(x => [x, x, x]), ...b(k => k.bedel >= 3 && k.bedel <= 4).slice(0, 2).flatMap(x => [x, x]), ...b(k => k.bedel >= 5).slice(0, guc)];
    if (ultra) d.push(ultra);
    return d.slice(0, 20);
  }
  // ---------- paketler ----------
  const PAKETLER = {
    std: { ad: 'Sokemon Paketi', bedel: 100, not: 'Her soydan karışık 5 kart.', renk: '#a8325a' },
    ...Object.fromEntries(Object.entries(SOY).map(([s, v]) => [s, { ad: `${v.ad} Paketi`, bedel: 150, not: `Yalnızca ${v.ad} soyundan 5 kart.`, soy: s, renk: v.renk }])),
    efsane: { ad: 'Efsane Paketi', bedel: 400, not: 'Son iki kart kesin Nadide.', efsane: 1, renk: '#8a5a12' }
  };
  // ---------- turnuva ----------
  const TUR_AD = ['Demirci Kaya', 'Cambaz Lale', 'Kâhin Oruç', 'Kaptan Poyraz', 'Bilge Ayaz', 'Yolcu Sema', 'Usta Tolga', 'Cadı Feride', 'Avcı Bora', 'Ozan Elif', 'Simyacı Cem', 'Kervancı Nur', 'Fenerci Ilgın', 'Çoban Yaman'];
  const TUR_ADIM = ['İlk tur', 'Çeyrek final', 'Yarı final', 'Final'], TUR_ODUL = [50, 70, 100, 250], TUR_GIRIS = 60;
  function turnuva() {
    const soylar = karistir(Object.keys(SOY), Math.random), adlar = karistir(TUR_AD, Math.random);
    return TUR_ADIM.map((adim, i) => { const soy = soylar[i], u = i === 3 ? KARTLAR.find(k => k.soy === soy && k.nadir > 3) : null; return { ad: adlar[i], adim, soy, zeka: i ? 1 : 0, deste: soyDeste(soy, i + 1, Math.random, u && u.id) }; });
  }
  // ---------- haftalık özel rakip ----------
  const HAFTALIK = [
    { ad: 'Ateş Sultanı Kızılay', not: 'Evren’i çağıran bakır hükümdarı.', soy: 'bakir', u: 'evren' },
    { ad: 'Buz Kâhini Ayaz', not: 'Simurg’un tüyleriyle gelecek okur.', soy: 'cam', u: 'simurg' },
    { ad: 'Gölge Han Karatuğ', not: 'Erlik Han’ın hükmüyle döğüşür.', soy: 'iplik', u: 'erlik' },
    { ad: 'Yılan Bey Sarp', not: 'Şahmeran’ın zehrini taşır.', soy: 'toprak', u: 'sahmeran' },
    { ad: 'Dağ Devi Kayaoğlu', not: 'Tepegöz’le dağları yerinden oynatır.', soy: 'toprak', u: 'tepegoz' },
    { ad: 'Gök Hatun Börü', not: 'Bozkırın en hızlı akıncısı.', soy: 'turk' },
    { ad: 'Düş Prensi Nilay', not: 'Öte Âlem’in aynalarından geldi.', soy: 'ote' },
    { ad: 'Kaptan Lodos', not: 'Derin denizlerin korsanı.', soy: 'derin' }
  ];
  const hafta = (t = Date.now()) => Math.floor((t / 864e5 + 3) / 7); // pazartesi başlar
  function haftalik(w = hafta()) { const h = HAFTALIK[w % HAFTALIK.length]; return { ...h, w, deste: soyDeste(h.soy, 3, zar(w * 7919), h.u), r: h.u || KARTLAR.filter(k => k.soy === h.soy && k.nadir === 3).at(-1).id }; }
  // ---------- rozetler ----------
  const tur = D => Object.keys(D.kol).filter(id => K.KART[id] && D.kol[id] > 0).length, st = (D, a) => (D.st || {})[a] || 0;
  const ROZET = [
    ['ogr', 'Hazırlıklı', 'Öğreticiyi bitir.', 'yumak', D => D.ogrendi],
    ['ilk', 'İlk Zafer', 'Bir düello kazan.', 'havan', D => D.galip >= 1],
    ['z10', 'Usta Düellocu', '10 düello kazan.', 'tava', D => D.galip >= 10],
    ['z50', 'Efsane Düellocu', '50 düello kazan.', 'semaver', D => D.galip >= 50],
    ['k25', 'Koleksiyoncu', '25 çeşit kart topla.', 'kumbara', D => tur(D) >= 25],
    ['k60', 'Büyük Koleksiyon', '60 çeşit kart topla.', 'hazine', D => tur(D) >= 60],
    ['k100', 'Yüz Kart', '100 çeşit kart topla.', 'avize', D => tur(D) >= 100],
    ['ultra', 'Ultra Sahibi', 'Bir Ultra Mega kart bul.', 'evren', D => KARTLAR.some(k => k.nadir > 3 && D.kol[k.id])],
    ['altin', 'Altın Dokunuş', 'İlk altın kartını birleştir.', 'kumsaati', D => Object.keys(D.altin || {}).length >= 1],
    ['altin5', 'Altın Hazine', '5 çeşit altın kart yap.', 'cini', D => Object.keys(D.altin || {}).length >= 5],
    ['paket10', 'Paket Avcısı', '10 paket aç.', 'cingirak', D => st(D, 'paket') >= 10],
    ['mega', 'Mega Ustası', '5 kez Mega yap.', 'ejder', D => st(D, 'mega') >= 5],
    ['online', 'Arkadaş Yenen', 'Online bir düello kazan.', 'kartal', D => st(D, 'online') >= 1],
    ['sampiyon', 'Turnuva Şampiyonu', 'Bir turnuvayı kazan.', 'sancak', D => st(D, 'sampiyon') >= 1],
    ['hafta', 'Haftanın Galibi', 'Haftalık özel rakibi yen.', 'yildiz', D => st(D, 'hafta') >= 1],
    ['kitap1', 'Yeryüzünün Kahramanı', 'Serüvenin Birinci Kitabını bitir.', 'fener', D => (D.ser || 0) >= 14],
    ['kitap2', 'Öte’nin Kurtarıcısı', 'İkinci Kitabı bitir.', 'sonsuz', D => (D.ser || 0) >= 28],
    ['kitap3', 'Derinlerin Dostu', 'Üçüncü Kitabı bitir.', 'derinana', D => (D.ser || 0) >= 42]
  ].map(([id, ad, not, r, sart]) => ({ id, ad, not, r: K.KART[r] ? r : 'yumak', sart }));
  const ROZET_ODUL = 50;
  const api = { PAKETLER, turnuva, TUR_ADIM, TUR_ODUL, TUR_GIRIS, haftalik, hafta, ROZET, ROZET_ODUL, soyDeste };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(g, api);
})(this);
