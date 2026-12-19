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
    ...Object.fromEntries(Object.entries(SOY).filter(([s]) => s !== 'senlik').map(([s, v]) => [s, { ad: `${v.ad} Paketi`, bedel: 150, not: `Yalnızca ${v.ad} soyundan 5 kart.`, soy: s, renk: v.renk }])),
    efsane: { ad: 'Efsane Paketi', bedel: 400, not: 'Son iki kart kesin Nadide.', efsane: 1, renk: '#8a5a12' }
  };
  // ---------- turnuva ----------
  const TUR_AD = ['Demirci Kaya', 'Cambaz Lale', 'Kâhin Oruç', 'Kaptan Poyraz', 'Bilge Ayaz', 'Yolcu Sema', 'Usta Tolga', 'Cadı Feride', 'Avcı Bora', 'Ozan Elif', 'Simyacı Cem', 'Kervancı Nur', 'Fenerci Ilgın', 'Çoban Yaman'];
  const TUR_ADIM = ['İlk tur', 'Çeyrek final', 'Yarı final', 'Final'], TUR_ODUL = [50, 70, 100, 250], TUR_GIRIS = 60;
  function turnuva() {
    const soylar = karistir(Object.keys(SOY).filter(s => s !== 'senlik'), Math.random), adlar = karistir(TUR_AD, Math.random);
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
  // ---------- bayram etkinlikleri: tarihe göre kendiliğinden açılır ----------
  const gn = (y, a, d) => new Date(y, a - 1, d).getTime(), GUN = 864e5;
  // Dini bayramların ilk günü (2026-2027 Diyanet takvimi; sonraki yıllar hesaplanmış tahmindir)
  const RAMAZAN = { 2026: [3, 20], 2027: [3, 9], 2028: [2, 26], 2029: [2, 14], 2030: [2, 4], 2031: [1, 24], 2032: [1, 14] };
  const KURBAN = { 2026: [5, 27], 2027: [5, 16], 2028: [5, 5], 2029: [4, 24], 2030: [4, 13], 2031: [4, 2], 2032: [3, 22] };
  const dini = (t, y, once, sonra) => t[y] ? [gn(y, ...t[y]) - once * GUN, gn(y, ...t[y]) + sonra * GUN] : null;
  const ETKINLIK = [
    { id: 'yilbasi', ad: 'Yılbaşı Şenliği', simge: '❄', not: 'Kar yağıyor, Ayaz Cini kapıda! Yeni yılı kartlarla karşıla.', renk: '#123a78', acik: '#bfe8ff', susle: 'kar', kart: ['karperi', 'camcin', 'ayazcin'], rakip: 'Kış Kâhini Ayaz', ar: y => [gn(y, 12, 15), gn(y + 1, 1, 4)] },
    { id: 'ramazan', ad: 'Ramazan Bayramı Şenliği', simge: '☾', not: 'Bayramın şekeri tatlı, cinleri daha tatlı. Bayramın kutlu olsun!', renk: '#5a1a6a', acik: '#ffd0f0', susle: 'konfeti', kart: ['sekercin', 'davulayi', 'hilalkus'], rakip: 'Şekerci Lokman', ar: y => dini(RAMAZAN, y, 2, 4) },
    { id: 'kurban', ad: 'Kurban Bayramı Şenliği', simge: '✦', not: 'Bayram sofrası kuruldu, misafirler geliyor. Bayramın kutlu olsun!', renk: '#6a3a0a', acik: '#ffe0a0', susle: 'konfeti', kart: ['kinakedi', 'lokumgolem', 'altinkoc'], rakip: 'Kınacı Hatice', ar: y => dini(KURBAN, y, 2, 5) },
    { id: 'nevruz', ad: 'Nevruz Şenliği', simge: '✹', not: 'Bahar geldi! Ateşin üstünden atla, Demirdağ’ı erit.', renk: '#1a5a2a', acik: '#c8ff9a', susle: 'konfeti', kart: ['atesatlayan', 'bahargeyik', 'demirdag'], rakip: 'Demirci Bozkurt', ar: y => [gn(y, 3, 19), gn(y, 3, 24)] },
    { id: 'cocuk', ad: '23 Nisan Şenliği', simge: '✿', not: 'Ulusal Egemenlik ve Çocuk Bayramı kutlu olsun! Uçurtmalar havada.', renk: '#8a1a2a', acik: '#ffc0c8', susle: 'konfeti', kart: ['baloncanavar', 'ucurtmaejder', 'oyuncakdev'], rakip: 'Oyuncakçı Ece', ar: y => [gn(y, 4, 20), gn(y, 4, 27)] },
    { id: 'genclik', ad: '19 Mayıs Şenliği', simge: '➶', not: 'Gençlik ve Spor Bayramı kutlu olsun! Meşale yanıyor, koşu başlıyor.', renk: '#7a1a10', acik: '#ffd8a0', susle: 'konfeti', kart: ['ruzgarkosucu', 'mesalekus', 'kanatlitay'], rakip: 'Koşucu Deniz', ar: y => [gn(y, 5, 17), gn(y, 5, 23)] },
    { id: 'zafer', ad: '30 Ağustos Şenliği', simge: '★', not: 'Zafer Bayramı kutlu olsun! Sancaklar dalgalanıyor.', renk: '#6a1010', acik: '#ffb0a0', susle: 'konfeti', kart: ['kalkankap', 'tuncboga', 'sancakkartal'], rakip: 'Sancaktar Metin', ar: y => [gn(y, 8, 27), gn(y, 9, 2)] },
    { id: 'cumhuriyet', ad: '29 Ekim Şenliği', simge: '✶', not: 'Cumhuriyet Bayramı kutlu olsun! Fener alayı yola çıktı, gökyüzü havai fişek dolu.', renk: '#8a0a1a', acik: '#ffd0d0', susle: 'konfeti', kart: ['feneralayi', 'fisekcin', 'safakanka'], rakip: 'Fenerci Yıldız', ar: y => [gn(y, 10, 26), gn(y, 11, 2)] }
  ];
  function etkinlikler(t = Date.now()) {
    const y = new Date(t).getFullYear(), l = [];
    for (const e of ETKINLIK) for (const yy of [y - 1, y]) { const a = e.ar(yy); if (a && t >= a[0] && t < a[1]) { l.push({ ...e, yil: yy, kal: Math.max(1, Math.ceil((a[1] - t) / GUN)) }); break; } }
    return l;
  }
  const etkPaket = e => ({ ad: e.ad.replace(' Şenliği', '').replace(' Bayramı', '') + ' Paketi', bedel: 150, not: `Son kart kesin bir ${e.ad} kartı.`, renk: e.renk, etk: e.id });
  const etkDeste = (e, r = Math.random) => [...e.kart.flatMap(id => [id, id, id]), ...soyDeste(karistir(Object.keys(SOY).filter(s => s !== 'senlik'), r)[0], 2, r)].slice(0, 20);
  // ---------- ortak boss ----------
  const BOSSLAR = [
    { ad: 'Dağ Yiyen Tepegöz', not: 'Dağları yerinden söken tek gözlü dev.', soy: 'toprak', u: 'tepegoz' },
    { ad: 'Kara Erlik', not: 'Yeraltının hükümdarı, gölgelerle döğüşür.', soy: 'iplik', u: 'erlik' },
    { ad: 'Kızıl Evren', not: 'Ateş soluyan bakır ejder.', soy: 'bakir', u: 'evren' },
    { ad: 'Buzkanat Simurg', not: 'Küllerinden doğan dev kuş.', soy: 'cam', u: 'simurg' },
    { ad: 'Yılanlar Anası Şahmeran', not: 'Zehri bütün masaya yayılır.', soy: 'toprak', u: 'sahmeran' }
  ];
  const bossDeste = (b, r = Math.random) => [b.u, b.u, ...soyDeste(b.soy, 5, r)].slice(0, 20);
  // ---------- lig: puanla yükselinir, her ay yeni sezon ----------
  const LIG = [['Bronz', 0, '#c07a40'], ['Gümüş', 200, '#c8d2dc'], ['Altın', 500, '#ffc94d'], ['Elmas', 900, '#6fd6ff'], ['Efsane', 1400, '#e07cff']].map(([ad, en, renk]) => ({ ad, en, renk }));
  const LIG_ODUL = [60, 120, 220, 350, 500];
  const ligKat = p => LIG.reduce((a, k, i) => p >= k.en ? i : a, 0);
  const sezon = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1); };
  const sezonKalan = (t = Date.now()) => { const d = new Date(t); return Math.max(1, Math.ceil((new Date(d.getFullYear(), d.getMonth() + 1, 1) - d) / GUN)); };
  const api = { ETKINLIK, etkinlikler, etkPaket, etkDeste, BOSSLAR, bossDeste, LIG, LIG_ODUL, ligKat, sezon, sezonKalan, karistir, PAKETLER, turnuva, TUR_ADIM, TUR_ODUL, TUR_GIRIS, haftalik, hafta, ROZET, ROZET_ODUL, soyDeste };
  if (typeof module !== 'undefined') module.exports = api; else Object.assign(g, api);
})(this);
