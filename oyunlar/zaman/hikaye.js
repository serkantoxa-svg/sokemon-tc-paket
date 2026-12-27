// Hikâye: bölümler ve adım motoru.
const BOL = [
  { ad: 'Duran Saat', odul: 20, a: [
    { t: 'soz', s: [['anlat', 'Dün evden çıkarıldın. Geceyi bu bankta geçirdin. Cebinde 20 lira, bileğinde dedenden kalan saat var.'], ['anlat', 'Saat bu sabah 08.05’te durdu. Sonra her şey durdu.'], ['sen', 'Kuş havada asılı kaldı. Ben hâlâ yürüyebiliyorum. Bunu ben mi yaptım?']] },
    { t: 'zaman', k: 'dur', n: 1, m: 'Zamanı durdur' }, { t: 'zaman', k: 'sar', n: 1, m: 'Zamanı geri sar: tuşu basılı tut' },
    { t: 'soz', s: [['sen', 'Durdurabiliyorum. Geri de alabiliyorum. Kimse fark etmiyor.'], ['sen', 'Önce bir şeyler yemem lazım. Nermin Teyze şurada, eski evin önünde.']] },
    { t: 'konus', k: 'nermin', ver: 15, m: 'Nermin Teyze ile konuş', s: [['nermin', 'Günaydın evladım. Yine aç açına çıkma, al şu parayla simit ye.'], ['sen', 'Teyze, az önce bir tuhaflık oldu mu?'], ['nermin', 'Çayım iki kere soğudu. Yaşlılık herhalde.'], ['nermin', 'Sen her gün işine git, paranı bankaya koy. Bu ev hâlâ satılık, belki bir gün senin olur.']] },
    { t: 'is', n: 1, m: 'Telefondan bir meslek seç, bir vardiya çalış' },
    { t: 'kart', m: 'Bankada ya da bir ATM’de hesap aç, kartını al' }] },
  { ad: 'Kemal Amca', odul: 50, a: [
    { t: 'soz', s: [['nermin', 'Evladım koş! Kemal Amca yolun ortasında durmuş, araba geliyor!']] },
    { t: 'git', p: [-120, 126], r: 16, m: 'Kemal Amca’nın yanına koş' },
    { t: 'kurtar', id: 'kemal', p: [-120, 116], m: 'Zamanı durdur, Kemal Amca’yı kucağına al, kaldırıma bırak. Geç kalırsan geri sar' },
    { t: 'soz', s: [['kemal', 'Az önce yolun ortasındaydım. Şimdi kaldırımdayım. Arada ne oldu {ad}?'], ['sen', 'Hiç. Çok hızlı yürüdün.'], ['kemal', 'Deden de öyle derdi. Eski laboratuvarda saatlerle uğraşırdı, Selin adında genç bir doktorla.']] }] },
  { ad: 'Kaynaklı Kapı', odul: 60, a: [
    { t: 'git', y: 'lab', r: 20, m: 'Eski Laboratuvar’a git' },
    { t: 'soz', s: [['sen', 'Kapı kaynaklanmış. Ama kaynak yapılmadan önce açıktı. Kapıyı o âna döndürebilir miyim?']] },
    { t: 'kapi', k: 'lab', m: 'Kapının önünde zamanı geri sar' },
    { t: 'konus', k: 'selin', m: 'İçerideki kadınla konuş', s: [['selin', 'Üç yıldır bu kapıdan kimse girmedi. Demek saat sonunda çalıştı.'], ['sen', 'Dedemi tanıyor muydun?'], ['selin', 'Onunla Zaman Motoru’nu kurduk. Çalıştırdığımız gece kayboldu, ben de buraya kapandım. Motoru onarmak için limandaki iki sandık parça lazım.']] },
    { t: 'nesne', f: 'liman', n: 2, h: 'lab', r: 5, m: 'Limandan iki sandığı laboratuvara taşı. Taksi çağırabilirsin' },
    { t: 'konus', k: 'selin', ver: 60, m: 'Selin’le konuş', s: [['selin', 'Harika. Bundan sonra saatini burada geliştirebilirsin. Biraz para ister, elektrik bedava değil.'], ['selin', 'Dikkat et. Zamanı her büktüğünde bir yerlerde iz kalıyor.']] }] },
  { ad: 'İlk Çatlak', odul: 90, a: [
    { t: 'soz', s: [['selin', '{ad}, Kartal Tepe’nin üstünde gökyüzü yırtılıyor. Orada saniyeler birbirine karışmış.']] },
    { t: 'yarik', y: 'zirve', m: 'Kartal Tepe’ye çık, çatlağı kapat' },
    { t: 'soz', s: [['anlat', 'Çatlağın içinde bir an için kendini gördün. Biraz daha yorgun, biraz daha yaşlı.'], ['sen', 'O bendim. Beni izliyordu.']] }] },
  { ad: 'Geçmişin Tanığı', odul: 100, a: [
    { t: 'konus', k: 'aylin', m: 'Karakoldaki Komiser Aylin ile konuş', s: [['aylin', 'Sen her olay yerinde beş saniye önce beliren çocuksun.'], ['aylin', 'Nasıl yaptığını sormayacağım. Ama üç gecedir kimse görmeden soygun yapılıyor. Bana yardım et.']] },
    { t: 'is', k: 'dedektif', n: 1, m: 'Mesleklerden Zaman Dedektifi ol ve bir olayı çöz' },
    { t: 'konus', k: 'aylin', ver: 80, iyi: 3, m: 'Aylin’e gördüğünü anlat', s: [['aylin', 'Demek adamlar limandan geliyor. Rıza Bey’in adamları.'], ['aylin', 'Seninle konuşmak isteyecektir. Kararını iyi düşün.']] }] },
  { ad: 'Rıza Bey’in Teklifi', odul: 120, a: [
    { t: 'konus', k: 'riza', m: 'Limandaki Rıza Bey ile konuş', sec: [['Teklifi kabul et', 'al'], ['Aylin’e haber ver', 'ihbar']], s: [['riza', 'Saatler dururken yürüyebilen biri. Seni üç gündür arıyorum.'], ['riza', 'Merkez Bankası’nın kasasında üç külçe altın var. Kasanın zaman kilidi var, onu ancak sen ileri sarabilirsin. Buraya getir, yarısı senin.']] },
    { t: 'dal', al: [
      { t: 'nesne', f: 'banka', n: 3, h: 'liman', r: 7, izin: 1, m: 'Kasanın önünde zamanı ileri sar, üç külçeyi limana getir' },
      { t: 'konus', k: 'riza', ver: 450, iyi: -8, m: 'Payını al', s: [['riza', 'Temiz iş. Al payını.'], ['riza', 'Bir de şu var: Senden önce biri daha geldi. Yüzü seninkiyle aynıydı.']] }],
      ihbar: [
      { t: 'konus', k: 'aylin', iyi: 8, m: 'Karakola gidip Aylin’e anlat', s: [['aylin', 'Doğru olanı yaptın. Ama delil lazım. Limanda bir adamı kaçarken yakalarsan konuşturabiliriz.']] },
      { t: 'is', k: 'polis', n: 1, m: 'Polis Memuru mesleğini seç, bir hırsız yakala' },
      { t: 'konus', k: 'aylin', ver: 300, m: 'Aylin’e dön', s: [['aylin', 'Adam öttü, ödülün burada.'], ['aylin', 'Garip bir şey de söyledi. Soygunları planlayanın yüzü seninkiyle aynıymış.']] }] }] },
  { ad: 'Yarınki Sen', odul: 150, a: [
    { t: 'kovala', id: 'kopya', p: [[-20, -30, .15], [96, 30, .2], [-30, 262, .4], [4, 6, .15]], s: ['Yavaşsın. Ben de öyleydim.', 'Dedeni kurtarmak istedim. Her deneyişimde çatlak büyüdü.', 'Son durak. Orada konuşalım.'], m: 'Yarınki Sen’i takip et' },
    { t: 'soz', s: [['kopya', 'Ben senin yarınım. Soygunları ben yaptım, motoru çalıştırmak için.'], ['sen', 'Dedem için mi?'], ['kopya', 'O, durduğu anın içinde yaşıyor. Onu oradan çıkarırsan bu şehir hiç var olmamış olur. Ben bunu geç anladım.'], ['kopya', 'Çatlaklar meydanda birleşiyor. Selin’e git. Bu sefer benden önce davran.']] }] },
  { ad: 'İkinci Çatlak', odul: 170, a: [
    { t: 'bin', k: 'tekne', m: 'Limandan ya da sahilden bir tekneye bin' }, { t: 'yarik', y: 'ada', m: 'Turkuaz Ada’daki çatlağı kapat' },
    { t: 'soz', s: [['balikci', 'Oğlum balıklar geri geri yüzüyor, tuttuğum balık sudan hiç çıkmamış oluyor!'], ['sen', 'Birazdan düzelir Yusuf Abi. Yani, az önce düzeldi.']] }] },
  { ad: 'Çatının Üstünde', odul: 200, a: [
    { t: 'soz', s: [['selin', 'Son küçük çatlak gökdelenin çatısında. Asansörle ya da helikopterle çıkabilirsin.']] },
    { t: 'yarik', y: 'cati', m: 'Gökdelenin çatısına çık, çatlağı kapat' },
    { t: 'konus', k: 'selin', m: 'Laboratuvarda Selin’le konuş', s: [['selin', 'Büyük çatlak meydanın üstünde açılacak. Dört çapa hazırladım, meydanın köşelerine dikmelisin.'], ['selin', 'Süre az. Ama sen süreyi durdurabilen tek kişisin.']] }] },
  { ad: 'Dört Çapa', odul: 300, a: [
    { t: 'git', p: [0, 18], r: 12, m: 'Meydana git' },
    { t: 'capa', p: [[-26, -20], [26, -20], [-26, 20], [26, 20]], sure: 100, m: 'Dört çapayı sarı dairelere taşı' },
    { t: 'soz', s: [['anlat', 'Çapalar ışıldadı. Çatlağın ortasında 08.05’i gösteren bir saat ve yaşlı bir adam belirdi.']] }] },
  { ad: 'Son An', odul: 500, a: [
    { t: 'soz', k: 'son', sec: [['Çatlağı kapat', 'kapat'], ['Küçük bir kapı bırak', 'ac']], s: [['kopya', 'İşte o. Deden. Elini uzatsan tutarsın.'], ['anlat', 'Deden gülümsedi, bileğindeki saati gösterdi ve başını iki yana salladı.'], ['selin', '{ad}, çatlak ancak sen istersen kapanır. Tamamen kapatabiliriz. Ya da onunla konuşabileceğin küçük bir kapı bırakırız, gökyüzü hep biraz mor kalır.']] },
    { t: 'son' }] },
  { ad: 'Serbest oyun', a: [{ t: 'serbest' }] }
];
let ad_ = null, hel = []; const bolum = () => BOL[Math.min(S.hik.b, BOL.length - 1)], adimlar = () => bolum().a.flatMap(a => a.t === 'dal' ? (a[S.secim.riza] || a.ihbar) : [a]), adim = () => adimlar()[S.hik.a], noktaP = p => ({ x: p[0], z: p[1], y: p[2] ?? D.zemin(p[0], 1.2, p[1]) });
function adimBasla() {
  hel.forEach(sil); hel = []; const a = adim(); if (!a) return; const Q = ad_ = { ...a, kalan: a.sure || 0, say: 0, sira: 0, n0: S.ist.is, d0: Z.durSay, r0: Z.sarSay }, F = { tip: 'gorev', gorev: 1, yon: 0, faz: 0, adim: 0, sozt: 0, dur: 0, dusuk: 0 };
  if (a.t === 'soz') { Q.bekle = 1; return; } if (a.h) Q.hd = Y[a.h].hedef ? noktaH(a.h) : Y[a.h]; if (a.t === 'git') Q.hd = a.p ? { x: a.p[0], z: a.p[1], y: a.yy ?? D.yer(...a.p) } : Y[a.y]; if (a.t === 'konus') Q.kisi = kisiler.find(k => k.id === a.k); if (a.t === 'kapi') { const k = D.KAPI[a.k]; Q.hd = { x: k.x, z: k.z, y: .2 }; } if (a.t === 'kart') Q.hd = Y.banka.kasa ? { x: Y.banka.x, z: Y.banka.z, y: .2, ad: 'Banka' } : Y.banka; if (a.t === 'yarik') { const y = Y[a.y]; Q.hd = { x: y.yarik[0], z: y.yarik[1], y: D.zemin(y.yarik[0], y.y + 1.5, y.yarik[1]) }; }
  if (a.t === 'nesne') { for (const n of esyalar) if (n[a.f]) { n.cepte = 0; n.alindi = 0; if (cep.includes(n)) cep.splice(cep.indexOf(n), 1); [n.x, n.y, n.z] = n.ev; } Q.el = esyalar.filter(n => n[a.f]); }
  if (a.t === 'kurtar') { const [x, z] = a.p, k = { ...F, id: a.id, ad: KIM[a.id], ...noktaP(a.p), yon: PI / 2, b: boya(['#b9a27c', '#4a4038', '#d0a07a', '#d8d8d8']) }, v = { a: 1, tur: 'araba', ad: 'Araba', x: x + .1, z: z - 58, y: 0, yon: PI, v: 0, s: 0, b: [renk('#c0392b')], gorev: 1, kaza: 1, trafik: 0 }; kisiler.push(k); araclar.push(v); hel.push(k, v); Q.v = k; Q.a = v; }
  if (a.t === 'kovala') { const k = { ...F, id: 'kopya', ad: 'Yarınki Sen', ...noktaP(a.p[0]), b: boya(['#5b2a86', '#1c1626', '#d6a27c', '#e9e2ff']), parla: .35 }; kisiler.push(k); hel.push(k); }
  if (a.t === 'capa') for (let q = 0; q < 4; q++) { const n = { tip: 'capa', ad: 'Çapa', x: -3 + q * 2, z: 10.5, y: .2, yon: 0, gorev: 1 }; esyalar.push(n); hel.push(n); }
  if (a.t === 'son') { S.secim.son = S.secim.son || 'kapat'; setTimeout(ileri, 600); }
}
function ileri() {
  const l = adimlar(); if (S.hik.a + 1 < l.length) S.hik.a++; else if (S.hik.b < BOL.length - 1) {
    const b = bolum(); S.hik.b++; S.hik.a = 0; if (b.odul) para(b.odul * S.enf, '', 'Hikâye ödülü'); if (b.ad !== 'Son An') tost(`Bölüm tamam: ${b.ad}`, 'gorev'); else { S.sonu = 1; S.mor = S.secim.son === 'ac' ? 1 : 0; SES.gorev(); panel(S.mor ? 'Küçük bir kapı' : 'Saat yeniden işliyor', `<p>${S.mor ? 'Gökyüzü biraz mor kaldı. Her akşam 08.05’te duran saatin içinden dedenin sesi geliyor. Anlatacak çok şeyin var.' : 'Çatlak kapandı. Dedenin saati bileğinde yeniden işlemeye başladı. Herkes mor gökyüzünü tuhaf bir hava olayı sandı.'}</p><p>Hikâye bitti ama şehir senin. Ev al, işletme kur, borsada kazan, yeni ülkeler ve diller keşfet, arkadaşlarını çağır.</p>`, [{ y: 'Oynamaya devam', f: kapat }]); }
  } adimBasla(); kaydet();
}
function adimBak(dg, dt) {
  const a = ad_; if (!a || soz || pan) return; if (a.t === 'soz') { a.bekle -= dt; if (a.bekle <= 0) konus(a.s, d => { if (d) S.secim[a.k || 'riza'] = d; ileri(); }, a.sec); return; }
  if (a.t === 'git') { if (Math.hypot(O.x - a.hd.x, O.z - a.hd.z) < a.r && (a.yy === undefined ? Math.abs(O.y - (a.hd.y ?? 0)) < 9 : Math.abs(O.y - a.yy) < 3)) ileri(); }
  else if (a.t === 'zaman') { if ((a.k === 'dur' ? Z.durSay - a.d0 : Z.sarSay - a.r0) >= a.n && (a.k !== 'sar' || (Z.mod !== 'sar' && Z.sarma > .4)) && (a.k !== 'dur' || Z.mod !== 'dur')) ileri(); }
  else if (a.t === 'is') { a.say = S.ist.is - a.n0; if (a.k && a.say > 0 && S.mes !== a.k) { a.n0 = S.ist.is; a.say = 0; } if (a.say >= a.n) ileri(); }
  else if (a.t === 'kapi') { if (kapiAcik(a.k)) ileri(); }
  else if (a.t === 'kart') { if (S.kart) ileri(); }
  else if (a.t === 'bin') { if (O.arac && O.arac.tur === a.k) ileri(); }
  else if (a.t === 'nesne') { const l = a.el.filter(n => yakinH(n, a.hd, a.r)); a.say = l.length; if (a.say >= a.n) { if (a.f === 'banka') l.forEach(sil); ileri(); } }
  else if (a.t === 'kurtar') {
    const k = a.v, v = a.a; if (dg > 0 && !v.cepte) { v.z += 15 * dg; v.y = 0; if (!k.cepte && !k.yat && Math.hypot(k.x - v.x, k.z - v.z) < 2) { k.yat = true; k.dusuk = 99; SES.carp(); tost('Geç kaldın! Zamanı geri sar!', 'kotu'); } }
    if (!k.cepte && !k.yat && Math.abs(k.x - a.p[0]) > 5.5 && Z.mod !== 'sar') { k.soz = 'Ne oldu öyle?'; k.sozt = 4; hel = [v]; setTimeout(() => sil(k), 60000); ileri(); return; } if (v.z > a.p[1] + 90) { tost('Yeniden deneyelim. Araba baştan geliyor.', ''); if (cep.includes(k)) cep.splice(cep.indexOf(k), 1); adimBasla(); }
  }
  else if (a.t === 'kovala') { const k = hel[0]; k.yon = Math.atan2(O.x - k.x, -(O.z - k.z)); if (Math.hypot(k.x - O.x, k.z - O.z) < 5.5 && Math.abs(k.y - O.y) < 4) { if (a.sira >= a.p.length - 1) ileri(); else { const p = noktaP(a.p[++a.sira]); tost('Yarınki Sen: ' + a.s[a.sira - 1], 'dur'); parlat('#d9a0ff'); k.x = p.x; k.y = p.y; k.z = p.z; gecmis.length = 0; } } }
  else if (a.t === 'capa') { a.kalan -= dg; const bos = a.p.filter(p => !hel.some(n => !n.cepte && Math.hypot(n.x - p[0], n.z - p[1]) < 4)); a.say = 4 - bos.length; a.hd = bos.length ? { x: bos[0][0], z: bos[0][1], y: .15 } : null; if (!bos.length) { hel = []; ileri(); } else if (a.kalan <= 0) { tost('Çatlak genişledi! Zamanı durdurursan süre de durur.', 'kotu'); hel.forEach(n => { if (cep.includes(n)) cep.splice(cep.indexOf(n), 1); }); adimBasla(); } }
}
// ---------- gösterilecek hedef ----------
const isYaz = () => { const a = isSu(); if (!a) return ''; if (a.m) return a.t === 'yolcu' && !a.v.cepte ? a.hasta ? 'Hastayı kucağına al ya da ambulansla yanında dur' : 'Taksiyle yolcunun yanında dur' : a.t === 'iz' && a.yak ? 'Zamanı geri sar ve suçlunun üstüne bak' : a.t === 'foto' && !a.hazir ? a.m + (a.uz < 14 ? ' (geri çekil)' : ' (yaklaş, ortala)') : a.m + (a.t === 'tasi' ? ` (${a.say || 0}/${a.n})` : ''); return MESLEK[is.t].not; };
function hedefimiz() {
  if (is) { const a = isSu(); if (!a) return null; if (a.t === 'yolcu') return a.v.cepte ? a.h : a.v; if (a.t === 'tasi') return a.el.some(n => n.cepte) ? a.h : a.el.find(n => !yakinH(n, a.h, a.r)) || a.h; if (a.t === 'yakala') return a.v.cepte ? null : a.v; if (a.t === 'iz') return a.b; return a.h || null; }
  const a = ad_; if (!a) return null; if (a.t === 'konus') return a.kisi; if (a.t === 'kurtar') return a.v.cepte ? null : a.v; if (a.t === 'kovala') return hel[0]; if (a.t === 'bin') return araclar.filter(v => v.tur === a.k && !v.cepte).sort((p, q) => uz2(p, O) - uz2(q, O))[0]; if (a.t === 'nesne') return a.el.some(n => n.cepte) ? a.hd : a.el.find(n => !yakinH(n, a.hd, a.r)) || a.hd; if (a.t === 'capa') return hel.some(n => n.cepte) ? a.hd : hel.find(n => !a.p.some(p => Math.hypot(n.x - p[0], n.z - p[1]) < 4)) || a.hd; return a.hd || null;
}
const hedefR = () => { const a = is ? isSu() : ad_; return a && a.r ? Math.min(a.r, 12) : 2.4; };
function gorevYazi() { if (is) return [`${MESLEK[is.t].ad} · ${SEV[sevNo(is.t)][1]}`, isYaz(), is.kalan]; const a = ad_; if (!a || a.t === 'serbest') return S.hik.b >= BOL.length - 1 ? ['Serbest oyun', 'Canın ne isterse onu yap', 0] : null; if (!a.m) return null; return [`${S.hik.b + 1}. ${bolum().ad}`, a.m + (a.n > 1 ? ` (${Math.min(a.say, a.n)}/${a.n})` : a.t === 'capa' ? ` (${a.say}/4)` : ''), a.sure ? a.kalan : 0]; }
