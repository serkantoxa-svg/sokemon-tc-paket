(function () {
  const $ = s => document.querySelector(s), app = $('#app'), ust = $('#ust');
  const ANAHTAR = 'tilsim1', BEDEL = 100, ULTRA_SANS = .01, EN_AZ = 12, EN_COK = 20, desteTamam = () => D.deste.length >= EN_AZ && D.deste.length <= EN_COK;
  let D = { para: 200, kol: {}, deste: BASLANGIC.slice(), gun: '', mac: null, galip: 0 };
  'yumak cezve havan corap tepsi makara'.split(' ').forEach(c => D.kol[c] = 3);
  const ILK = JSON.stringify({ ...D, evrim: 1, yeni: 1 }); // sıfırlanan hesap böyle başlar
  const TEL = window.Telefon || null; // yalnızca uygulamada vardır
  const oku = f => { try { return JSON.parse(f()) || null; } catch (e) { return null; } };
  // Kayıt iki yerde durur: tarayıcı belleği ve telefondaki dosya. Hangisi daha yeniyse o açılır.
  const kayitlar = [oku(() => localStorage.getItem(ANAHTAR)), oku(() => TEL && TEL.kayit())].filter(x => x && typeof x === 'object').sort((a, b) => (b.z || 0) - (a.z || 0));
  try { const s = kayitlar[0]; if (s) {
      const ilk = D.kol; D = Object.assign(D, s);
      if (!s.evrim) { // evrimden önceki kayıt: başlangıç kartlarını üçe tamamla, hiç değişmemiş desteyi yenile
        for (const c in ilk) D.kol[c] = Math.max(D.kol[c] || 0, 3);
        if (D.deste.slice().sort().join() === 'cezve,cezve,corap,corap,havan,havan,makara,makara,tepsi,tepsi,yumak,yumak') D.deste = BASLANGIC.slice();
      }
    } } catch (e) { }
  if (!kayitlar.length) D.yeni = 1; // ilk açılışta öğretici sunulur
  D.evrim = 1; D.prof = D.prof || { simge: 'yumak', vitrin: [] }; D.ark = D.ark || []; D.st = D.st || {}; D.altin = D.altin || {}; D.efsane = D.efsane || 0;
  if (!D.hKare) { D.hKare = 1; D.kol.baykare = (D.kol.baykare || 0) + 1; setTimeout(() => tost('Hediye: Bay Kare koleksiyonuna eklendi!'), 1800); } // oyuncunun kendi çizdiği kart
  const art = (k, n = 1) => { D.st[k] = (D.st[k] || 0) + n; };
  const kaydet = () => {
    if (D.mac && D.mac.izle) return; // tekrar izlenirken kayıt yapılmaz
    rozetBak(); D.z = (D.z || 0) + 1; const s = JSON.stringify(D);
    try { localStorage.setItem(ANAHTAR, s); } catch (e) { }
    try { if (TEL) TEL.kaydet(s); } catch (e) { }
    try { if (TEL && TEL.arac) TEL.arac((D.gir || {}).g || -1, (D.gir || {}).n || 0, D.gk || -1, D.bulGun === bugun() ? gunNo() : -1); } catch (e) { }
  };
  function rozetBak() {
    if (typeof ROZET === 'undefined') return; D.rozet = D.rozet || {}; const yeni = ROZET.filter(r => !D.rozet[r.id] && r.sart(D));
    if (!yeni.length) return; yeni.forEach(r => D.rozet[r.id] = 1); D.para += yeni.length * ROZET_ODUL;
    setTimeout(() => tost(yeni.length > 1 ? `${yeni.length} yeni rozet! +${yeni.length * ROZET_ODUL} akçe` : `Rozet: ${yeni[0].ad}! +${ROZET_ODUL} akçe`), 400);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && TEL) kaydet(); });
  const duz = k => D[k] === 0 ? 0 : D[k + 'S'] ?? 100; // ses düzeyi 0-100
  const sesUygula = () => SES.ayarla({ ses: duz('ses') / 100, muz: duz('muz') / 100 });
  sesUygula(); window.HIZ = D.hiz || 1;
  if (navigator.vibrate) { const tv = navigator.vibrate.bind(navigator); navigator.vibrate = p => D.tit === 0 ? false : tv(p); } // titreşim ayarı
  document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.ay; if (!k) return; D[k + 'S'] = +e.target.value; D[k] = +e.target.value ? 1 : 0; sesUygula(); const o = e.target.parentElement.querySelector('b'); if (o) o.textContent = '%' + e.target.value; });
  document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.ay) { kaydet(); if (e.target.dataset.ay === 'ses') SES.cal('tik'); } });
  let sayfa = 'duello', mesgul = false, bilgi = '', G = null, nesil = 0;
  // ---------- düello tepkileri: hazır sözler, serbest yazı yok ----------
  const TEPKI = ['👍 İyi hamle!', '😮 Vay be!', '😅 Ah!', '🤔 Hmm...', '😎 Bunu bekle!', '🙏 Teşekkürler', '😂 Haha!', '🎩 Bay Kare selam söyledi'];
  let tepSon = 0;
  function tepkiGoster(p, i) {
    const s = $('.savas'); if (!s || !TEPKI[i]) return; const e = document.createElement('div'); e.className = 'tepbalon t' + p; e.textContent = TEPKI[i]; s.append(e); SES.cal('tik', .5);
    FX.oyn(e, [{ opacity: 0, transform: 'translateY(10px) scale(.6)' }, { opacity: 1, transform: 'none', offset: .12 }, { opacity: 1, transform: 'none', offset: .85 }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 2600 }).then(() => e.remove());
  }
  function tepkiYolla(i) {
    if (!G || Date.now() - tepSon < 2500) return; tepSon = Date.now(); document.querySelectorAll('.tepmenu').forEach(x => x.remove()); tepkiGoster(0, i);
    if (NET && NET.tepki) NET.tepki(i);
    else if (Math.random() < .55) setTimeout(() => G && tepkiGoster(1, [0, 1, 3, 5, 6][Math.random() * 5 | 0]), 900 + Math.random() * 900); // yapay rakip bazen karşılık verir
  }
  const tepkiAc = () => { const v = $('.tepmenu'); if (v) { v.remove(); return; } const m = document.createElement('div'); m.className = 'tepmenu'; m.innerHTML = TEPKI.map((t, i) => `<button data-a="tepyolla" data-i="${i}">${t}</button>`).join(''); $('.savas').append(m); };
  // ---------- tekrar izleme: maçın son hamleleri bellekte tutulur ----------
  let TK = null;
  // ---------- izleyici modu ----------
  let izT = 0, izZ = 0, SEYIR = null;
  const izPaket = () => ({ a: benAd(), b: rakip().ad, sira: G.sira, o: G.o.map(o => ({ can: o.can, akce: o.akce, ust: o.ust, kure: o.kure, ceket: o.ceket, alan: o.alan || 0, deste: o.deste.length, el: o.el.length, saha: o.saha })), z: Date.now() });
  function izleYay(bitti) { if (!G || !D.mac || !D.mac.online || D.mac.izle) return; const yap = () => { if (!G || !D.mac) return; izZ = Date.now(); try { ONLINE.izleYay(benimKod(), { ...izPaket(), bitti: bitti ? 1 : 0 }); } catch (e) { } }; clearTimeout(izT); if (bitti || Date.now() - izZ > 2500) yap(); else izT = setTimeout(yap, 2500 - (Date.now() - izZ)); }
  function seyirBasla(i) {
    const f = D.ark[i]; if (!f) return; kapat(); nesil++; const bos = () => ({ can: 15, akce: 0, ust: 0, deste: [], el: [], saha: [null, null, null, null] });
    D.mac = { online: 1, oad: '...', izle: 1, seyir: 1 }; G = { o: [bos(), bos()], sira: 0, biten: null, olay: [], izle: 1 }; mesgul = true; app.innerHTML = ''; savasCiz();
    const b = document.createElement('button'); b.className = 'izlebant'; b.dataset.a = 'izlecik'; b.textContent = `⏹ Çık · ${temiz(f.ad)} bekleniyor...`; document.body.append(b);
    SEYIR = ONLINE.izleDinle(f.kod, v => {
      if (!G || !G.izle || !D.mac || !D.mac.seyir) return;
      if (v.z < Date.now() - 10 * 60e3) { b.textContent = `⏹ Çık · ${temiz(f.ad)} şu an düelloda değil`; return; }
      v.o[0].el = []; D.mac.oad = v.b; G.o = v.o; G.sira = v.sira; const ad = $('.oyuncu b'); if (ad) ad.textContent = `${v.b} (izliyorsun)`; savasCiz(v.o);
      b.textContent = v.bitti ? '⏹ Düello bitti · çıkmak için dokun' : `⏹ Çık · Canlı: ${v.a} vs ${v.b}`;
    });
  }
  const tkEkle = ol => { izleYay(); if (!G || G.ogr || !D.mac || D.mac.izle || !ol.length) return; if (!TK || TK.m !== D.mac) TK = { m: D.mac, meta: { ...D.mac, G: null }, l: [] }; TK.l.push(ol); if (TK.l.length > 14) TK.l.shift(); };
  const tkVar = () => !!(TK && TK.l.length > 1);
  async function tekrarIzle() {
    if (!tkVar()) return; const t = TK; kapat(); nesil++; const m = nesil, ilk = t.l[0][0];
    D.mac = { ...t.meta, izle: 1 }; G = { o: JSON.parse(JSON.stringify(ilk.s)), sira: ilk.p || 0, biten: null, olay: [], izle: 1 }; mesgul = true; app.innerHTML = ''; savasCiz(ilk.s);
    const b = document.createElement('button'); b.className = 'izlebant'; b.dataset.a = 'izlecik'; b.textContent = '⏹ Tekrarı bitir'; document.body.append(b);
    for (const ol of t.l) { if (m !== nesil) return; await oynat(ol); await FX.bekle(300); }
    if (m === nesil) { b.textContent = '↻ Bitti, çıkmak için dokun'; }
  }
  function izleBitir() { if (SEYIR) { SEYIR.kapat(); SEYIR = null; } nesil++; document.querySelectorAll('.izlebant').forEach(x => x.remove()); G = null; D.mac = null; mesgul = false; kapat(); ciz(); }
  const bugun = () => new Date().toLocaleDateString('sv');

  const svg = resim;
  function kart(id, o = {}) {
    const k = KART[id], s = SOY[k.soy], t = o.tag || 'button';
    const sv = o.sv || 1, kg = k.guc * 2 ** (sv - 1), kc = o.tam ?? k.can * sv, g = o.guc ?? kg, c = o.can ?? kc, ad = adi(id, sv);
    return `<${t} class="kart n${k.nadir} ${sv > 1 ? 'sv' + sv : ''} ${o.altin ? 'altin' : ''} ${o.cls || ''}" style="--r:${s.renk};--a:${s.acik};--z:url(r-z-${k.soy}.webp);${o.st || ''}" ${o.at || ''} aria-label="${ad}, bedel ${k.bedel}, güç ${g}, can ${c}">
      <span class="res">${o.cz ? svg(id, sv).replace(/<\/span>$/, o.cz + '</span>') : svg(id, sv)}</span><span class="ad" style="font-size:${Math.min(13, 158 / ad.length).toFixed(1)}cqw">${ad}</span>${k.nadir > 3 ? '<span class="yildiz">ULTRA</span>' : sv > 1 ? `<span class="yildiz">${'★'.repeat(sv)}</span>` : ''}
      ${k.yet === 'alan' ? '<span class="say alanyaz">SAHA</span>' : `<span class="say"><span class="${g > kg ? 'art' : ''}">${KILIC}${g}</span><span class="${c < kc ? 'eksi' : ''}">♥︎${c}</span></span>`}
      ${o.saha ? '' : `<span class="bed">${k.bedel}</span>`}${o.ek || ''}</${t}>`;
  }
  const SAPKA = '<svg class="sapka" viewBox="-10 -8 120 96" aria-hidden="true"><g><path d="M37 6q0-13 13-13t13 13z" fill="#151515" stroke="#000" stroke-width="1"/><path d="M38 2.6h24" stroke="#7a1420" stroke-width="2.4"/><ellipse cx="50" cy="6" rx="19" ry="2.6" fill="#151515" stroke="#000" stroke-width="1"/><path d="M42 -3q3-3 7-3" stroke="#555" stroke-width="1" fill="none"/></g></svg>'; // öncüdeki Bay Kare'nin melon şapkası
  const CENAZE = '<svg viewBox="0 0 150 60" width="150" height="60" aria-hidden="true"><path d="M6 44V30q0-6 6-7l22-3 16-12h78q12 0 16 14v22z" fill="#121214" stroke="#000" stroke-width="2"/><path d="M52 12h34v14H40zM90 12h36q8 0 10 14H90z" fill="#3a4250" stroke="#000" stroke-width="1.6"/><path d="M98 15q8 0 14 4-6 4-14 4z" fill="#d8d0c0" opacity=".85"/><path d="M8 34h136" stroke="#8a8f98" stroke-width="1.6"/><path d="M6 38h6M138 38h6" stroke="#ffd84a" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="46" r="9" fill="#1a1a1a" stroke="#000" stroke-width="2"/><circle cx="34" cy="46" r="3.4" fill="#9aa"/><circle cx="118" cy="46" r="9" fill="#1a1a1a" stroke="#000" stroke-width="2"/><circle cx="118" cy="46" r="3.4" fill="#9aa"/></svg>';
  const TABANCA = '<path d="M-2 -6q-6 0-6 6t6 6h8v-12z" fill="#fff" stroke="#111" stroke-width="2"/><path d="M4 -7h26v7H18l-2 9H9l2-9H4z" fill="#fff" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 0q0 4 4 4" stroke="#111" stroke-width="1.6" fill="none"/>'; // beyaz eldivenli elde tabanca, namlu +x yönünde
  const KILIC = '<svg class="kl" viewBox="0 0 20 20" aria-hidden="true"><path d="M18 2l-1 5-8 8-4-4 8-8zM3 10l7 7-2 1-2-2-3 3-2-2 3-3-2-2z" fill="currentColor"/></svg>';
  const NADIR = ['', 'Sıradan', 'Ender', 'Nadide', 'Ultra Mega'];
  const kapat = () => { ust.innerHTML = ''; SES.sahne(); };
  const temiz = t => String(t || '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14); // takma ad: yalnız düz yazı
  const kuleKaydir = () => { const e = $('.kat.simdi') || $('.kat'); if (e) e.scrollIntoView({ block: 'center' }); };
  const benAd = () => temiz(D.ad) || 'Yolcu';
  const adSor = (sonra = '') => ust.innerHTML = `<h1>${D.ad ? 'Takma adını değiştir' : 'Sana ne diyelim?'}</h1>${kart('dusbocek', { tag: 'div', cls: 'buyuk' })}<form id="adform" class="katil" data-s="${sonra}"><label for="adgir">Takma adın (en çok 14 harf)</label><input id="adgir" class="adgir" maxlength="14" autocomplete="off" spellcheck="false" value="${temiz(D.ad)}" placeholder="Örneğin Kara Kartal"><button class="ana">Kaydet</button></form>${D.ad ? '<button class="ikinci" data-a="kapat">Vazgeç</button>' : ''}`;

  // Olayların sesi ve günlük görev sayımı
  const OLAY_SES = { evrim: 0, koru: 'savus', ajankoru: 'savus', kure: 'kure', kureVer: 'kure', savun: 'savun', ofke: 'ofke', bereket: 'akce', nefes: 'evren', dogus: 'simurg', hukum: 'erlik', zehir: 'zehir', sifa: 'sifa', cosku: 'sifa', sonnefes: 'ofke', dondur: 'isik', cek: 'cek', kivilcim: 'mermi', ilerle: 'tut', degis: 'tut' };
  let tema = null; // masadaki Ultra Mega kendi müziğini çaldırır; en son inen önceliklidir
  function muzikSec(o) {
    if (!o) { tema = null; SES.muzik('menu'); return; }
    const u = o.flatMap(x => x.saha).filter(v => v && KART[v.id].nadir > 3).map(v => v.id); if (!u.includes(tema)) tema = u[0] || null; SES.muzik(tema || 'savas');
  }
  // ---------- günlük görevler ----------
  const GOREV = {
    kazan: ['Bir düello kazan', 1, 60], kazan2: ['İki düello kazan', 2, 100], evrim: ['3 kart evrimleştir', 3, 60], mega: ['Bir kartı Mega yap', 1, 80], savun: ['3 kez savun', 3, 40],
    koy: ['12 kart oyna', 12, 40], kir: ['Rakibin 5 kartını kır', 5, 60], hasar: ['Rakibin canından 20 eksilt', 20, 60], saldir: ['10 kez saldır', 10, 50], paket: ['Bir paket aç', 1, 30]
  }, GRUP = [['kazan', 'kazan2'], ['evrim', 'mega', 'kir', 'hasar'], ['savun', 'koy', 'saldir', 'paket']];
  function gorevler() { // her gün her gruptan bir görev
    if (!D.gorev || D.gorev.gun !== bugun() || !Array.isArray(D.gorev.l) || !D.gorev.l.every(x => GOREV[x.id])) D.gorev = { gun: bugun(), l: GRUP.map(g => ({ id: g[Math.random() * g.length | 0], n: 0, al: 0 })), hepsi: 0 };
    return D.gorev;
  }
  const hazirGorev = () => gorevler().l.filter(x => !x.al && x.n >= GOREV[x.id][1]).length;
  function gunKartVer() { // günün ilk galibiyeti günün kartını kazandırır
    if (D.gk === gunNo()) return; const g = gunKart(); D.gk = gunNo(); D.kol[g.id] = (D.kol[g.id] || 0) + 1; setTimeout(() => tost(`Günün kartını kazandın: ${g.ad}!`), 1600);
  }
  function say(tur, n = 1) {
    if (tur === 'kazan') gunKartVer();
    for (const x of gorevler().l) {
      if (x.id !== tur && !(x.id === 'kazan2' && tur === 'kazan')) continue; const [ad, hedef] = GOREV[x.id]; if (x.n >= hedef) continue;
      x.n = Math.min(hedef, x.n + n); if (x.n >= hedef) tost(`Görev tamam: ${ad}`);
    }
  }
  const gorevPaket = () => say('paket'); // paketAc içinde 'say' başka anlama gelir
  function gorevSay(ol) {
    for (const e of ol) {
      if (e.p === 0) { if (e.t === 'koy' || e.t === 'evrim') say('koy'); if (e.t === 'evrim') { say('evrim'); if (e.sv > 2) { say('mega'); art('mega'); } } if (e.t === 'savun' || e.t === 'saldir') say(e.t); }
      else if (e.t === 'olum') say('kir'); else if (e.t === 'can' && e.n < 0) say('hasar', -e.n);
    }
  }
  function tost(t) {
    const d = document.createElement('div'); d.className = 'tost'; d.textContent = t; d.setAttribute('role', 'status'); document.body.append(d); SES.cal('gorev');
    d.animate([{ transform: 'translateY(-70px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .1 }, { transform: 'none', opacity: 1, offset: .9 }, { transform: 'translateY(-70px)', opacity: 0 }], { duration: 3000, easing: 'ease-out' }).finished.catch(() => { }).then(() => d.remove());
  }
  function gorevHtml() {
    const g = gorevler(), bit = g.l.every(x => x.al);
    return `<h2>Günün görevleri</h2><div class="gorevler">${g.l.map((x, i) => { const [ad, h, o] = GOREV[x.id], tm = x.n >= h; return `<div class="gorev${x.al ? ' bitti' : ''}"><div><b>${ad}</b><span class="cubuk"><i style="transform:scaleX(${x.n / h})"></i></span><small>${x.n}/${h}</small></div>${x.al ? '<span class="tik">Alındı</span>' : `<button class="${tm ? 'ana' : 'ikinci'}" data-a="gorevAl" data-i="${i}" ${tm ? '' : 'disabled'}>${o} akçe</button>`}</div>`; }).join('')}
      <p class="ipucu">${bit ? 'Hepsi tamam. Yarın yenileri gelir.' : 'Üçünü de alırsan bir ödül paketi kazanırsın.'}</p></div>`;
  }
  const ayarHtml = () => `<div class="ayar2"><label><span>Efekt sesi <b>%${duz('ses')}</b></span><input type="range" min="0" max="100" step="5" data-ay="ses" value="${duz('ses')}"></label><label><span>Müzik <b>%${duz('muz')}</b></span><input type="range" min="0" max="100" step="5" data-ay="muz" value="${duz('muz')}"></label><div class="ayhiz"><span>Animasyon hızı</span><div>${[[1, 'Normal'], [1.6, 'Hızlı'], [2.4, 'Çok hızlı']].map(([v, t]) => `<button class="ikinci" data-a="ayhiz" data-i="${v}" aria-pressed="${(D.hiz || 1) === v}">${t}</button>`).join('')}</div></div><button class="ikinci" data-a="aytit" aria-pressed="${D.tit !== 0}">Titreşim: ${D.tit === 0 ? 'Kapalı' : 'Açık'}</button></div>`;
  const ayarYenile = () => { const y = document.createElement('div'); y.innerHTML = ayarHtml(); document.querySelectorAll('.ayar2').forEach(e => e.innerHTML = y.firstElementChild.innerHTML); };

  // ---------- ana sayfalar ----------
  const ayni = d => d.slice().sort().join() === D.deste.slice().sort().join();
  function sakla() { if (!D.hz && !Object.values(HAZIR).some(h => ayni(h.deste))) D.benim = D.deste.slice(); } // elde yapılan deste kaybolmaz
  function ciz() {
    gorUygula();
    if (G) { savasCiz(); ogrCiz(); return; }
    muzikSec();
    const ust1 = (b) => `<div class="bas"><h1>${b}</h1><span class="para">${D.para} akçe</span></div>`;
    let ic = '', kalan = [];
    if (sayfa === 'duello') {
      const eksik = !desteTamam();
      ic = ust1('Sokemon TC Paket') + `<p class="selam">Merhaba, <b>${benAd()}</b> <button class="adbtn" data-a="adim" aria-label="Takma adını değiştir">✎</button></p>${gunHtml()}
      ${L ? `<button class="ana lobidon" data-a="lobi">${LOBI_AD[L.tip] || 'Lobi'} lobisine dön</button>` : ''}${etkinlikler().map(x => `<button class="senlik" style="--e1:${x.renk};--e2:${x.acik}" data-a="etk" data-i="${x.id}"><i aria-hidden="true">${x.simge}</i><span><b>${x.ad}</b><small>${x.kal} gün kaldı · Şenlik paketi, hediye ve şenlik düellosu</small></span></button>`).join('')}
      <h2>Günlük bulmaca</h2><button class="bulkart" data-a="bulmaca"><b>🧩 ${D.bulGun === bugun() ? 'Bugünkü bulmaca çözüldü ✓' : 'Bu tur rakibi yen!'}</b><small>${D.bulGun === bugun() ? 'Yarın yenisi gelecek. Yine de oynayabilirsin.' : `Bugünün bulmacası · çözene ${BUL_ODUL} akçe`}</small></button>
      <h2>Düellolar</h2><div class="duellolar"><button class="ana" data-a="online"><b>Online düello</b><small>Arkadaşınla oda kur ya da odaya katıl</small></button><button class="ana" data-a="takas"><b>Kart takası</b><small>Arkadaşınla kart değiş</small></button><button class="ana" data-a="lobiac" data-i="arena"><b>Arena</b><small>3-4 arkadaş karşı karşıya, son kalan kazanır</small></button><button class="ana" data-a="lobiac" data-i="boss"><b>Ortak boss</b><small>Arkadaşlarınla birlikte dev bir düşmanı yen</small></button></div>
      <h2>Ustalar Kulesi</h2>${kuleKapi()}
      <h2>Lig</h2>${ligHtml()}
      <h2>Rakibini seç</h2>${eksik ? '<p class="ipucu">Destende en az 12 kart olmalı. Önce Kartlar sayfasında tamamla.</p>' : ''}
      ${RAKIP.map((r, i) => `<button class="rakip" data-a="mac" data-i="${i}">${svg(['makara', 'ayna', 'semaver', 'asena'][i])}<span><b>${r.ad}</b><small>${r.not}</small></span><span>+${r.odul}</span></button>`).join('')}
      ${gorevHtml()}
      <h2>Haftanın özel rakibi</h2>${(() => { const h = haftalik(), kz = D.hf && D.hf.w === h.w && D.hf.k, kal = 7 - ((Math.floor(Date.now() / 864e5) + 3) % 7); return `<button class="rakip ozel" data-a="hafta">${svg(h.r)}<span><b>${h.ad}</b><small>${h.not} ${kal} gün sonra yenisi gelir.</small></span><span>${kz ? '+40' : '+250 ve Efsane'}</span></button>`; })()}
      <h2>Turnuva</h2>${D.tr ? `<button class="rakip ozel" data-a="turnuva">${svg(D.tr.l[D.tr.r].deste[0])}<span><b>${TUR_ADIM[D.tr.r]}: ${D.tr.l[D.tr.r].ad}</b><small>Turnuvan sürüyor. Kaybedersen elenirsin.</small></span><span>Devam</span></button>` : `<button class="rakip ozel" data-a="turnuva">${svg('sancak')}<span><b>Turnuvaya katıl</b><small>Dört rakibi üst üste yen. Şampiyona ${TUR_ODUL[3]} akçe ve Efsane Paketi.</small></span><span>${TUR_GIRIS} akçe</span></button>`}
      <button class="rakip" data-a="sezon">${svg('kartal')}<span><b>Sezon kartı</b><small>Bu ayın 30 basamaklı ödül yolu.</small></span><span>${szSev()}/${SZ_ADIM}${szSev() > sz().al ? ' 🎁' : ''}</span></button>
      <button class="rakip" data-a="rozetler">${svg('kumsaati')}<span><b>Rozetlerin</b><small>Her rozet ${ROZET_ODUL} akçe kazandırır.</small></span><span>${Object.keys(D.rozet || {}).length}/${ROZET.length}</span></button>
      ${aracYok() ? '<h2>Ana ekranın</h2><button class="ana" style="width:100%" data-a="aracekle">Günün kartını ana ekranıma koy</button>' : ''}
      <h2>Paylaş ve eğlen</h2><div style="display:grid;gap:10px"><button class="ikinci" data-a="iphone">Oyunu iPhone\'a gönder</button>${TEL ? '<button class="ikinci" data-a="oyungonder">Oyunu arkadaşına gönder</button>' : ''}<button class="ikinci" data-a="adim">Takma adı değiştir</button><button class="ikinci" data-a="ogren">Öğretici</button><button class="ikinci" data-a="nasil">Nasıl oynanır?</button><button class="ikinci" data-a="ayarlar">⚙ Ayarlar</button><button class="ikinci" data-a="sifirla">Hesabı sıfırla</button>${D.yedek ? '<button class="ikinci" data-a="eskihesap">Eski hesaba dön</button>' : ''}</div>`;
    } else if (sayfa === 'kule') { ic = ust1('Kule') + kuleHtml();
    } else if (sayfa === 'desteler') { ic = ust1('Desteler') + destelerHtml();
    } else if (sayfa === 'seruven') {
      const ser = D.ser || 0, kitap = KITAP.map((x, k) => ({ ...x, k, l: BOLUM.map((b, i) => ({ b, i })).filter(y => y.b.k === k) }));
      ic = ust1('Serüven') + `<p class="ipucu">Yeryüzünden Öte Âlem’e, oradan denizin dibine uzanan uzun bir yolculuk. Her bölümü kazanınca yeni bir kart ve akçe kazanırsın. Bitirdiğin bölümleri yeniden oynayabilirsin.</p>
      ${kitap.map(x => { const ac = x.l[0].i <= ser; return `<h2 class="kitap${ac ? '' : ' kilit'}">${x.ad}</h2><p class="ipucu">${ac ? x.not : 'Önce bir önceki kitabı bitir.'}</p>${ac ? x.l.map(({ b, i }) => { const bit = i < ser, simdi = i === ser; return `<button class="rakip bolum${simdi ? ' simdi' : ''}" data-a="bolum" data-i="${i}" ${i > ser ? 'disabled' : ''}>${i > ser ? '<span class="kilitk" aria-hidden="true">🔒</span>' : svg(KISI_RESIM(b))}<span><b>${i + 1}. ${b.ad}</b><small>${b.bolge}${bit ? ' · bitti' : simdi ? ' · sıradaki' : ''}</small></span><span>${bit ? '✓' : simdi ? '▶' : ''}</span></button>`; }).join('') : ''}`; }).join('')}
      ${ser >= BOLUM.length ? '<p class="ipucu" style="text-align:center">Bütün bölümleri bitirdin. Beşinci Kitap yakında!</p>' : ''}`;
    } else if (sayfa === 'profil') {
      benimKod(); profilYay(); const p = benimProf();
      ic = ust1('Profil') + `<div class="profkart"><button class="profsimge" data-a="simgesec" aria-label="Simgeni değiştir"><img src="r-s-${p.simge}.webp" alt=""></button><div><b>${benAd()}</b> <button class="adbtn" data-a="adim" aria-label="Takma adını değiştir">✎</button><small>Arkadaş kodun: <b class="arkkod">${D.kod}</b></small><button class="ikinci kucuk" data-a="kodpaylas">Kodumu paylaş</button></div></div>
      ${profIstat(p)}
      <button class="ikinci" data-a="gorunum" style="width:100%;margin-top:10px">Görünüm: kart kılıfı ve masa</button>
      <h2>Vitrinim</h2><p class="ipucu">En sevdiğin üç kartı burada sergile. Arkadaşların profiline bakınca bunları görür. Değiştirmek için bir yere dokun.</p>
      <div class="vitrin profvitrin">${[0, 1, 2].map(i => p.vitrin[i] ? kart(p.vitrin[i], { tag: 'button', altin: D.altin[p.vitrin[i]] > 0, at: `data-a="vitrinsec" data-i="${i}"` }) : `<button class="bosyer" data-a="vitrinsec" data-i="${i}">+</button>`).join('')}</div>
      <h2>Arkadaşlarım ${D.ark.length ? `(${D.ark.length})` : ''}</h2><button class="ana" data-a="arkekle">Arkadaş ekle</button>
      ${D.ark.length ? D.ark.map((f, i) => `<button class="rakip" data-a="arkbak" data-i="${i}">${svg(f.simge)}<span><b>${temiz(f.ad)}</b><small>${f.kart} kart · ${f.galip} galibiyet${f.lig ? ' · ' + LIG[f.lig].ad : ''}</small></span><span>Bak</span></button>`).join('') : '<p class="ipucu">Henüz arkadaşın yok. Arkadaşından kodunu iste ve ekle.</p>'}
      <p class="ipucu">Profilin (takma adın, vitrinin ve sayıların) ve online düellolarının masası, arkadaş kodunu bilen herkese görünür. Başka bir bilgi gönderilmez.</p><h2>Sürüm</h2><p class="ipucu">Sokemon 1.${window.SURUM_NO || 0}</p><button class="ikinci" data-a="gunceldenetle">Güncelleme var mı?</button>`;
    } else if (sayfa === 'klan') {
      benimKod(); ic = ust1('Klan') + klanHtml() + savHtml() + (D.klan ? `<h2>Klan sohbeti</h2><div id="sohbet" class="sohbet" aria-live="polite">${sohListe()}</div><form id="sohform" class="sohform"><input id="sohgir" maxlength="120" autocomplete="off" placeholder="Klana bir şey yaz..." aria-label="Mesaj"><button class="ana" type="submit">Gönder</button></form>
      <p class="ipucu">Klan kaydın ve sohbet mesajların, klan kodunu bilen herkese görünür. Telefon numarası, adres, şifre gibi kişisel bilgiler yazma. Her üyenin son 15 mesajı saklanır.</p>` : '');
    } else if (sayfa === 'paket') {
      const bedava = D.gun !== bugun();
      ic = ust1('Paketler') + `<div class="vitrin" style="margin:44px 0">${['avize', 'hali', 'firin'].map(i => kart(i, { tag: 'div' })).join('')}</div>
      <p style="text-align:center;margin-bottom:18px">Her pakette 5 kart var, son kart en az Ender çıkar.<br>Fazla kopyalar kaybolmaz, koleksiyonunda birikir.<br>5 tanesini birleştirip altın kart yapabilirsin.<br><b style="color:var(--altin)">Ultra Mega kart çıkma şansı yüzde ${ULTRA_SANS * 100}.</b></p>
      <div style="display:grid;gap:10px">${D.odul > 0 ? `<button class="ana" data-a="odul">Ödül paketini aç (${D.odul})</button>` : ''}${D.efsane > 0 ? `<button class="ana" data-a="efsaneac">Hediye Efsane Paketini aç (${D.efsane})</button>` : ''}<button class="ana" data-a="bedava" ${bedava ? '' : 'disabled'}>${bedava ? 'Günün bedava paketini aç' : 'Bedava paket yarın yenilenir'}</button>
      </div><h2>Paket çeşitleri</h2><div class="paketler">${[...etkinlikler().map(x => ['etk-' + x.id, etkPaket(x)]), ...Object.entries(PAKETLER)].map(([id, p]) => `<button class="pkcesit${p.soy ? ' soylu' : ''}" style="--pr:${p.renk}${p.soy ? `;--z:url(r-z-${p.soy}.webp)` : ''}" data-a="paket" data-i="${id}" ${D.para < p.bedel ? 'disabled' : ''}>${p.soy ? `<img class="pkk" loading="lazy" src="r-k-${kapak(p.soy)}.webp" alt="">` : ''}<b>${p.etk ? '🎉 ' : ''}${p.ad}</b><small>${p.soy && !p.etk ? '5 kart' : p.not}</small><span>${p.bedel} akçe</span></button>`).join('')}</div>`;
    } else {
      const say = KARTLAR.filter(k => D.kol[k.id]).length;
      ic = ust1('Kartlar') + `<h2>Desten: ${D.deste.length} kart</h2><p class="ipucu">12 ile 20 kart arası olabilir. Az kart, aynı kartı bulup evrimleştirmeyi kolaylaştırır. Çıkarmak için karta dokun.</p>
      <div class="deste">${D.deste.map((c, i) => ({ c, i })).sort((a, b) => KART[a.c].bedel - KART[b.c].bedel).map(x => kart(x.c, { altin: D.altin[x.c] > 0, at: `data-a="cikar" data-i="${x.i}"` })).join('')}</div>
      <h2>Hazır desteler</h2><button class="kulekapi" data-a="git" data-i="desteler" style="--z:url(r-z-masal.webp)"><span class="yelpaze">${['masalnine', 'trexkral', 'karasah'].map(x => kart(x, { tag: 'span' })).join('')}</span><span><b>20 usta destesi</b><small>Korsandan satranca. Seçtiğin destenin eksik kartları hediye gelir.</small></span></button>${Object.entries(HAZIR).filter(([a]) => a === 'turk' || a === 'ilk').map(([a, h]) => { const s = ayni(h.deste); return `<button class="rakip" data-a="hazir" data-i="${a}" ${s ? 'disabled' : ''}>${svg(a === 'turk' ? 'akalkan' : 'yumak')}<span><b>${h.ad}</b><small>${h.not}</small></span><span>${s ? 'Seçili' : 'Seç'}</span></button>`; }).join('')}${D.benim && !ayni(D.benim) ? `<button class="rakip" data-a="benim">${svg(D.benim[0])}<span><b>Kendi destem</b><small>Hazır desteye geçmeden önceki desten.</small></span><span>Seç</span></button>` : ''}
      <button class="rakip" data-a="albumler">${svg('kumsaati')}<span><b>Albümler</b><small>Bir soyun bütün kartlarını topla, kılıfını kazan.</small></span><span>${Object.keys(D.album || {}).length}/${Object.keys(SOY).length}${Object.keys(SOY).some(s => !(D.album || {})[s] && albumSay(s).var === albumSay(s).l.length) ? ' 🎁' : ''}</span></button>
      <h2>Koleksiyon ${say}/${KARTLAR.length}</h2><p class="ipucu">İncelemek, desteye eklemek veya birleştirmek için dokun. Ultra Mega kartlara basılı tutarsan hikâyesi oynar.</p>
      <div class="izgara" id="kol">${(kalan = KARTLAR.slice().sort((a, b) => Object.keys(SOY).indexOf(a.soy) - Object.keys(SOY).indexOf(b.soy) || a.bedel - b.bedel).map(k => kart(k.id, { altin: D.altin[k.id] > 0, cls: D.kol[k.id] || D.altin[k.id] ? '' : 'yok', at: `data-a="incele" data-i="${k.id}"`, ek: D.kol[k.id] || D.altin[k.id] ? `<span class="adet">×${D.kol[k.id] || 0}${D.altin[k.id] ? ` · ${D.altin[k.id]} altın` : ''}</span>` : '' }))).splice(0, 8).join('')}</div>`;
    }
    const eski = $('.kay'), kay = eski && eski.dataset.s === sayfa ? eski.scrollTop : 0;
    app.innerHTML = `${susleHtml()}<div class="sayfa"><div class="kay" data-s="${sayfa}">${ic}</div><nav class="alt">${[['duello', 'Düello'], ['seruven', 'Serüven'], ['paket', 'Paketler'], ['kartlar', 'Kartlar'], ['klan', 'Klan'], ['profil', 'Profil']].map(([a, b]) => `<button class="${a === sayfa ? 'sec' : ''}" data-a="git" data-i="${a}">${b}${a === 'duello' && hazirGorev() ? `<span class="nokta" aria-label="Alınacak ödül var">${hazirGorev()}</span>` : ''}</button>`).join('')}</nav></div>`;
    // Yüzlerce kart bir anda çizilmez: liste, kaydırdıkça aşağı doğru uzar.
    const kol = $('#kol'), kayan = $('.kay'), ekle = () => { while (kol && kol.isConnected && kalan.length && kayan.scrollHeight - kayan.scrollTop < kayan.clientHeight * 2.6) kol.insertAdjacentHTML('beforeend', kalan.splice(0, 12).join('')); };
    if (kol) { while (kay && kalan.length && kayan.scrollHeight < kay + kayan.clientHeight * 2) kol.insertAdjacentHTML('beforeend', kalan.splice(0, 48).join('')); kayan.addEventListener('scroll', ekle, { passive: true }); requestAnimationFrame(ekle); }
    $('.kay').scrollTop = kay; if (sayfa === 'kule' && !(eski && eski.dataset.s === 'kule')) requestAnimationFrame(kuleKaydir); if (sayfa === 'klan' && D.klan && !klanUye) klanYukle();
    if (sayfa === 'klan') { sohBasla(); const sb = $('#sohbet'); if (sb) sb.scrollTop = sb.scrollHeight; } else sohDur();
  }
  const BIRLES = id => KART[id].nadir > 3 ? 3 : 5; // altın kart için gereken fazla kopya
  function birles(id) {
    const n = BIRLES(id), des = D.deste.filter(c => c === id).length; if ((D.kol[id] || 0) - des < n) return;
    D.kol[id] -= n; D.altin[id] = (D.altin[id] || 0) + 1; kaydet(); ciz(); SES.cal('ac3');
    ust.innerHTML = `<h1>Altın kart!</h1>${kart(id, { tag: 'div', cls: 'buyuk', altin: 1 })}<p>${n} kopya birleşti ve <b>Altın ${KART[id].ad}</b> oldu. Altın kartlar koleksiyonunda parlar, destende de altın görünür.</p><button class="ana" data-a="kapat">Harika</button>`;
    const o = FX.orta(ust.querySelector('.kart')); FX.parla(o.x, o.y, '#ffe9a0', 3, 700); FX.isin(o.x, o.y, '#ffc94d'); FX.halka(o.x, o.y, '#ffc94d', 3, 700); FX.sac(o.x, o.y, 'kalp', 20, 200);
  }
  function rozetler() {
    const r = D.rozet || {};
    ust.innerHTML = `<h1>Rozetlerin ${Object.keys(r).length}/${ROZET.length}</h1><div class="rozetler">${ROZET.map(x => `<div class="rozet${r[x.id] ? '' : ' kapali'}"><span class="madalya">${svg(x.r)}</span><b>${x.ad}</b><small>${x.not}</small></div>`).join('')}</div><button class="ana" data-a="kapat">Kapat</button>`;
  }
  function incele(id) {
    const k = KART[id], var_ = D.kol[id] || 0, des = D.deste.filter(c => c === id).length;
    const neden = !var_ ? 'Bu kart henüz sende yok' : des >= var_ ? 'Tüm kopyaların destede' : des >= kopya(id) ? `Destede en çok ${kopya(id)} tane olabilir` : D.deste.length >= EN_COK ? 'Deste dolu, önce kart çıkar' : '';
    ust.innerHTML = `<div class="evre">${k.nadir > 3 ? `<div style="width:210px">${kart(id, { tag: 'div', st: 'width:210px;' })}</div>` : [1, 2, 3].map(s => kart(id, { tag: 'div', sv: s })).join('')}</div><p><b>${SOY[k.soy].ad} soyu, ${NADIR[k.nadir]}</b><br>${yazi(k)}<br>${k.nadir > 3 ? 'Destede bir tane olabilir, evrimleşmez.' : 'Aynı kartı üst üste koydukça evrimleşir.'}</p>
      <p class="ipucu">Sende ${var_} tane var${D.altin[id] ? `, ${D.altin[id]} altın` : ''}. ${BIRLES(id)} fazla kopya birleşince altın kart olur.</p><button class="ana" data-a="ekle" data-i="${id}" ${neden ? 'disabled' : ''}>${neden || 'Desteye ekle'}</button>${var_ - des >= BIRLES(id) ? `<button class="ana altinbtn" data-a="birles" data-i="${id}">${BIRLES(id)} kopyayı birleştir: Altın ${k.ad}</button>` : ''}${k.nadir > 3 ? `<button class="ikinci" data-a="hikaye" data-i="${id}">Hikâyesini izle</button>` : ''}<button class="ikinci" data-a="kapat">Kapat</button>`;
  }
  // Kartlar hemen kaydedilir; animasyon yarıda kalsa da kaybolmaz. Yeni kartlar yer varsa doğrudan desteye girer.
  async function paketAc(mac, tur = 'std') {
    sezonXp(10);
    const ek = String(tur).startsWith('etk-') && etkinlikler().find(x => 'etk-' + x.id === tur), p = ek ? etkPaket(ek) : PAKETLER[tur] || PAKETLER.std, havuz = KARTLAR.filter(k => p.soy ? k.soy === p.soy : k.soy !== 'senlik');
    const sec = n => { let a = havuz.filter(k => k.nadir === n); if (!a.length) a = KARTLAR.filter(k => k.nadir === n && k.soy !== 'senlik'); return a[Math.random() * a.length | 0].id; };
    const senlik = () => { const r = Math.random(); return ek.kart[r < .6 ? 0 : r < .9 ? 1 : 2]; };
    const ids = [1, 2, 3, 4].map((_, i) => p.efsane && i === 3 ? sec(3) : sec(Math.random() < (p.efsane ? .4 : .78) ? 1 : Math.random() < .88 ? 2 : 3)), say = D.deste.length;
    // Son kart yüzde 1 ihtimalle Ultra Mega'dır; kesin çıkma kuralı yoktur.
    const ultra = Math.random() < ULTRA_SANS;
    const yok = havuz.filter(k => k.nadir > 3 && !D.kol[k.id]); // önce sende olmayanlar çıkar
    ids.push(ultra ? (yok.length ? yok[Math.random() * yok.length | 0].id : sec(4)) : ek ? senlik() : sec(p.efsane || Math.random() >= .75 ? 3 : 2));
    if (ek && Math.random() < .3) ids[3] = senlik();
    const cikan = ids.map(id => {
      const k = KART[id], n = D.kol[id] || 0; let not, desteye = false; D.kol[id] = n + 1; // fazla kopyalar da saklanır
      const yer = d => d.filter(c => c === id).length < kopya(id) && d.length < EN_COK;
      desteye = !D.hz && yer(D.deste); if (desteye) D.deste.push(id); const kendi = D.hz && D.benim && yer(D.benim); if (kendi) D.benim.push(id);
      not = desteye ? (n ? 'Destene eklendi' : 'Yeni! Destene eklendi') : kendi ? 'Kendi destene eklendi' : n ? `Koleksiyonda ${n + 1} tane` : 'Yeni! Koleksiyona eklendi';
      return { id, html: kart(id, { tag: 'div' }), nadir: k.nadir, soy: k.soy, renk: SOY[k.soy].acik, not, desteye };
    });
    gorevPaket(); art('paket'); kaydet(); kapat(); ciz(); if (ultra) SES.hazirla(ids[4]); await PAKET.ac(cikan, say, p);
    ust.innerHTML = `<h1>Paketinden çıkanlar</h1><div class="paket">${cikan.map(c => kart(c.id, { tag: 'div', ek: `<span class="yeni">${c.desteye ? 'Destende' : 'Koleksiyonda'}</span>` })).join('')}</div>
      <p>Destende ${D.deste.length} kart var. Kartlar sayfasından düzenleyebilirsin.</p><div class="dizi">${mac === undefined ? '' : `<button class="ana" data-a="mac" data-i="${mac}">Yeni düello</button>`}<button class="${mac === undefined ? 'ana' : 'ikinci'}" data-a="kapat">Tamam</button></div>`;
    ciz();
  }
  // ---------- rehber: oyunun her şeyini sayfa sayfa anlatır (öğreticinin sonunda ve "Nasıl oynanır?" düğmesinde) ----------
  const REHBER = [
    ['Amaç', 'yumak', 'Rakibin canını <b>15</b>’ten <b>0</b>’a indiren kazanır. Kalp, canını gösterir.'],
    ['Akçe', 'kumbara', 'Kartın köşesindeki sarı sayı, onu oynamanın <b>akçe bedelidir</b>. Her turun başında <b>5 akçe</b> gelir. Harcamadığın akçe silinmez, sonraki tura kalır. En fazla 30 akçe birikir.'],
    ['Kart koymak', 'cezve', 'Kartı elinden tut, masaya sürükle ve bırak. Öndeki yere <b>Öncü</b>, arkadaki üç yere <b>Destek</b> denir.'],
    ['Öncü', 'kurt', 'Öncü dövüşen karttır. Turunu bitirirken <b>Saldır</b> ya da <b>Savun</b> seç. Savunan öncü yarım hasar alır. Yeni koyduğun kart aynı tur saldırabilir.'],
    ['Destek', 'makara', 'Arkadaki kartlar korunur. Öncüyle <b>aynı renkten</b> her destek ona +1 güç verir. Turda bir kez bir desteği öncünün üstüne sürükleyip yerlerini değiştirebilirsin.'],
    ['Kırılma', 'tepsi', 'Öncün kırılırsa kartın bedeli kadar can kaybedersin ve sıradaki destek öne geçer. Önün boşsa hasar doğrudan canına gider.'],
    ['Evrim', 'yumak', 'Aynı kartı masadakinin <b>üstüne</b> bırak: önce <b>Dev</b>, sonra <b>Mega</b> olur. Her evrimde gücü iki katına çıkar, canı artar.'],
    ['Yetenekler', 'asena', 'Kartın altında yeteneği yazar: Çevik, Kalkan, Zehir, Diken, Şifa, Öfke ve daha fazlası. Elindeki bir karta dokunursan ne yaptığı alttaki yazıda çıkar.'],
    ['Savuşturma', 'tepsi', 'Destekteki bir <b>Kalkan</b> kartı, öncüne gelen ölümcül darbeyi yüzde 50 şansla savuşturur. Ama darbe kalkanın kendi canından gider, canı biterse kırılır.'],
    ['Güç küresi', 'semaver', 'Her turunda yüzde 10 ihtimalle bir küre gelir. Bir kartın üstüne sürükle: +2 güç, +2 can verir.'],
    ['Ultra Mega', 'evren', 'Her pakette yüzde 1 şansla <b>Ultra Mega</b> çıkar. Her birinin kendi müziği, hikâyesi ve özel gücü var. Bay Kare ise paketten çıkınca seninle konuşur.'],
    ['Düello', 'kartal', '<b>Düello</b> sayfasında rakibini seçersin. Orada ayrıca <b>günün görevleri</b>, 60 akçelik <b>turnuva</b> (art arda dört rakip), <b>haftanın özel rakibi</b> ve <b>rozetler</b> var.'],
    ['Serüven', 'dusbocek', '<b>Serüven</b> sekmesi hikâye modudur: Yeryüzü, Öte Âlem ve Derin Deniz kitapları. Her bölümde karakterlerle konuşur, sonra düello yaparsın. İlk kazanışta kart ve akçe alırsın.'],
    ['Paketler', 'fener', '<b>Paketler</b> sayfasında her soyun kendi paketi 150 akçe. Son iki kartı kesin Nadide çıkan <b>Efsane Paketi</b> 400 akçe.'],
    ['Kartlar ve deste', 'ayna', '<b>Kartlar</b> sayfasında koleksiyonunu görür, desteni kurarsın. Deste 12 ile 20 kart arası olur. Aynı karttan en çok 3, Ultra Mega’dan 1 tane konur.'],
    ['Birleştirme', 'boncuk', 'Fazla kartlar birikir. Bir kartın <b>5 fazla kopyası</b> birleşince <b>altın kart</b> olur. Ultra Mega’da 3 kopya yeter.'],
    ['Arkadaşlarınla', 'bork', '<b>Online düello</b> ile arkadaşınla oynarsın. <b>Kart takası</b> ile birer kart seçip değiştirirsiniz. İkinizin de oyunu aynı sürümde olmalı.'],
    ['Hazırsın!', 'baykare', 'Takma adını ana sayfadan değiştirebilirsin. Bu rehberi istediğin zaman <b>Nasıl oynanır?</b> düğmesinden yeniden açabilirsin.']
  ];
  let rehberSon = null; // rehber bitince ne olacağı (öğreticide ödül ekranı)
  function rehber(i = 0, son = rehberSon) {
    rehberSon = son; const [b, id, m] = REHBER[i], n = REHBER.length;
    ust.innerHTML = `<h1>${b}</h1><small class="ipucu">${i + 1}/${n}</small><div style="width:150px;margin:6px auto">${kart(id, { tag: 'div' })}</div><p style="text-align:left">${m}</p><div class="dizi">${i ? '<button class="ikinci" data-a="rehbergeri">Geri</button>' : ''}<button class="ana" data-a="rehberileri">${i < n - 1 ? 'İleri' : 'Anladım'}</button></div>`;
    ust.dataset.r = i;
  }
  const nasil = () => rehber(0, null);

  // ---------- savaş ----------
  const onbellek = new Map();
  const yaz = (sel, html) => { const el = $(sel); if (el && onbellek.get(sel) !== html) { el.innerHTML = html; onbellek.set(sel, html); } };
  const yerEl = (p, y) => $(`#y${p}${y}`), soyRenk = id => SOY[KART[id].soy].acik;
  const KALKAN = '<svg class="klk" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 2l16 6v13q0 14-16 21Q4 35 4 21V8z" fill="#3f8fe0" stroke="#fff" stroke-width="3"/></svg>';
  const benim = () => !!G && G.sira === 0 && !mesgul && G.biten === null;
  function iskelet() {
    onbellek.clear();
    const yer = (p, y) => `<div class="yer" id="y${p}${y}" data-a="bak" data-p="${p}" data-i="${y}"></div>`;
    const arka = p => `<div class="sira arka">${[1, 2, 3].map(y => yer(p, y)).join('')}</div>`;
    const on = p => `<div class="sira on"><span class="yan${p}"><span class="canb" id="c${p}"></span><span class="yuva" id="k${p}"></span></span>${yer(p, 0)}<span class="yigin" id="d${p}"></span></div>`;
    app.innerHTML = `<div class="sayfa savas${D.mac && D.mac.ku !== undefined ? ' usta' : ''}" style="${D.mac && D.mac.ku !== undefined ? `--z:url(r-y-${USTA[D.mac.ku].soy}.webp)` : ''}"><div class="oyuncu"><button class="cik" data-a="birak" aria-label="Düellodan çık">✕</button><b>${rakip().ad}</b><small id="relt"></small>${G && (G.ogr || G.izle) ? '' : '<button class="tepbtn" data-a="tepac" aria-label="Tepki gönder">💬</button>'}</div>
      <button class="alanbant" id="alanb" data-a="alanbak" hidden></button><div class="meydan" id="meydan">${arka(1)}${on(1)}${on(0)}${arka(0)}</div>
      <div class="bilgi" id="bilgi" aria-live="polite"></div><div class="el" id="el"></div>
      <div class="tur"><span class="akce" id="akce"></span><span class="secim" id="secim"></span></div></div>`;
  }
  function savasCiz(o = G.o, atla = '') {
    if (!$('.savas')) iskelet(); if (!atla) muzikSec(o);
    for (const p of [0, 1]) {
      for (let y = 0; y < 4; y++) {
        if (atla === `${p}${y}`) continue;
        const v = o[p].saha[y];
        yaz(`#y${p}${y}`, v ? kart(v.id, { tag: 'span', saha: 1, sv: v.sv, guc: KURAL.guc({ o }, p, y), can: Math.max(0, v.can), tam: KURAL.enCok(v), altin: p === 0 && D.altin[v.id] > 0, cls: (v.kure ? 'kureli ' : '') + (v.id === 'baykare' && !y ? 'beyefendi' : ''), cz: v.id === 'baykare' && !y ? SAPKA : '', ek: v.savun ? KALKAN : '' }) : `<i>${y ? 'Destek' : 'Öncü'}</i>`);
      }
      yaz('#k' + p, o[p].kure ? '<span class="kure"></span>' : `<small>${p ? 'Rakip' : 'Küren'}</small>`);
      yaz('#c' + p, `♥︎ ${o[p].can}` + (o[p].ceket ? CEKET : '')); // Bay Kare'nin ceketi maç bitene kadar kalplerin üzerinde
      yaz('#d' + p, `<span class="sirt"></span><small>${o[p].deste.length}</small>`);
    }
    yaz('#relt', `Elinde ${o[1].el.length} kart`);
    { const al = KURAL.alanNe(o), b = $('#alanb'); if (b) { b.hidden = !al; if (al) yaz('#alanb', `<img src="r-s-${al.id}.webp" alt=""><span><b>Saha: ${KART[al.id].ad}</b><small>${al.p ? 'rakibin' : 'senin'} · dokun</small></span>`); b.classList.toggle('rakipalan', !!al && al.p === 1); } }
    const n = o[0].el.length, ar = Math.min(60, 270 / Math.max(1, n - 1));
    yaz('#el', o[0].el.map((c, i) => { const k = i - (n - 1) / 2; return kart(c, { cls: KART[c].bedel > o[0].akce && G.sira === 0 ? 'pas' : '', st: `--x:${k * ar}px;--y:${k * k * 2.4}px;--a:${k * 4.5}deg`.replace('--a', '--d'), at: `data-a="el" data-i="${i}"` }); }).join(''));
    yaz('#akce', G.ogr ? `${'<i class="dolu"></i>'.repeat(o[0].akce)}${'<i></i>'.repeat(Math.max(0, o[0].ust - o[0].akce))}` : '<i class="dolu"></i>'.repeat(o[0].akce)); $('#akce').classList.toggle('cok', !G.ogr && o[0].akce > 10);
    yaz('#bilgi', bilgi);
    const f = o[0].saha[0], ac = benim();
    yaz('#secim', !ac ? '<button class="ana" disabled>Bekle</button>' : !f ? '<button class="ana" data-a="bitir" data-i="gec">Turu bitir</button>'
      : `<button class="ana sald" data-a="bitir" data-i="saldir">Saldır</button><button class="ana savn" data-a="bitir" data-i="savun">Savun</button>`);
  }
  // Evrim: kart havalanır, titreyip bembeyaz parlar, yeni hâliyle açılır ve masaya çakılır.
  async function evrimOynat(e) {
    const y = yerEl(e.p, e.y), v = e.s[e.p].saha[e.y], k = KART[e.id], o = FX.orta(y), mega = e.sv > 2, soy = k.soy;
    const x = innerWidth / 2, yy = innerHeight * .42, s = Math.min(1.35, innerWidth / FX.W * .62), bas = { x: o.x, y: o.y, s: o.w / FX.W };
    const perde = document.createElement('div'); perde.className = 'perde'; $('#fx').append(perde); perde.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: 'forwards' });
    const d = FX.ucan(kart(e.id, { tag: 'div', sv: e.sv - 1 }) + '<span class="beyaz"></span>', bas);
    savasCiz(e.s); y.firstElementChild.style.opacity = 0;
    await FX.oyn(d, [{ transform: FX.poz(bas) }, { transform: FX.poz({ x, y: yy, s }) }], { duration: 360, easing: 'cubic-bezier(.2,.8,.3,1)' });
    const by = d.querySelector('.beyaz'), tit = mega ? 14 : 10;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; FX.mermi({ x: x + Math.cos(a) * 190, y: yy + Math.sin(a) * 220 }, { x, y: yy }, i % 2 ? '#ffc94d' : SOY[soy].acik, 420 + i * 35, 1.3); }
    by.animate([{ opacity: 0 }, { opacity: .25, offset: .4 }, { opacity: 1 }], { duration: 620, fill: 'forwards' });
    SES.cal(mega ? 'mega' : 'evrim'); await FX.oyn(d, Array.from({ length: tit }, (_, i) => ({ transform: FX.poz({ x: x + (i % 2 ? 1 : -1) * i * .7, y: yy, s: s * (1 - i * .012), rz: (i % 2 ? 1 : -1) * i * .35 }) })), { duration: 640 });
    d.querySelector('.kart').outerHTML = kart(e.id, { tag: 'div', sv: e.sv, guc: KURAL.guc({ o: e.s }, e.p, e.y), can: v.can });
    FX.parla(x, yy, '#fff', 3.2, 520); FX.isin(x, yy, '#ffc94d'); FX.halka(x, yy, SOY[soy].acik, 3, 620); FX.halka(x, yy, '#ffc94d', 2.4, 560, 90); FX.sac(x, yy, soy, mega ? 26 : 18, mega ? 230 : 170); FX.sars(mega ? 14 : 9);
    if (mega) setTimeout(() => { FX.isin(x, yy, '#ff7a3c'); FX.halka(x, yy, '#ff7a3c', 3.4, 650); }, 220);
    by.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' });
    const ad = document.createElement('div'); ad.className = 'evad' + (mega ? ' mega' : ''); ad.textContent = adi(e.id, e.sv) + '!'; $('#fx').append(ad);
    ad.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.2)', opacity: 1, offset: .6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 340, fill: 'forwards' });
    await FX.oyn(d, [{ transform: FX.poz({ x, y: yy, s: s * .85 }) }, { transform: FX.poz({ x, y: yy, s: s * (mega ? 1.3 : 1.18) }), offset: .3 }, { transform: FX.poz({ x, y: yy, s: s * 1.06 }) }], { duration: 420 });
    await FX.bekle(mega ? 620 : 420); ad.remove();
    perde.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).finished.catch(() => { }).then(() => perde.remove());
    const son = { x, y: yy, s: s * 1.06 };
    await FX.firlat(d, son, y, { bedel: mega ? 7 : 4, soy, renk: SOY[soy].acik, rakip: e.p, kisa: son });
    if (y.firstElementChild) y.firstElementChild.style.opacity = '';
  }
  async function cenaze(hy, hk) { // siyah cenaze arabası gelir, kartı arkasına alır ve götürür
    const { oyn, bekle } = FX, r = hy.getBoundingClientRect(), m = $('#meydan').getBoundingClientRect(), sol = r.left + r.width / 2 > m.left + m.width / 2, w = 150, y = r.bottom - 52;
    const car = document.createElement('div'); car.className = 'cenaze'; car.innerHTML = CENAZE; $('#fx').append(car); if (sol) car.firstElementChild.style.transform = 'scaleX(-1)'; // burnu gittiği yöne baksın
    const dur = r.left + r.width / 2 - (sol ? w * .18 : w * .82), dis = sol ? -w - 20 : innerWidth + 20, git = sol ? innerWidth + 20 : -w - 20, p = x => ({ transform: `translate(${x}px,${y}px)` });
    SES.cal('firlat', .5); await oyn(car, [p(dis), { ...p(dur + (sol ? 8 : -8)), offset: .85 }, p(dur)], { duration: 900, easing: 'ease-out' });
    await bekle(180); // kart sessizce arka kapıdan içeri kayar
    await oyn(hk, [{ transform: 'none', opacity: 1 }, { transform: `translateY(${r.height * .28}px) scale(.4)`, opacity: .9, offset: .7 }, { transform: `translateY(${r.height * .36}px) scale(.2)`, opacity: 0 }], { duration: 560, easing: 'ease-in' });
    hk.style.opacity = 0; SES.cal('tik', .5); await bekle(260);
    await oyn(car, [p(dur), p(dur + (sol ? -6 : 6)), p(git)], { duration: 1000, easing: 'ease-in' }); car.remove();
  }
  const CEKET = '<svg class="ceket" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 38L6 14Q8 8 15 6L20 16 25 6Q32 8 34 14L36 38Z" fill="#1b1b22" stroke="#000" stroke-width="1.2"/><path d="M15 6L20 16 25 6 22 5 20 9 18 5Z" fill="#fff"/><path d="M19 9H21L22 20 20 23 18 20Z" fill="#d2202c"/><path d="M15 6L18 22 14 18 12 12ZM25 6L22 22 26 18 28 12Z" fill="#2c2c36"/></svg>';
  // ---------- profil ve arkadaşlar ----------
  // ---------- online güncelleme: sitede daha yeni bir sürüm varsa haber verir ----------
  const SITE = 'https://serkantoxa-svg.github.io/sokemon-tc-paket/';
  async function guncelDenetle(elle) {
    let no = 0; try { const r = await fetch(SITE + 'surum.json?' + Date.now(), { cache: 'no-store' }); no = +(await r.json()).no || 0; } catch (e) { if (elle) tost('İnternete bağlanılamadı.'); return; }
    if (!TEL) { if (elle) tost('Bu sürüm kendiliğinden güncellenir.'); return; }
    if (no > (window.SURUM_NO || 0)) ust.innerHTML = `<h1>Yeni güncelleme var!</h1>${kart('baykare', { tag: 'div', cls: 'buyuk' })}<p>Sokemon 1.${no} çıktı. Senin sürümün 1.${window.SURUM_NO || 0}.<br>İndirip kurunca kartların ve ilerlemen yerinde kalır.</p><div class="dizi"><button class="ikinci" data-a="kapat">Sonra</button><button class="ana" data-a="guncelindir">İndir ve kur</button></div>`;
    else if (elle) tost('En yeni sürümü kullanıyorsun.');
  }
  setTimeout(() => { if (!G) guncelDenetle(false); }, 4000);
  const benimKod = () => { if (!D.kod) { D.kod = ONLINE.arkKodUret(); kaydet(); } return D.kod; };
  const benimProf = () => ({ lig: ligKat((D.lig || {}).p || 0), ad: benAd(), simge: D.kol[D.prof.simge] || D.altin[D.prof.simge] ? D.prof.simge : 'yumak', vitrin: D.prof.vitrin.filter(id => KART[id] && (D.kol[id] || D.altin[id])), kart: KARTLAR.filter(k => D.kol[k.id] || D.altin[k.id]).length, galip: D.galip || 0, rozet: Object.keys(D.rozet || {}).length, ser: D.ser || 0, altin: Object.values(D.altin).filter(n => n > 0).length });
  let sonYayin = '';
  const profilYay = () => { const p = JSON.stringify(benimProf()); if (p === sonYayin) return; sonYayin = p; try { ONLINE.profilYayinla(benimKod(), JSON.parse(p)); } catch (e) { } };
  const profIstat = p => `<div class="profistat">${[['Kart', `${p.kart}/${KARTLAR.length}`], ['Galibiyet', p.galip], ['Rozet', `${p.rozet}/${ROZET.length}`], ['Serüven', `${p.ser}/${BOLUM.length}`], ['Altın kart', p.altin], ['Lig', LIG[p.lig || 0].ad]].map(([b, v]) => `<span><b>${v}</b><small>${b}</small></span>`).join('')}</div>`;
  const kartSecici = (baslik, hedef) => { const l = KARTLAR.filter(k => D.kol[k.id] || D.altin[k.id]); ust.innerHTML = `<h1>${baslik}</h1><div class="izgara secici">${l.map(k => kart(k.id, { tag: 'button', altin: D.altin[k.id] > 0, at: `data-a="${hedef}" data-i="${k.id}"` })).join('')}</div><div class="dizi">${hedef === 'vitrinkoy' ? '<button class="ikinci" data-a="vitrinbos">Bu yeri boşalt</button>' : ''}<button class="ana" data-a="kapat">Vazgeç</button></div>`; };
  let vitrinYer = 0;
  // ---------- albüm, kılıflar, masa temaları ----------
  const ALBUM_ODUL = 150;
  const KILIF = [{ id: 'klasik', ad: 'Klasik', a: '#a8325a', b: '#e3b04b' }, ...Object.entries(SOY).map(([id, s]) => ({ id, ad: s.ad + ' kılıfı', a: s.renk, b: s.acik, album: id })), { id: 'sezon', ad: 'Sezon Şampiyonu', a: '#1a1124', b: '#ffd84a', sezon: 30 }, { id: 'saf', ad: 'Saf Altın', a: '#8a6418', b: '#fff3a0', fiyat: 600 }];
  const MASA = [{ id: 'klasik', ad: 'Tılsım Masası', t: '#0000' }, { id: 'buzul', ad: 'Buzul Masası', t: '#6ac8ff4a', fiyat: 300 }, { id: 'volkan', ad: 'Volkan Masası', t: '#ff5a2a4a', fiyat: 300 }, { id: 'ote', ad: 'Öte Âlem Masası', t: '#b060ff4a', fiyat: 300 }, { id: 'deniz', ad: 'Derin Deniz Masası', t: '#2ab8b84a', fiyat: 300 }, { id: 'demirhane', ad: 'Demirhane Masası', t: '#d8a0604a', sezon: 10 }, { id: 'gokyuzu', ad: 'Gökyüzü Masası', t: '#fff3a04a', sezon: 20 }];
  const gor = () => { D.gor = D.gor || { k: 'klasik', m: 'klasik', ka: {}, ma: {} }; return D.gor; };
  const kAcik = x => x.id === 'klasik' || !!gor().ka[x.id], mAcik = x => x.id === 'klasik' || !!gor().ma[x.id];
  (() => { const st = document.createElement('style'); st.textContent = KILIF.filter(x => x.id !== 'klasik').map(x => `body[data-kilif="${x.id}"] .sirt{background:radial-gradient(circle,${x.b} 0 16%,${x.a} 17% 30%,${x.b} 31% 35%,${x.a} 36%)!important;border-color:${x.b}!important;box-shadow:3px 3px 0 ${x.a}!important}`).join('') + MASA.filter(x => x.id !== 'klasik').map(x => `body[data-masa="${x.id}"] .meydan{background:linear-gradient(${x.t},${x.t}),url(r-masa.webp) center/112% auto no-repeat,radial-gradient(circle at 50% 50%,#4a2c5e 0,#2a1a3a 44%,#120b1a 100%)!important}`).join(''); document.head.append(st); })();
  const gorUygula = () => { const g = gor(); document.body.dataset.kilif = KILIF.some(x => x.id === g.k && kAcik(x)) ? g.k : 'klasik'; document.body.dataset.masa = MASA.some(x => x.id === g.m && mAcik(x)) ? g.m : 'klasik'; };
  const kNe = x => kAcik(x) ? (gor().k === x.id ? 'Seçili' : 'Seç') : x.fiyat ? `${x.fiyat} akçe` : x.album ? `${SOY[x.album].ad} albümünü tamamla` : `Sezon kartı ${x.sezon}. basamak`;
  const mNe = x => mAcik(x) ? (gor().m === x.id ? 'Seçili' : 'Seç') : x.fiyat ? `${x.fiyat} akçe` : `Sezon kartı ${x.sezon}. basamak`;
  function gorunum() {
    const g = gor();
    ust.innerHTML = `<h1>Görünüm</h1><div class="gorkay"><h2>Kart kılıfı</h2><p class="ipucu">Destenin ve rakibin elindeki kartların arkası. Albümleri tamamlayarak yenilerini açarsın.</p><div class="gorlist">${KILIF.map(x => `<button class="gorsec${g.k === x.id ? ' sec' : ''}${kAcik(x) ? '' : ' kilit'}" data-a="kilifsec" data-i="${x.id}"><span class="sirt onizle" style="background:radial-gradient(circle,${x.b} 0 16%,${x.a} 17% 30%,${x.b} 31% 35%,${x.a} 36%);border-color:${x.b}"></span><b>${x.ad}</b><small>${kNe(x)}</small></button>`).join('')}</div>
      <h2>Masa</h2><p class="ipucu">Düellolarda oynadığın masanın rengi.</p><div class="gorlist">${MASA.map(x => `<button class="gorsec${g.m === x.id ? ' sec' : ''}${mAcik(x) ? '' : ' kilit'}" data-a="masasec" data-i="${x.id}"><span class="masaon" style="background:linear-gradient(${x.t},${x.t}),url(r-masa.webp) center/cover"></span><b>${x.ad}</b><small>${mNe(x)}</small></button>`).join('')}</div></div><button class="ana" data-a="kapat">Tamam</button>`;
  }
  function gorSec(tur, id) {
    const g = gor(), L = tur === 'k' ? KILIF : MASA, x = L.find(y => y.id === id), acik = tur === 'k' ? kAcik : mAcik; if (!x) return;
    if (!acik(x)) { if (!x.fiyat) { tost(tur === 'k' ? kNe(x) + ' ile açılır.' : mNe(x) + ' ile açılır.'); return; } if (D.para < x.fiyat) { tost(`${x.fiyat} akçe gerekiyor, ${D.para} akçen var.`); return; } D.para -= x.fiyat; (tur === 'k' ? g.ka : g.ma)[x.id] = 1; SES.cal('akce'); tost(`${x.ad} açıldı!`); }
    if (tur === 'k') g.k = id; else g.m = id; kaydet(); gorUygula(); gorunum();
  }
  const albumSay = s => { const l = KARTLAR.filter(k => k.soy === s); return { l, var: l.filter(k => D.kol[k.id] || D.altin[k.id]).length }; };
  function albumler() {
    D.album = D.album || {};
    ust.innerHTML = `<h1>Albümler</h1><p class="ipucu">Bir soyun bütün kartlarını topla, albümü tamamla: ${ALBUM_ODUL} akçe ve o soyun kart kılıfı senin.</p><div class="gorkay albumler">${Object.entries(SOY).map(([s, y]) => { const a = albumSay(s), tam = a.var === a.l.length; return `<div class="albumsat" style="--r:${y.renk};--a:${y.acik}"><b>${y.ad}</b><small>${a.var}/${a.l.length} kart</small><span class="ligbar"><i style="width:${a.var / a.l.length * 100}%;background:${y.acik}"></i></span>${D.album[s] ? '<small>Tamamlandı ✓</small>' : tam ? `<button class="ana kucuk" data-a="albumal" data-i="${s}">Ödülü al</button>` : ''}</div>`; }).join('')}</div><button class="ana" data-a="kapat">Tamam</button>`;
  }
  function albumAl(s) { D.album = D.album || {}; if (D.album[s] || !SOY[s]) return; const a = albumSay(s); if (a.var < a.l.length) return; D.album[s] = 1; D.para += ALBUM_ODUL; gor().ka[s] = 1; SES.cal('kazan'); kaydet(); tost(`${SOY[s].ad} albümü tamam! +${ALBUM_ODUL} akçe ve ${SOY[s].ad} kılıfı.`); albumler(); }
  // ---------- sezon kartı: her ay 30 basamak ----------
  const SZ_ADIM = 30, SZ_XP = 100;
  const szAy = () => { const t = new Date(); return `${t.getFullYear()}-${t.getMonth() + 1}`; };
  const sz = () => { if (!D.sz || D.sz.ay !== szAy()) D.sz = { ay: szAy(), xp: 0, al: 0 }; return D.sz; };
  const szSev = () => Math.min(SZ_ADIM, Math.floor(sz().xp / SZ_XP));
  const szOdul = i => i === 30 ? { t: 'kilif', id: 'sezon', ad: 'Sezon Şampiyonu kılıfı ve Efsane Paketi' } : i === 10 ? { t: 'masa', id: 'demirhane', ad: 'Demirhane Masası' } : i === 20 ? { t: 'masa', id: 'gokyuzu', ad: 'Gökyüzü Masası' } : i % 5 === 0 ? { t: 'paket', ad: 'Ödül paketi' } : { t: 'akce', n: 30 + i * 3, ad: `${30 + i * 3} akçe` };
  function sezonXp(n) { const s = sz(), once = szSev(); s.xp += n; const y = szSev(); if (y > once) setTimeout(() => tost(`Sezon kartı: ${y}. basamağa çıktın! Ödülünü almayı unutma.`), 900); }
  function sezonAc() { // adı 'sezon' olamaz: ekler.js'teki lig ayı hesabını gölgeler
    const s = sz(), sv = szSev(), kal = sv - s.al, gun = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate();
    ust.innerHTML = `<h1>Sezon kartı</h1><p class="ipucu">Her düello, paket ve bulmaca puan kazandırır. Her ${SZ_XP} puan bir basamak. Sezon ${gun + 1} gün sonra biter, kart sıfırlanır.</p><div style="width:100%;max-width:420px"><b>${sv}. basamak</b> · ${s.xp % SZ_XP}/${SZ_XP} puan<span class="ligbar"><i style="width:${sv >= SZ_ADIM ? 100 : s.xp % SZ_XP}%"></i></span></div>${kal > 0 ? `<button class="ana" data-a="sezonal">Ödülleri al (${kal})</button>` : ''}
      <div class="gorkay szlist">${Array.from({ length: SZ_ADIM }, (_, j) => { const i = j + 1, o = szOdul(i); return `<div class="szadim${i <= s.al ? ' alindi' : i <= sv ? ' hazir' : ''}${o.t !== 'akce' ? ' buyuk' : ''}"><b>${i}</b><small>${o.ad}</small>${i <= s.al ? '<span>✓</span>' : ''}</div>`; }).join('')}</div><button class="ikinci" data-a="kapat">Kapat</button>`;
  }
  function sezonAl() {
    const s = sz(), sv = szSev(); const l = []; while (s.al < sv) { const o = szOdul(++s.al); l.push(o.ad); if (o.t === 'akce') D.para += o.n; else if (o.t === 'paket') D.odul = (D.odul || 0) + 1; else if (o.t === 'masa') gor().ma[o.id] = 1; else { gor().ka[o.id] = 1; D.efsane = (D.efsane || 0) + 1; } }
    if (!l.length) return; SES.cal('kazan'); kaydet(); tost(l.length > 2 ? `${l.length} ödül alındı!` : l.join(', ') + ' alındı!'); sezonAc();
  }
  // ---------- klan: en çok 5 kişi, haftalık ortak puan ve hedef ödülü ----------
  const KLAN_EN = 5, KLAN_HEDEF = 400, KLAN_ODUL = 120; let klanUye = null, klanYuk = false, klanZ = 0;
  // ---- klan savaşı: iki klanın haftalık puanı yarışır; kazanan klanın herkesi ödül alır ----
  const SAV_ODUL = 200; let savBilgi = null;
  function savDegerlendir() { const s = D.klan && D.klan.savs; if (!s || s.w >= hafta() || s.odul) return; s.odul = 1; if (s.biz > s.onlar) { D.para += SAV_ODUL; setTimeout(() => tost(`Klan savaşını ${s.ad || 'rakip klana'} karşı kazandınız! +${SAV_ODUL} akçe`), 1500); } else setTimeout(() => tost(s.biz === s.onlar ? 'Geçen haftaki klan savaşı berabere bitti.' : 'Geçen haftaki klan savaşını kaybettiniz. Bu hafta intikam zamanı!'), 1500); kaydet(); }
  async function savYukle() {
    savDegerlendir(); const k = savKod(); if (!k || !klanUye) { savBilgi = null; const e = $('#savas'); if (e) e.outerHTML = savHtml(); return; }
    const l = await ONLINE.klanOku(k).catch(() => []), onlar = l.filter(x => x.w === hafta()).reduce((t, x) => t + x.p, 0), biz = klanUye.reduce((t, x) => t + x.p, 0), ad = (l.find(x => x.kad) || {}).kad || 'Rakip klan';
    savBilgi = { biz, onlar, ad, n: l.length }; D.klan.savs = { w: hafta(), biz, onlar, ad }; kaydet(); const e = $('#savas'); if (e) e.outerHTML = savHtml();
  }
  const savHtml = () => { if (!D.klan) return ''; const k = savKod();
    if (!k) return `<div id="savas"><h2>Klan savaşı</h2><p class="ipucu">Başka bir klanın kodunu gir; bu haftanın puanları yarışsın. Hafta bitince kazanan klanın herkesi ${SAV_ODUL} akçe alır.</p><form id="savform" class="sohform"><input id="savgir" maxlength="7" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="KABCDEF" aria-label="Rakip klan kodu"><button class="ana" type="submit">Savaş aç</button></form></div>`;
    const b = savBilgi; return `<div id="savas"><h2>Klan savaşı</h2>${b ? `<div class="savkutu"><div><b>${temiz(D.klan.ad)}</b><span>${b.biz}</span></div><i>VS</i><div><b>${temiz(b.ad)}</b><span>${b.onlar}</span></div></div><p class="ipucu">${b.biz > b.onlar ? 'Öndesiniz!' : b.biz < b.onlar ? 'Gerideniz, maç kazanmaya devam!' : 'Başa baş!'} Hafta bitince kazanan klan ${SAV_ODUL} akçe alır. Rakip kodu: ${k}</p>` : '<p class="ipucu">Rakip klan yükleniyor...</p>'}</div>`; };
  function savAc(k) { k = String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!ONLINE.klanKodMu(k)) { tost('Klan kodu K ile başlar ve 7 karakterdir.'); return; } if (k === D.klan.kod) { tost('Kendi klanınla savaşamazsın.'); return; } D.klan.sav = { w: hafta(), kod: k }; kaydet(); klanYay(); savBilgi = null; const e = $('#savas'); if (e) e.outerHTML = savHtml(); savYukle(); }
  // ---- kart hediyesi ----
  function hediyeSec(i) { const f = D.ark[i]; if (!f) return; if (D.hdg === bugun()) { tost('Bugünkü hediyeni gönderdin. Yarın yine gönderebilirsin.'); return; }
    const l = KARTLAR.filter(k => (D.kol[k.id] || 0) >= 2); hdKime = i;
    ust.innerHTML = `<h1>${temiz(f.ad)} için hediye</h1><p class="ipucu">Fazla kopyası olan kartlardan birini seç. Günde bir hediye gönderebilirsin.</p>${l.length ? `<div class="izgara secici">${l.map(k => kart(k.id, { tag: 'button', at: `data-a="hdyolla" data-i="${k.id}"`, ek: `<span class="adet">×${D.kol[k.id]}</span>` })).join('')}</div>` : '<p class="ipucu">Fazla kopyan yok. Paket açtıkça birikir.</p>'}<button class="ikinci" data-a="kapat">Vazgeç</button>`; }
  let hdKime = -1;
  function hediyeYolla(id) { const f = D.ark[hdKime]; if (!f || (D.kol[id] || 0) < 2 || D.hdg === bugun()) return; D.kol[id]--; D.hdg = bugun(); kaydet(); ONLINE.hediyeYolla(f.kod, { k: benimKod(), ad: benAd(), kart: id, z: Date.now() }); SES.cal('firlat'); kapat(); tost(`${KART[id].ad}, ${temiz(f.ad)} adlı arkadaşına gönderildi! Oyunu açınca alacak.`); }
  async function hediyeBak() { const ark = new Set(D.ark.map(f => f.kod)); if (!ark.size) return; const l = await ONLINE.hediyeOku(benimKod()).catch(() => []); D.hdal = D.hdal || {}; let n = 0;
    l.forEach(x => { if (!ark.has(x.k) || x.z <= (D.hdal[x.k] || 0) || x.z > Date.now() + 864e5) return; if (!D.hdal[x.k] && x.z < Date.now() - 30 * 864e5) return; D.hdal[x.k] = x.z; D.kol[x.kart] = (D.kol[x.kart] || 0) + 1; n++; setTimeout(() => tost(`${x.ad} sana ${KART[x.kart].ad} hediye etti! 🎁`), 600 + n * 2600); });
    if (n) { kaydet(); if (!G) ciz(); } }
  setTimeout(() => hediyeBak().catch(() => { }), 4000);
  // ---- klan sohbeti ----
  let sohDin = null, sohKlan = '', sohSon = 0; const sohMap = new Map();
  const sohBen = () => { if (!D.ksoh || D.ksoh.k !== (D.klan && D.klan.kod)) D.ksoh = { k: D.klan && D.klan.kod, m: [] }; return D.ksoh; };
  const sohSaat = z => { const t = new Date(z), b = new Date(); return (t.toDateString() === b.toDateString() ? '' : `${t.getDate()}.${t.getMonth() + 1} `) + `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`; };
  function sohListe() {
    const ben = benimKod(), hep = [{ kod: ben, ad: benAd(), m: sohBen().m }, ...[...sohMap.values()].filter(x => x.kod !== ben)];
    const l = hep.flatMap(x => x.m.map(m => ({ ...m, ad: x.ad, ben: x.kod === ben }))).sort((a, b) => a.z - b.z).slice(-50);
    return l.length ? l.map(m => `<div class="soh${m.ben ? ' ben' : ''}"><small>${m.ben ? 'Sen' : temiz(m.ad)} · ${sohSaat(m.z)}</small><p>${temiz120(m.t)}</p></div>`).join('') : '<p class="ipucu" style="text-align:center">Henüz mesaj yok. İlk selamı sen ver!</p>';
  }
  const temiz120 = t => String(t || '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
  const sohYenile = () => { const el = $('#sohbet'); if (!el) return; const alt = el.scrollHeight - el.scrollTop - el.clientHeight < 40; el.innerHTML = sohListe(); if (alt) el.scrollTop = el.scrollHeight; };
  function sohBasla() {
    if (!D.klan) { sohDur(); return; } if (sohDin && sohKlan === D.klan.kod) return; sohDur(); sohKlan = D.klan.kod; sohMap.clear();
    sohDin = ONLINE.sohbetDinle(sohKlan, x => { const o = sohMap.get(x.kod); if (o && JSON.stringify(o.m) === JSON.stringify(x.m)) return; sohMap.set(x.kod, x); sohYenile(); });
  }
  function sohDur() { if (sohDin) sohDin.kapat(); sohDin = null; sohKlan = ''; }
  function sohYolla(t) {
    t = temiz120(t); if (!t || !D.klan) return; if (Date.now() - sohSon < 2000) { tost('Biraz yavaş, 2 saniye bekle.'); return; } sohSon = Date.now();
    const b = sohBen(); b.m = [...b.m, { t, z: Date.now() }].slice(-15); kaydet(); ONLINE.sohbetYaz(D.klan.kod, { kod: benimKod(), ad: benAd(), m: b.m });
    const g = $('#sohgir'); if (g) { g.value = ''; g.focus(); } sohYenile(); const el = $('#sohbet'); if (el) el.scrollTop = el.scrollHeight;
  }
  const kpBu = () => D.kp && D.kp.w === hafta() ? D.kp.p : 0;
  const klanBen = (cik) => ({ kod: benimKod(), ad: benAd(), kad: D.klan.ad, simge: (D.prof && D.prof.simge) || 'yumak', p: kpBu(), w: hafta(), z: Date.now(), sv: savKod(), ...(cik ? { cik: 1 } : {}) });
  const savKod = () => D.klan && D.klan.sav && D.klan.sav.w === hafta() ? D.klan.sav.kod : '';
  const klanYay = () => { if (D.klan) try { ONLINE.klanYaz(D.klan.kod, klanBen()); } catch (e) { } };
  function klanPuan(n) { if (!D.klan) return; if (!D.kp || D.kp.w !== hafta()) D.kp = { w: hafta(), p: 0 }; D.kp.p += n; clearTimeout(klanZ); klanZ = setTimeout(klanYay, 1500); }
  async function klanYukle() {
    if (!D.klan || klanYuk) return; klanYuk = true; const l = await ONLINE.klanOku(D.klan.kod).catch(() => []); klanYuk = false; const ben = benimKod();
    if (!savKod()) { const s = l.filter(x => x.sv && x.w === hafta()).sort((a, b) => b.z - a.z)[0]; if (s) { D.klan.sav = { w: hafta(), kod: s.sv }; kaydet(); } }
    klanUye = [klanBen(), ...l.filter(x => x.kod !== ben)].map(x => ({ ...x, p: x.w === hafta() ? x.p : 0 })).sort((a, b) => b.p - a.p);
    const el = $('#klanliste'); if (el) el.outerHTML = klanListe(); savYukle();
  }
  const klanListe = () => { if (!klanUye) return '<div id="klanliste"><p class="ipucu">Üyeler yükleniyor...</p></div>'; const top = klanUye.reduce((a, x) => a + x.p, 0), ok = top >= KLAN_HEDEF;
    return `<div id="klanliste"><div class="ligbar"><i style="width:${Math.min(100, top / KLAN_HEDEF * 100)}%"></i></div><p class="ipucu">Bu hafta klan puanı: <b>${top}</b> / ${KLAN_HEDEF}. Hedefe ulaşınca herkes ${KLAN_ODUL} akçe alır.</p>${ok && D.kodul !== hafta() ? '<button class="ana" data-a="klanodul">Haftalık klan ödülünü al</button>' : ok ? '<p class="ipucu">Bu haftanın ödülünü aldın ✓</p>' : ''}
      <div class="liglist">${klanUye.map((x, i) => `<div class="rakip klanuye">${svg(x.simge)}<span><b>${i + 1}. ${temiz(x.ad)}${x.kod === benimKod() ? ' (sen)' : ''}</b><small>${x.p} puan bu hafta</small></span></div>`).join('')}</div><button class="ikinci kucuk" data-a="klanyenile">Yenile</button></div>`; };
  const klanHtml = () => D.klan ? `<h2>Klanım: ${temiz(D.klan.ad)}</h2><p class="ipucu">Klan kodu: <b>${D.klan.kod}</b> · en çok ${KLAN_EN} kişi. Galibiyetlerin klan puanı kazandırır; puanlar her pazartesi sıfırlanır.</p><div class="dizi"><button class="ikinci" data-a="klanpaylas">Kodu paylaş</button><button class="ikinci" data-a="klancik">Klandan ayrıl</button></div>${klanListe()}`
    : `<h2>Klan</h2><p class="ipucu">En çok ${KLAN_EN} arkadaş bir klan kurun. Kazandığınız her maç klan puanı toplar; haftalık hedefe ulaşınca herkes ${KLAN_ODUL} akçe alır.</p><div class="dizi"><button class="ana" data-a="klankur">Klan kur</button><button class="ikinci" data-a="klankatil">Klana katıl</button></div>`;
  const klanKurSor = (h = '') => ust.innerHTML = `<h1>Klan kur</h1><form id="klankurform" class="katil"><label for="klanad">Klanın adı</label><input id="klanad" class="adgir" maxlength="18" autocomplete="off" placeholder="Bozkır Kurtları">${h ? `<p class="ipucu" style="color:#ff8a8a">${h}</p>` : ''}<button class="ana" type="submit">Kur</button></form><button class="ikinci" data-a="kapat">Vazgeç</button>`;
  const klanKatilSor = (h = '') => ust.innerHTML = `<h1>Klana katıl</h1><form id="klankatilform" class="katil"><label for="klangir">Klan kodu (K ile başlar)</label><input id="klangir" class="adgir" maxlength="7" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="KABCDEF">${h ? `<p class="ipucu" style="color:#ff8a8a">${h}</p>` : ''}<button class="ana" type="submit">Katıl</button></form><button class="ikinci" data-a="kapat">Vazgeç</button>`;
  function klanKur(ad) { ad = temiz(ad).slice(0, 18); if (!ad) { klanKurSor('Bir ad yaz.'); return; } D.klan = { kod: ONLINE.klanKodUret(), ad }; klanUye = null; kaydet(); klanYay(); kapat(); ciz(); tost(`${ad} klanı kuruldu! Kodu arkadaşlarına gönder.`); }
  async function klanKatil(k) {
    k = k.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!ONLINE.klanKodMu(k)) { klanKatilSor('Kod K ile başlar ve 7 karakterdir.'); return; }
    ust.innerHTML = '<h1>Klan aranıyor...</h1><p class="ipucu">Birkaç saniye sürebilir.</p>'; const l = await ONLINE.klanOku(k).catch(() => []);
    if (!l.length) { klanKatilSor('Bu kodla bir klan bulunamadı.'); return; } if (l.filter(x => x.kod !== benimKod()).length >= KLAN_EN) { klanKatilSor('Bu klan dolu (5 kişi).'); return; }
    D.klan = { kod: k, ad: (l.find(x => x.kad) || {}).kad || 'Klan' }; klanUye = null; kaydet(); klanYay(); kapat(); ciz(); tost(`${D.klan.ad} klanına katıldın!`);
  }
  const arkSor = (hata = '') => ust.innerHTML = `<h1>Arkadaş ekle</h1><form id="arkform" class="katil"><label for="arkgir">Arkadaşının kodu (örneğin ABCD-EFGH)</label><input id="arkgir" class="adgir" maxlength="9" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="ABCD-EFGH">${hata ? `<p class="ipucu" style="color:#ff8a8a">${hata}</p>` : ''}<button class="ana" type="submit">Ekle</button></form><button class="ikinci" data-a="kapat">Vazgeç</button>`;
  async function arkEkle(k) {
    k = k.toUpperCase().replace(/[^A-Z0-9]/g, ''); k = k.slice(0, 4) + '-' + k.slice(4, 8);
    if (!ONLINE.arkKodMu(k)) { arkSor('Kod 8 harf ve rakamdan oluşur.'); return; } if (k === benimKod()) { arkSor('Bu senin kendi kodun.'); return; }
    if (D.ark.some(f => f.kod === k)) { arkSor('Bu arkadaş zaten listende.'); return; }
    ust.innerHTML = '<h1>Aranıyor...</h1><p>Arkadaşının profili bulunuyor. İnternete bağlı olmalısın.</p>'; const p = await ONLINE.profilAl(k);
    if (!p) { arkSor('Bu koda ait profil bulunamadı. Arkadaşın oyunda bir kez Profil sayfasını açmış olmalı.'); return; }
    D.ark.push({ kod: k, ...p }); kaydet(); SES.cal('kazan'); arkGoster(D.ark.length - 1, p); ciz();
  }
  function arkGoster(i, p) {
    const f = D.ark[i]; if (!f) return; p = p || f;
    ust.innerHTML = `<div class="profkart"><span class="profsimge"><img src="r-s-${p.simge}.webp" alt=""></span><div><b>${temiz(p.ad)}</b><small>Kod: ${f.kod}</small></div></div>${profIstat(p)}<h2>Vitrini</h2><div class="vitrin profvitrin">${p.vitrin.length ? p.vitrin.map(id => kart(id, { tag: 'div' })).join('') : '<p class="ipucu">Vitrini boş.</p>'}</div><div class="dizi"><button class="ana" data-a="arkcagir" data-i="${i}">Düelloya çağır</button><button class="ana" data-a="hdsec" data-i="${i}">Kart hediye et 🎁</button><button class="ikinci" data-a="izle" data-i="${i}">Düellosunu izle</button><button class="ikinci" data-a="arksil" data-i="${i}">Arkadaşlıktan çıkar</button><button class="ikinci" data-a="kapat">Kapat</button></div>`;
  }
  async function arkBak(i) {
    const f = D.ark[i]; if (!f) return; arkGoster(i); const p = await ONLINE.profilAl(f.kod); if (!p || D.ark[i] !== f) return;
    Object.assign(f, p); kaydet(); if (ust.innerHTML.includes(f.kod)) arkGoster(i); if (sayfa === 'profil') ciz();
  }
  async function kareVeda(on, p) { // "Demek buraya kadardı..." der, ajanlarına veda eder, yürüyüp gider
    const { orta, bekle } = FX, el = on.firstElementChild, h = orta(on), fx = $('#fx'); if (!el) return; SES.sahne(null);
    const bal = t => { const b = document.createElement('div'); b.className = 'vedaBalon'; b.textContent = t; b.style.cssText = `left:${h.x}px;top:${h.y - on.offsetHeight * .55}px`; fx.append(b); const w = b.offsetWidth / 2 + 6; b.style.left = Math.max(w, Math.min(innerWidth - w, h.x)) + 'px'; return FX.oyn(b, [{ opacity: 0, transform: 'translate(-50%,-100%) scale(.5)' }, { opacity: 1, transform: 'translate(-50%,-100%) scale(1)' }], { duration: 220, fill: 'forwards' }).then(() => b); };
    el.style.filter = 'grayscale(.6)'; SES.cal('tik', .5);
    let b = await bal('Demek buraya kadardı...'); await bekle(1500); b.remove();
    const aj = [-1, 1].map(s => { const a = document.createElement('img'); a.src = 'r-n-ajan.webp'; a.className = 'korumaAjan'; a.style.cssText = `left:${h.x + s * 70}px;top:${h.y + 10}px`; fx.append(a); return [a, s]; });
    await Promise.all(aj.map(([a, s]) => FX.oyn(a, [{ opacity: 0, transform: `translate(${s * 60 - 50}%,-50%) scale(.6)` }, { opacity: 1, transform: `translate(-50%,-50%) scale(.9)${s > 0 ? ' scaleX(-1)' : ''}` }], { duration: 420, easing: 'ease-out', fill: 'forwards' })));
    SES.cal('tik', .5); b = await bal('Hoşça kalın beyler. İyi iş çıkardınız.'); await bekle(1700); b.remove();
    await Promise.all(aj.map(([a, s]) => { const y = s > 0 ? ' scaleX(-1)' : ''; return FX.oyn(a, [{ transform: `translate(-50%,-50%) scale(.9)${y}` }, { transform: `translate(-50%,-40%) scale(.9,.75)${y}`, offset: .5 }, { transform: `translate(-50%,-50%) scale(.9)${y}` }], { duration: 700 }); }));
    const yon = p ? -1 : 1; await FX.oyn(el, Array.from({ length: 9 }, (_, i) => ({ transform: `translate(${yon * i * 34}px,${i % 2 ? -6 : 0}px) rotate(${i % 2 ? 4 : -4}deg)`, opacity: i < 6 ? 1 : 1 - (i - 5) / 3 })), { duration: 1500, fill: 'forwards' });
    const hc = $('#c' + p); if (hc) { const c = document.createElement('div'); c.className = 'ucanCeket'; c.innerHTML = CEKET; const a = h, b = orta(hc); c.style.cssText = `left:${a.x}px;top:${a.y}px`; fx.append(c); SES.cal('tut', .6); // ceketini çıkarıp kalplerin üzerine bırakır
      await FX.oyn(c, [{ transform: 'translate(-50%,-50%) scale(.6) rotate(-20deg)' }, { transform: `translate(calc(-50% + ${(b.x - a.x) / 2}px),calc(-50% + ${(b.y - a.y) / 2 - 50}px)) scale(1.2) rotate(10deg)` }, { transform: `translate(calc(-50% + ${b.x - a.x}px),calc(-50% + ${b.y - a.y}px)) scale(.8) rotate(0)` }], { duration: 750, easing: 'ease-in-out', fill: 'forwards' }); c.remove(); FX.parla(b.x, b.y, '#ffe066', 1, 300); }
    await Promise.all(aj.map(([a]) => FX.oyn(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }))); aj.forEach(([a]) => a.remove()); el.style.filter = '';
  }
  // Konuşan karakterler masada laf atar (Bay Kare dışında oyuncuyla diyaloğa giren yoktur, bunlar yalnız kendi kendine konuşur)
  const KONUS = {
    ozan: { koy: ['♪ Bozkırda bir yiğit varmış... ♪', '♪ Sazım nerde, sözüm nerde? ♪', '♪ Dinleyin ey ahali! ♪'], vurul: ['♪ Ah, yandım ♪', 'Teli kopardın be!'], olum: ['Türküm yarım kaldı...'] },
    huysuz: { koy: ['Yine mi ben? Belim tutuldu...', 'Kimse sormadı tabii, uyuyordum.', 'Bu masa da amma soğuk!'], vurul: ['Ay! Dikkat etsene be!', 'Bak, şikâyet edeceğim!'], olum: ['Ben demiştim! Kimse dinlemez beni.'] },
    falci: { koy: ['Fincanında büyük bir yenilgi görüyorum... rakibinkini.', 'Kartlar konuşuyor, ben dinliyorum.', 'Yolun açık, kısmetin bol.'], vurul: ['Bu da fincanda vardı.', 'Hmm, bunu bekliyordum.'], olum: ['Bunu... görmemiştim.'] },
    kuzgun: { koy: ['Kartlar neden üşümez? Hep destede dururlar! Gak gak!', 'Bana bakma, sadece geçiyordum.', 'Gak! Parlak bir şey mi gördüm?'], vurul: ['Hey, tüylerim!', 'Gak! Gıdıklandım!'], olum: ['Son şakam... gak.'] }
  };
  function konusOlay(e) {
    let id, y = 0, tur; if (e.t === 'koy') { id = e.id; y = e.y; tur = 'koy'; } else if (e.t === 'olum') { id = e.id; tur = 'olum'; } else if (e.t === 'hasar' && Math.random() < .45) { const v = e.s[e.p] && e.s[e.p].saha[0]; id = v && v.id; tur = 'vurul'; }
    const l = id && KONUS[id] && KONUS[id][tur], el = l && yerEl(e.p, y); if (!el) return; const h = FX.orta(el), b = document.createElement('div'); b.className = 'vedaBalon'; b.textContent = l[Math.random() * l.length | 0];
    b.style.cssText = `left:${h.x}px;top:${h.y - el.offsetHeight * .5}px`; $('#fx').append(b); const w = b.offsetWidth / 2 + 6; b.style.left = Math.max(w, Math.min(innerWidth - w, h.x)) + 'px';
    FX.oyn(b, [{ opacity: 0, transform: 'translate(-50%,-100%) scale(.5)' }, { opacity: 1, transform: 'translate(-50%,-100%) scale(1)', offset: .1 }, { opacity: 1, transform: 'translate(-50%,-100%) scale(1)', offset: .88 }, { opacity: 0, transform: 'translate(-50%,-110%)' }], { duration: 2600 }).then(() => b.remove());
  }
  async function eldivenOynat(e) { // Bay Kare Sonsuzluk Eldiveni'ni giyer: destekte parmak şıklatır, öncüde ajanına verir
    const { orta, bekle, oyn } = FX, fx = $('#fx'), ky = yerEl(e.p, e.y), h = orta(ky), hy = yerEl(1 - e.p, 0), r = orta(hy), TAS = ['#ff2a3a', '#2ad86a', '#b060ff', '#ff8a2a', '#2ab8e8'];
    const res = (src, x, y, w, cls = '') => { const a = document.createElement('img'); a.src = src; a.className = 'eldfx ' + cls; a.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; fx.append(a); return a; };
    const bal = async (t, x, y, ms) => { const b = document.createElement('div'); b.className = 'vedaBalon'; b.textContent = t; b.style.cssText = `left:${x}px;top:${y}px`; fx.append(b); const w = b.offsetWidth / 2 + 6; b.style.left = Math.max(w, Math.min(innerWidth - w, x)) + 'px'; await oyn(b, [{ opacity: 0, transform: 'translate(-50%,-100%) scale(.5)' }, { opacity: 1, transform: 'translate(-50%,-100%) scale(1)' }], { duration: 200, fill: 'forwards' }); await bekle(ms); b.remove(); };
    const bas = e.p ? { x: innerWidth / 2, y: -60 } : { x: innerWidth / 2, y: innerHeight + 40 };
    if (e.mod === 'sik') {
      SES.sahne('baykare'); const g = res('r-k-sonsuzel.webp', bas.x, bas.y, 120); SES.cal('firlat', .7);
      await oyn(g, [{ transform: 'translate(-50%,-50%) scale(1.4) rotate(-30deg)' }, { transform: `translate(calc(-50% + ${h.x - bas.x}px),calc(-50% + ${h.y - bas.y}px)) scale(.55) rotate(0)` }], { duration: 650, easing: 'ease-in-out', fill: 'forwards' });
      g.remove(); const tk = res('r-k-sonsuzel.webp', h.x + 18, h.y + 6, 54, 'takili'); FX.halka(h.x, h.y, '#ffd84a', 1.4, 380); SES.cal('tut', .7);
      await bal('Demek oyunu büyütmek istiyorsunuz...', h.x, h.y - ky.offsetHeight * .55, 1300);
      for (const [i, c] of TAS.entries()) { FX.parla(h.x + 18 + (i - 2) * 6, h.y, c, 1.1, 320); SES.cal('isik', .5, 1 + i * .12); await bekle(140); }
      await oyn(tk, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(1.3) rotate(-14deg)', offset: .6 }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: 340 });
      await bal('şık!', h.x + 30, h.y - 10, 260); FX.parla(innerWidth / 2, innerHeight / 2, '#fff', 9, 520); FX.sars(16); SES.cal('carp');
      if (hy.firstElementChild) { const k = hy.firstElementChild; for (let i = 0; i < 5; i++) { FX.sac(r.x + (Math.random() - .5) * 50, r.y + (Math.random() - .5) * 60, 'kum', 10, 110); await bekle(90); } await oyn(k, [{ opacity: 1, filter: 'none', transform: 'none' }, { opacity: 0, filter: 'grayscale(1) blur(3px)', transform: 'translate(24px,-18px) scale(.9)' }], { duration: 700, fill: 'forwards' }); }
      else await bal('Kimse yok mu?', r.x, r.y - 40, 900);
      await oyn(tk, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); tk.remove(); SES.sahne(null);
    } else {
      const s = e.p ? -1 : 1, aj = res('r-n-ajan.webp', h.x + 70 * s, h.y + 10, 90, 'korumaAjan'); aj.style.width = '';
      await oyn(aj, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(.6)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(.9)' }], { duration: 360, fill: 'forwards' });
      await bal('Al bakalım, bu sende dursun.', h.x, h.y - ky.offsetHeight * .55, 1100);
      const g = res('r-k-sonsuzel.webp', h.x, h.y, 60); SES.cal('firlat', .6);
      await oyn(g, [{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: `translate(calc(-50% + ${35 * s}px),calc(-50% - 50px)) rotate(180deg)`, offset: .5 }, { transform: `translate(calc(-50% + ${70 * s}px),calc(-50% + 20px)) rotate(360deg) scale(.7)` }], { duration: 520, fill: 'forwards' });
      for (const [i, c] of TAS.entries()) { FX.parla(h.x + 70 * s, h.y + 20, c, .9, 260); await bekle(90); }
      const dx = r.x - (h.x + 70 * s), dy = r.y + 30 - (h.y + 10);
      await Promise.all([aj, g].map((el, i) => oyn(el, [{ transform: el.style.transform || (i ? `translate(calc(-50% + ${70 * s}px),calc(-50% + 20px)) scale(.7)` : 'translate(-50%,-50%) scale(.9)') }, { transform: `translate(calc(-50% + ${dx + (i ? 70 * s : 0)}px),calc(-50% + ${dy + (i ? 10 : 0)}px)) scale(${i ? .8 : 1})` }], { duration: 380, easing: 'ease-in', fill: 'forwards' })));
      FX.parla(r.x, r.y, '#ffd84a', 3, 420); FX.halka(r.x, r.y, '#ff2a3a', 2.6, 460); FX.kesik(r.x, r.y); FX.sars(18); SES.cal('yumruk'); TAS.forEach(c => FX.halka(r.x, r.y, c, 1.6, 400));
      await bal('POW!', r.x, r.y - 30, 420);
      await Promise.all([aj, g].map(el => oyn(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }))); aj.remove(); g.remove();
    }
  }
  async function gizliBos(ky) { // vuracak destek kartı yok: el uzanır, tabancayla etrafa bakınır, geri döner
    const { bekle, oyn } = FX, ns = 'http://www.w3.org/2000/svg', ka = ky.getBoundingClientRect(), m = $('#meydan').getBoundingClientRect(), sag = ka.left + ka.width / 2 >= m.left + m.width / 2, yon = ka.top > m.top + m.height / 2 ? -1 : 1;
    const kx = sag ? Math.min(innerWidth - 10, m.right - 4) : Math.max(10, m.left + 4), P0 = { x: sag ? ka.right - 6 : ka.left + 6, y: ka.top + ka.height * .55 }, P1 = { x: kx, y: P0.y }, P2 = { x: kx, y: P0.y + yon * 110 };
    const L1 = Math.abs(P1.x - P0.x), L = L1 + 110, a1 = sag ? 0 : 180, a2 = yon < 0 ? -90 : 90, t1 = L1 / L, ms = 380 + L * .9, poz = (p, a) => ({ transform: `translate(${p.x}px,${p.y}px) rotate(${a}deg)` });
    bilgi = '<span><b>Bay Kare</b>\'nin eli vuracak destek kartı bulamadı.</span>'; yaz('#bilgi', bilgi);
    const sv = document.createElementNS(ns, 'svg'); sv.setAttribute('class', 'gizlisvg'); sv.innerHTML = `<path d="M${P0.x} ${P0.y}H${P1.x}V${P2.y}" fill="none" stroke="#fff8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M${P0.x} ${P0.y}H${P1.x}V${P2.y}" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g>${TABANCA}</g>`; $('#fx').append(sv);
    const kol = [...sv.querySelectorAll('path')].slice(0, 2), el = sv.querySelector('g'); kol.forEach(k => { k.style.strokeDasharray = L; k.style.strokeDashoffset = L; });
    SES.cal('tut', .6);
    await Promise.all([...kol.map(k => oyn(k, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: ms, easing: 'linear' })), oyn(el, [poz(P0, a1), { ...poz(P1, a1), offset: t1 * .92 }, { ...poz(P1, a2), offset: Math.min(.99, t1 + .04) }, poz(P2, a2)], { duration: ms, easing: 'linear' })]);
    await oyn(el, [poz(P2, a2), poz(P2, a2 - 45), poz(P2, a2 + 45), poz(P2, a2)], { duration: 1100, easing: 'ease-in-out' }); await bekle(150);
    await Promise.all([...kol.map(k => oyn(k, [{ strokeDashoffset: 0 }, { strokeDashoffset: L }], { duration: ms * .7, easing: 'ease-in' })), oyn(el, [poz(P2, a2), { ...poz(P1, a2), offset: 1 - t1 }, { ...poz(P1, a1), offset: Math.min(.99, 1 - t1 + .04) }, poz(P0, a1)], { duration: ms * .7, easing: 'ease-in' })]);
    sv.remove(); await bekle(120);
  }
  async function gizliEl(ky, hy, e) { // kartın yanından bir kol çıkar, masanın kenarından uzanır, tabancayla rakibin destek kartını vurur
    const { orta, bekle, oyn } = FX, ns = 'http://www.w3.org/2000/svg', ka = ky.getBoundingClientRect(), hb = hy.getBoundingClientRect(), m = $('#meydan').getBoundingClientRect();
    const sag = ka.left + ka.width / 2 >= m.left + m.width / 2, kx = sag ? Math.min(innerWidth - 10, m.right - 4) : Math.max(10, m.left + 4), yon = hb.top < ka.top ? -1 : 1;
    const P0 = { x: sag ? ka.right - 6 : ka.left + 6, y: ka.top + ka.height * .55 }, P1 = { x: kx, y: P0.y }, P2 = { x: kx, y: yon < 0 ? hb.bottom + 70 : hb.top - 70 }, H = orta(hy);
    const L1 = Math.abs(P1.x - P0.x), L2 = Math.abs(P2.y - P1.y), L = L1 + L2, a1 = sag ? 0 : 180, a2 = yon < 0 ? -90 : 90, a3 = Math.atan2(H.y - P2.y, H.x - P2.x) * 180 / Math.PI;
    bilgi = `<span><b>Bay Kare</b>'nin gizli eli ${KART[e.id].ad} kartını vurdu!</span>`; yaz('#bilgi', bilgi);
    const sv = document.createElementNS(ns, 'svg'); sv.setAttribute('class', 'gizlisvg'); sv.innerHTML = `<path d="M${P0.x} ${P0.y}H${P1.x}V${P2.y}" fill="none" stroke="#fff8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M${P0.x} ${P0.y}H${P1.x}V${P2.y}" fill="none" stroke="#141414" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g>${TABANCA}</g>`; $('#fx').append(sv);
    const kol = [...sv.querySelectorAll('path')].slice(0, 2), el = sv.querySelector('g'), poz = (p, a) => ({ transform: `translate(${p.x}px,${p.y}px) rotate(${a}deg)` }), ks = ky.firstElementChild;
    kol.forEach(k => { k.style.strokeDasharray = L; k.style.strokeDashoffset = L; });
    SES.cal('tut', .6); if (ks) oyn(ks, [{ transform: 'none' }, { transform: 'scale(1.08) rotate(-3deg)' }, { transform: 'none' }], { duration: 420, fill: 'none' });
    const t1 = L1 / L, ms = 380 + L * .9;
    await Promise.all([...kol.map(k => oyn(k, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: ms, easing: 'linear' })), oyn(el, [poz(P0, a1), { ...poz(P1, a1), offset: t1 * .92 }, { ...poz(P1, a2), offset: Math.min(.99, t1 + .04) }, poz(P2, a2)], { duration: ms, easing: 'linear' })]);
    await oyn(el, [poz(P2, a2), poz(P2, a3)], { duration: 220, easing: 'ease-out' }); await bekle(140);
    const uc = { x: P2.x + Math.cos(a3 * Math.PI / 180) * 32, y: P2.y + Math.sin(a3 * Math.PI / 180) * 32 }, hk = hy.firstElementChild;
    for (let i = 0; i < 3; i++) { // üç el ateş
      SES.cal('ates', .8); FX.parla(uc.x, uc.y, '#ffe066', .7, 140); oyn(el, [poz(P2, a3), poz({ x: P2.x - Math.cos(a3 * Math.PI / 180) * 6, y: P2.y - Math.sin(a3 * Math.PI / 180) * 6 }, a3 - 8), poz(P2, a3)], { duration: 150 });
      await FX.mermi(uc, { x: H.x + (i - 1) * 10, y: H.y }, '#e8202a', 170, 1.3);
      FX.parla(H.x, H.y, '#ffd0a8', .8, 200); FX.sac(H.x, H.y, KART[e.id].soy, 6, 90); FX.sars(5 + i * 2);
      if (hk) oyn(hk, [0, 8, -6, 3, 0].map(k => ({ transform: `translateX(${k}px) rotate(${k * .8}deg)` })), { duration: 220, fill: 'none' });
      await bekle(110);
    }
    SES.cal('kir', .8); FX.halka(H.x, H.y, '#e8202a', 1.6, 420);
    await bekle(200);
    if (hk && e.olur) await cenaze(hy, hk); // vurulan kart kırıldıysa cenaze arabası gelip alır
    savasCiz(e.s);
    await oyn(el, [poz(P2, a3), poz(P2, a2)], { duration: 160 });
    await Promise.all([...kol.map(k => oyn(k, [{ strokeDashoffset: 0 }, { strokeDashoffset: L }], { duration: ms * .7, easing: 'ease-in' })), oyn(el, [poz(P2, a2), { ...poz(P1, a2), offset: 1 - t1 }, { ...poz(P1, a1), offset: Math.min(.99, 1 - t1 + .04) }, poz(P0, a1)], { duration: ms * .7, easing: 'ease-in' })]);
    sv.remove(); await bekle(140);
  }
  // Olayları sırayla canlandırır; her olay o andaki durumun kopyasını taşır.
  async function oynat(ol, kaynak) {
    const m = nesil, { orta, bekle } = FX; let uc = -1; // 3B sahnede vurulan taraf
    for (const [sira, e] of ol.entries()) {
      if (m !== nesil) return;
      const on = e.p === undefined ? null : yerEl(e.p, 0), can = $('#c' + e.p); if (OLAY_SES[e.t] && !((e.t === 'koru' || e.t === 'ajankoru') && uc === e.p)) SES.cal(OLAY_SES[e.t]);
      if (e.t === 'koy') {
        const k = KART[e.id], y = yerEl(e.p, e.y), yuz = kart(e.id, { tag: 'div' });
        savasCiz(e.s, `${e.p}${e.y}`);
        let bas = kaynak && kaynak.bas, d = kaynak && kaynak.d;
        if (!d) { bas = e.p ? { x: innerWidth / 2, y: -80, s: .5, ry: 180 } : { x: innerWidth / 2, y: innerHeight - 120, s: .4 }; d = FX.ucan(yuz, bas); }
        kaynak = null;
        await FX.firlat(d, bas, y, { bedel: k.bedel, soy: k.soy, renk: SOY[k.soy].acik, rakip: e.p });
        if (m !== nesil) return;
        if (k.nadir > 3) { tema = e.id; SES.cal(e.id); } savasCiz(e.s);
        if (y.firstElementChild) FX.oyn(y.firstElementChild, [{ transform: 'scale(1.18,.86)' }, { transform: 'scale(.94,1.08)' }, { transform: 'none' }], { duration: 260, fill: 'none' });
        if (k.nadir > 3) { // Ultra Mega masaya iner
          const h = orta(y), ad2 = document.createElement('div'); ad2.className = 'evad mega'; ad2.textContent = k.ad; $('#fx').append(ad2);
          FX.sars(16); FX.parla(h.x, h.y, '#fff', 3.4, 600); FX.isin(h.x, h.y, '#ffb638'); FX.halka(h.x, h.y, SOY[k.soy].acik, 3.6, 760); FX.sac(h.x, h.y, k.soy, 28, 240); setTimeout(() => { FX.isin(h.x, h.y, SOY[k.soy].acik); FX.halka(h.x, h.y, '#ffb638', 4, 760); FX.sars(9); }, 240);
          await FX.oyn(ad2, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .2 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(1)', opacity: 0 }], { duration: 1200 }); ad2.remove();
        }
        await bekle(220);
      } else if (e.t === 'evrim') {
        await evrimOynat(e, on); if (m !== nesil) return;
      } else if (e.t === 'saldir') { // her saldırı 3 boyutlu sahnede oynanır
        const r = 1 - e.p;
        const kl = ol.slice(sira + 1), zh = kl.findIndex(x => x.t === 'zehir'), s = zh < 0 ? kl : kl.slice(0, zh), vu = s.find(x => (x.t === 'hasar' || x.t === 'can' || x.t === 'koru' || x.t === 'ajankoru') && x.p === r), koru = vu && vu.t === 'koru' ? { id: vu.id, sv: vu.sv, n: vu.n, olur: vu.olur, kare: vu.kare } : null, ajan = !!vu && vu.t === 'ajankoru', hs = koru && koru.kare ? s.find(x => x.t === 'hasar' && x.p === r) : vu, a = e.s[e.p].saha[0], d = e.s[r].saha[0];
        await SAHNE.oyna({ p: e.p, a: a.id, asv: a.sv, kure: a.kure, d: d && d.id, dsv: d ? d.sv : 1, savun: d && d.savun, koru, ajan, n: Math.abs(hs && hs.n || 0), olur: (koru && !koru.kare) || ajan ? false : d ? s.some(x => x.t === 'olum' && x.p === r) : s.some(x => x.t === 'son' && x.p === e.p) });
        if (m !== nesil) return; uc = r;
      } else if (e.t === 'hasar' && e.p === uc) { savasCiz(e.s); await bekle(120);
      } else if (e.t === 'koru') {
        const y = yerEl(e.p, e.y), a = orta(y), h = orta(on), el = y.firstElementChild; if (uc === e.p) { await bekle(120); savasCiz(e.s); continue; }
        y.style.zIndex = 5; const t = `translate3d(${h.x - a.x}px,${h.y - a.y}px,0) scale(1.5)`;
        await FX.oyn(el, [{ transform: 'none' }, { transform: t }], { duration: 220, easing: 'ease-in' }); FX.sars(10); FX.parla(h.x, h.y, '#63b7ff', 1.6, 460); FX.halka(h.x, h.y, '#63b7ff', 2.2, 520); FX.sac(h.x, h.y, 'bakir', 14, 130);
        bilgi = `<span><b>${adi(e.id, e.sv)}</b> darbeyi savuşturdu!</span>`; yaz('#bilgi', bilgi); await bekle(320);
        FX.sayi(h.x, h.y - 20, -e.n); await FX.oyn(el, [{ transform: t }, { transform: e.olur ? 'scale(0) rotate(90deg)' : 'none' }], { duration: 240 }); if (e.olur) { SES.cal('kir', .8); FX.sac(h.x, h.y, 'cam', 16, 130); } el.getAnimations().forEach(x => x.cancel()); y.style.zIndex = ''; savasCiz(e.s);
      } else if (e.t === 'ajankoru') { // Bay Kare'nin ajanı araya atlar
        if (uc === e.p) { await bekle(120); continue; }
        const h = orta(on), aj = document.createElement('img'); aj.src = 'r-n-ajan.webp'; aj.className = 'korumaAjan'; aj.style.cssText = `left:${h.x}px;top:${h.y}px`; $('#fx').append(aj);
        await FX.oyn(aj, [{ transform: 'translate(70px,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.1)', opacity: 1 }], { duration: 260, easing: 'ease-out' });
        FX.sars(8); FX.parla(h.x, h.y, '#63b7ff', 1.4, 400); FX.halka(h.x, h.y, '#63b7ff', 1.8, 480); bilgi = '<span><b>Bay Kare</b>\'nin ajanı onu korudu!</span>'; yaz('#bilgi', bilgi); await bekle(450);
        await FX.oyn(aj, [{ transform: 'translate(-50%,-50%) scale(1.1)', opacity: 1 }, { transform: 'translate(60px,-50%) scale(.6)', opacity: 0 }], { duration: 300, easing: 'ease-in' }); aj.remove();
      } else if (e.t === 'nefes') {
        const a = orta(yerEl(e.p, e.y)), h = [0, 1, 2, 3].map(y => yerEl(1 - e.p, y)); FX.sars(9); FX.parla(a.x, a.y, '#ff7a1e', 2.6, 620);
        await Promise.all(h.flatMap((el, y) => [0, 1, 2, 3].map(i => bekle(i * 80 + y * 50).then(() => { const b = orta(el); return FX.mermi(a, { x: b.x + (i - 1.5) * 12, y: b.y }, i % 2 ? '#ffb638' : '#ff4a12', 360, 2.6); }))));
        savasCiz(e.s); FX.sars(14); h.forEach(el => { const b = orta(el); FX.parla(b.x, b.y, '#ff5a14', 1.3, 460); FX.sac(b.x, b.y, 'bakir', 10, 110); }); await bekle(320);
      } else if (e.t === 'dogus') {
        const h = orta(on); FX.parla(h.x, h.y, '#ffb638', 3, 800); FX.sac(h.x, h.y, 'bakir', 22, 170); FX.sars(10); await bekle(280); savasCiz(e.s);
        FX.isin(h.x, h.y, '#8ff0ff'); FX.halka(h.x, h.y, '#8ff0ff', 3, 700); bilgi = '<span><b>Simurg</b> küllerinden doğdu!</span>'; yaz('#bilgi', bilgi);
        if (on.firstElementChild) await FX.oyn(on.firstElementChild, [{ transform: 'translateY(40px) scale(.2)', opacity: 0 }, { transform: 'translateY(-14px) scale(1.25)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 620, fill: 'none' }); await bekle(260);
      } else if (e.t === 'hukum') {
        const y = document.createElement('div'); y.className = 'evad mega'; y.textContent = 'Ölüm Hükmü!'; $('#fx').append(y); FX.sars(12);
        await FX.oyn(y, [{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .25 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(.9)', opacity: 0 }], { duration: 950 }); y.remove();
      } else if (e.t === 'zehir') {
        uc = -1; const a = orta(yerEl(e.p, e.y)), h = orta(yerEl(1 - e.p, 0)); await Promise.all([0, 1, 2].map(i => bekle(i * 80).then(() => FX.mermi(a, h, '#9be83a', 340, 1.8)))); FX.halka(h.x, h.y, '#9be83a', 1.7, 480);
      } else if (e.t === 'sonnefes') {
        uc = -1; const h = orta(on), b = orta(yerEl(1 - e.p, 0)); bilgi = `<span><b>${KART[e.id].ad}</b> son nefesini verdi!</span>`; yaz('#bilgi', bilgi); FX.parla(h.x, h.y, '#b060ff', 1.6, 420);
        await Promise.all([0, 1, 2, 3].map(i => bekle(i * 70).then(() => FX.mermi(h, b, '#b060ff', 380, 2))));
      } else if (e.t === 'dondur') {
        const h = orta(on); savasCiz(e.s); FX.parla(h.x, h.y, '#8ff0ff', 1.4, 460); FX.halka(h.x, h.y, '#d8f8ff', 1.8, 480); FX.sac(h.x, h.y, 'cam', 12, 100); FX.sayi(h.x - 34, h.y - 10, -1); await bekle(320);
      } else if (e.t === 'ofke') {
        const h = orta(on); savasCiz(e.s); FX.halka(h.x, h.y, '#ff5a3c', 1.8, 460); FX.sac(h.x, h.y, 'kalp', 10, 90); FX.sayi(h.x + 30, h.y - 20, e.n, true); await bekle(240);
      } else if (e.t === 'esya') { // eşya uçup kartın üstüne takılır
        savasCiz(e.s); const y = yerEl(e.p, e.y), h = orta(y), bas = e.p ? { x: innerWidth / 2, y: -40 } : { x: innerWidth / 2, y: innerHeight + 30 }, im = document.createElement('img'); im.src = `r-k-${e.id}.webp`; im.className = 'eldfx'; im.style.cssText = `left:${bas.x}px;top:${bas.y}px;width:90px`; $('#fx').append(im); SES.cal('firlat', .6);
        await FX.oyn(im, [{ transform: 'translate(-50%,-50%) scale(1.3) rotate(-25deg)' }, { transform: `translate(calc(-50% + ${h.x - bas.x}px),calc(-50% + ${h.y - bas.y}px)) scale(.5) rotate(0)` }], { duration: 560, easing: 'ease-in', fill: 'forwards' }); im.remove();
        SES.cal('evrim', .7); FX.halka(h.x, h.y, '#ffd84a', 1.6, 420); FX.parla(h.x, h.y, '#fff3a0', 2, 360); if (e.n) FX.sayi(h.x, h.y - 20, e.n, true); await bekle(350);
      } else if (e.t === 'alan') { // saha kartı masanın ortasına iner, bütün masa onun rengine bürünür
        if (kaynak && kaynak.d) { kaynak.d.remove(); kaynak.d = null; } const m0 = orta($('#meydan')), bas = e.p ? { x: innerWidth / 2, y: -60 } : { x: innerWidth / 2, y: innerHeight + 40 }, im = document.createElement('img'); im.src = `r-k-${e.id}.webp`; im.className = 'eldfx'; im.style.cssText = `left:${bas.x}px;top:${bas.y}px;width:150px`; $('#fx').append(im); SES.cal('firlat', .7);
        await FX.oyn(im, [{ transform: 'translate(-50%,-50%) scale(.6) rotate(-12deg)' }, { transform: `translate(calc(-50% + ${m0.x - bas.x}px),calc(-50% + ${m0.y - bas.y}px)) scale(1.3) rotate(0)` }], { duration: 620, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' });
        SES.cal('evrim', .8); FX.parla(m0.x, m0.y, SOY[KART[e.id].soy].acik, 3.2, 600); FX.halka(m0.x, m0.y, SOY[KART[e.id].soy].acik, 2.6, 600); FX.sars(6); if (m !== nesil) return; yaz('#bilgi', `<span><b>Saha: ${KART[e.id].ad}.</b> ${ALAN[e.id]}</span>`); await bekle(700);
        await FX.oyn(im, [{ opacity: 1 }, { opacity: 0, transform: `translate(calc(-50% + ${m0.x - bas.x}px),calc(-50% + ${m0.y - bas.y - 120}px)) scale(.3)` }], { duration: 420, easing: 'ease-in', fill: 'forwards' }); im.remove(); savasCiz(e.s);
      } else if (e.t === 'alanetki') {
        savasCiz(e.s); const b = $('#alanb'); if (b) { const h = orta(b); FX.parla(h.x, h.y, SOY[KART[e.id].soy].acik, 1.4, 360); b.classList.remove('nabiz'); void b.offsetWidth; b.classList.add('nabiz'); } await bekle(260);
      } else if (e.t === 'tas') { if (kaynak && kaynak.d) { kaynak.d.remove(); kaynak.d = null; } savasCiz(e.s); await eldivenOynat(e); if (m !== nesil) return;
      } else if (e.t === 'bereket') {
        savasCiz(e.s); const h = orta(yerEl(e.p, e.y)), b = e.p ? { x: h.x, y: -20 } : orta($('#akce')); await Promise.all(Array.from({ length: e.n + 1 }, (_, i) => bekle(i * 90).then(() => FX.mermi(h, b, '#ffc94d', 380, 1.2))));
      } else if (e.t === 'kure') {
        savasCiz(e.s); const h = orta($('#k' + e.p)); FX.parla(h.x, h.y, '#ff8a3c', 1.4, 600); FX.halka(h.x, h.y, '#ffc94d', 1.8, 600); FX.sac(h.x, h.y, 'kalp', 14, 120); FX.sars(5);
        if (e.p === 0) { bilgi = '<span><b>Güç küresi geldi!</b> Bir kartına sürükle, +2 güç ve +2 can kazansın.</span>'; savasCiz(e.s); }
        await FX.oyn($(`#k${e.p} .kure`), [{ transform: 'scale(0)' }, { transform: 'scale(1.9)' }, { transform: 'scale(1)' }], { duration: 620, fill: 'none' });
      } else if (e.t === 'kureVer') {
        const y = yerEl(e.p, e.y), h = orta(y); if (e.p || !kaynak) await FX.mermi(orta($('#k' + e.p)), h, '#ff8a3c', 420, 2.4);
        savasCiz(e.s); FX.sars(10); FX.parla(h.x, h.y, '#ff8a3c', 1.5, 500); FX.isin(h.x, h.y, '#ffc94d'); FX.halka(h.x, h.y, '#ff7a2c', 2, 520); FX.sac(h.x, h.y, 'kalp', 18, 140); FX.sayi(h.x - 26, h.y, e.n, true); setTimeout(() => FX.sayi(h.x + 26, h.y, e.n, true), 160);
        await FX.oyn(y.firstElementChild, [{ transform: 'scale(1)' }, { transform: 'scale(1.3) rotate(5deg)' }, { transform: 'scale(1)' }], { duration: 460, fill: 'none' });
      } else if (e.t === 'savun') {
        const h = orta(on); savasCiz(e.s); FX.parla(h.x, h.y, '#63b7ff', 1.2, 500); FX.halka(h.x, h.y, '#63b7ff', 1.8, 520); FX.halka(h.x, h.y, '#fff', 1.4, 460, 90);
        await FX.oyn(on.querySelector('.klk'), [{ transform: 'translate(-50%,-50%) scale(3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.8)', opacity: 1, offset: .7 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }], { duration: 420, fill: 'none' });
      } else if (e.t === 'hasar') {
        const h = orta(on), el = on.firstElementChild, v = e.s[e.p].saha[0]; SES.cal('vur', .7);
        FX.sars(5 + e.n * 1.5); FX.sayi(h.x, h.y, -e.n); FX.parla(h.x, h.y, '#ffd0a8', .9);
        FX.sac(h.x, h.y, v ? KART[v.id].soy : 'bakir', 6 + e.n * 2, 90);
        const t = k => `translate3d(${k}px,${e.p ? -Math.abs(k) : Math.abs(k)}px,0) rotate(${k}deg)`;
        await FX.oyn(el, [0, 9, -7, 5, -3, 0].map(k => ({ transform: t(k) })), { duration: 340, fill: 'none' });
        savasCiz(e.s);
      } else if (e.t === 'olum' && e.id === 'baykare') { await kareVeda(on, e.p); savasCiz(e.s); // Bay Kare ölünce ajanlarına veda edip gider
      } else if (e.t === 'olum') {
        const h = orta(on), soy = KART[e.id].soy, el = on.firstElementChild; if (uc !== e.p) SES.cal('kir');
        FX.parla(h.x, h.y, '#fff', 1.5, 380); FX.halka(h.x, h.y, soyRenk(e.id), 2.4, 520); FX.sac(h.x, h.y, soy, 20, 150); FX.sars(11);
        await FX.oyn(el, [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.25) rotate(6deg)', opacity: 1, offset: .25 }, { transform: 'translate3d(20px,40px,0) scale(.1) rotate(160deg)', opacity: 0 }], { duration: 460, easing: 'ease-in' });
        savasCiz(e.s);
        if (can) await Promise.all([0, 1, 2].map(i => bekle(i * 60).then(() => FX.mermi(h, orta(can), '#ff6b78', 280, .7))));
      } else if (e.t === 'can') {
        const h = orta(can); savasCiz(e.s); FX.sayi(h.x + 10, h.y - 14, e.n, e.n > 0);
        SES.cal(e.n < 0 ? 'can' : 'sifa'); if (e.n < 0) { FX.sars(8); FX.parla(h.x, h.y, '#ff6b78', .9); FX.sac(h.x, h.y, 'kalp', 9, 80); }
        await FX.oyn(can, [{ transform: 'scale(1)' }, { transform: 'scale(1.5) rotate(-6deg)' }, { transform: 'scale(1)' }], { duration: 360, fill: 'none' });
      } else if (e.t === 'ilerle' || e.t === 'degis') {
        const a = orta(yerEl(e.p, e.y)), b = orta(on); savasCiz(e.s);
        const is = [FX.kay(on.firstElementChild, a, 380)];
        if (e.t === 'degis') is.push(FX.kay(yerEl(e.p, e.y).firstElementChild, b, 380));
        await Promise.all(is); FX.halka(b.x, b.y, '#ffc94d', 1.5); FX.sars(4);
      } else if (e.t === 'gizliel') { // Bay Kare'nin kartından tabancalı bir el uzanır, rakibin destek kartını vurur
        uc = -1; await (e.a < 0 ? gizliBos(yerEl(e.p, e.y)) : gizliEl(yerEl(e.p, e.y), yerEl(1 - e.p, e.a), e)); if (m !== nesil) return;
      } else if (e.t === 'kivilcim') {
        const a = orta(yerEl(e.p, e.y)), hv = yerEl(1 - e.p, 0), h = orta(hv.querySelector('.kart') ? hv : $('#c' + (1 - e.p)));
        await Promise.all([0, 1, 2, 3].map(i => bekle(i * 70).then(() => FX.mermi(a, h, '#ffb13c', 300, 1.2)))); FX.sac(h.x, h.y, 'bakir', 12, 110);
      } else if (e.t === 'sifa') {
        const h = orta(on); await FX.mermi(orta(yerEl(e.p, e.y)), h, '#8fe08a', 260); savasCiz(e.s); FX.sayi(h.x, h.y, e.n, true); FX.halka(h.x, h.y, '#8fe08a', 1.5); await bekle(260);
      } else if (e.t === 'cosku') {
        const a = orta(yerEl(e.p, e.y)); savasCiz(e.s);
        await Promise.all(e.s[e.p].saha.map((v, y) => v && y !== e.y ? FX.mermi(a, orta(yerEl(e.p, y)), '#ffc94d', 280).then(() => { const h = orta(yerEl(e.p, y)); FX.halka(h.x, h.y, '#ffc94d', 1.3); FX.sayi(h.x, h.y, 1, true); }) : 0)); await bekle(200);
      } else if (e.t === 'cek') {
        const a = orta($('#d' + e.p)); savasCiz(e.s);
        if (e.p === 0) { const el = $('#el').lastElementChild, h = orta(el), d = FX.ucan(kart(e.s[0].el.at(-1), { tag: 'div' }), { ...a, s: .25, ry: 180 }); el.style.opacity = 0; await FX.oyn(d, [{ transform: FX.poz({ ...a, s: .25, ry: 180 }) }, { transform: FX.poz({ x: innerWidth * .6, y: innerHeight * .6, s: .8, ry: 60 }), offset: .55 }, { transform: FX.poz({ x: h.x, y: h.y, s: 66 / FX.W }) }], { duration: 480, easing: 'ease-in-out' }); d.remove(); el.style.opacity = ''; }
      } else if (e.t === 'tur') {
        if (e.p === 0) { bilgi = 'Sıra sende. Kart koy, sonra saldır ya da savun.'; } savasCiz(e.s); if (sira || e.p) await FX.alev(e.p === 1, e.p ? 'Sıra rakipte' : 'Sıra sende');
      } else if (e.t === 'son') await bekle(500);
      konusOlay(e);
    }
    if (kaynak && kaynak.d) kaynak.d.remove(); // hamle kabul edilmediyse havadaki kart kalkar
  }
  // ---------- online ----------
  let NET = null, askida = null, takasMi = false;
  const rakip = () => D.mac.ogr ? { ad: 'Öğretici', odul: 0, zeka: 0 } : D.mac.online ? { ad: temiz(D.mac.oad) || 'Arkadaşın', odul: 120 } : D.mac.ser !== undefined ? { ad: BOLUM[D.mac.ser].rakip.ad, zeka: BOLUM[D.mac.ser].rakip.zeka, odul: 0 } : D.mac.tr !== undefined && D.tr ? { ad: D.tr.l[D.mac.tr].ad, zeka: D.tr.l[D.mac.tr].zeka, odul: 0 } : D.mac.ku !== undefined ? { ad: USTA[D.mac.ku].ad, zeka: D.mac.ku > 2 ? 1 : 0, odul: 0 } : D.mac.hf ? { ad: haftalik(D.mac.hf).ad, zeka: 1, odul: 0 } : D.mac.boss ? { ad: D.mac.bad || 'Boss', zeka: 2, odul: 0 } : D.mac.etk ? { ad: D.mac.ead || 'Şenlik rakibi', zeka: 1, odul: 0 } : D.mac.bul !== undefined ? { ad: 'Günlük bulmaca', zeka: 0, odul: 0 } : RAKIP[D.mac.r];
  const misafir = () => !!NET && !NET.evsahibi;
  const netKapat = (ms = 0) => { const n = NET; NET = null; askida = null; if (n) ms ? setTimeout(() => n.kapat(), ms) : n.kapat(); };
  // Hamleyi uygular; gelen hamlelerde yalnızca tam sayı konumlar kabul edilir.
  function uygula(p, h) {
    const t = x => Number.isInteger(x) && x >= 0 && x < 20; if (!h || G.sira !== p || G.biten !== null) return false;
    if (h.t === 'oyna') return t(h.i) && t(h.y) && KURAL.oyna(G, p, h.i, h.y);
    if (h.t === 'kure') return t(h.y) && h.y < 4 && KURAL.kureVer(G, p, h.y);
    if (h.t === 'tasi') return t(h.a) && t(h.b) && h.a < 4 && h.b < 4 && (KURAL.birles(G, p, h.a, h.b) || (h.b === 0 && KURAL.degis(G, p, h.a)));
    if (h.t === 'bitir') { KURAL.bitir(G, h.s === 'savun' ? 'savun' : 'saldir'); return true; }
    return false;
  }
  function yap(h, kaynak) {
    if (!izinli(h)) { if (kaynak && kaynak.d) kaynak.d.remove(); ciz(); return Promise.resolve(false); } // izin yoksa kart eline döner
    if (!misafir()) return adim(() => { if (uygula(0, h) && G.ogr) D.mac.adm++; }, kaynak);
    mesgul = true; askida = kaynak || null; savasCiz(); NET.yolla({ h });
    const bek = askida, n0 = nesil; setTimeout(() => { if (askida === bek && bek && nesil === n0) { askida = null; mesgul = false; if (bek.d) bek.d.remove(); bilgi = 'Bağlantı yavaş, hamle gitmedi. Yeniden dene.'; ciz(); } }, 9000); // cevap gelmezse kart havada kalmaz
    return Promise.resolve(false); // sonucu ev sahibi bildirir
  }
  async function misafirDongu() { // oda kuranın telefonu oyunu yürütür, burası gelen sonucu oynatır
    const m = nesil, net = NET;
    for (;;) {
      const v = await net.al(); if (m !== nesil) return; if (v.cik) { arkadasCikti(); return; }
      let x; try { x = ONLINE.coz(v); } catch (e) { continue; }
      const k = askida; askida = null; mesgul = true; G = x.G; tkEkle(x.ol); gorevSay(x.ol); kaydet(); await oynat(x.ol, k); if (m !== nesil) return;
      mesgul = false; if (G.biten !== null) { sonuc(); return; } if (G.sira) bilgi = 'Arkadaşın oynuyor.'; ciz();
    }
  }
  function arkadasCikti() { if (!G || !NET) return; nesil++; SAHNE.temizle(); $('#fx').innerHTML = ''; G.biten = 0; sonuc('Arkadaşın düellodan ayrıldı.'); }
  function netHaber(t) {
    const mac = G && D.mac && D.mac.online, yazi2 = { agyok: 'İnternet bağlantısı aranıyor.', koptu: 'Arkadaşına ulaşılamıyor, bekleniyor.', dondu: 'Arkadaşın geri döndü.' }[t];
    if (t === 'gitti') { if (T) takasBitti('Arkadaşınla bağlantı koptu.'); else if (mac) arkadasCikti(); return; }
    if (T) { if (yazi2) tost(yazi2); return; }
    if (mac) { if (yazi2) { bilgi = yazi2; yaz('#bilgi', bilgi); } return; }
    const d = $('#odadurum'); if (!d) return;
    if (t === 'geldi') { if (NET && !NET.evsahibi) NET.yolla({ deste: D.deste, ad: benAd() }); d.textContent = 'Arkadaşın bulundu, başlıyor.'; }
    else if (t === 'bagli') d.textContent = misafir() ? 'Oda aranıyor. Arkadaşının oda ekranı açık olmalı.' : 'Arkadaşın bekleniyor.';
    else if (t === 'agyok') d.textContent = yazi2;
    else if (t === 'dolu') { netKapat(); odaHata('Bu odada zaten iki kişi var.'); }
    else if (t === 'surum') { netKapat(); odaHata('Oyun sürümleriniz farklı. İkiniz de son sürümü kurun.'); }
  }
  const odaHata = t => ust.innerHTML = `<h1>Olmadı</h1><p>${t}</p><button class="ana" data-a="online">Geri dön</button>`;
  function online() {
    netKapat(); if (!takasMi && !desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); return; }
    ust.innerHTML = `<h1>${takasMi ? 'Kart takası' : 'Arkadaşınla oyna'}</h1><p>Biriniz oda kursun, diğeri kodu yazıp katılsın. İkinizin de interneti açık olmalı.</p><button class="ana" data-a="odakur">Oda kur</button>
      <form id="katilform" class="katil"><label for="kod">Arkadaşının oda kodu</label><input id="kod" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="7 harf"><button class="ikinci">Odaya katıl</button></form><button class="ikinci" data-a="kapat">Kapat</button>`;
  }
  async function odaKur(cagir) {
    const m = ++nesil; ust.innerHTML = '<h1>Oda kuruluyor</h1><p id="odadurum">Bağlanılıyor.</p><button class="ikinci" data-a="online">Vazgeç</button>';
    let n; try { n = await ONLINE.kur(netHaber); } catch (e) { if (m === nesil) odaHata('Sunucuya ulaşılamadı. İnternetini kontrol edip tekrar dene.'); return; }
    if (m !== nesil || !$('#odadurum')) { n.kapat(); return; } NET = n; n.ontepki = i => tepkiGoster(1, i);
    if (cagir) ONLINE.davetEt(cagir.kod, { oda: n.kod, tip: 'duello', ad: benAd(), z: Date.now() });
    ust.innerHTML = `<h1>${cagir ? 'Çağrı gönderildi' : 'Oda kodun'}</h1><div class="odakod">${n.kod}</div><p id="odadurum">${cagir ? `${temiz(cagir.ad)} çağrıldı. Oyunu açıksa çağrını hemen görür.` : 'Arkadaşın bekleniyor.'}</p>${TEL ? '<button class="ana" data-a="kodgonder">Kodu gönder</button>' : ''}<button class="ikinci" data-a="online">Vazgeç</button>`;
    const tk = takasMi; if (tk) n.yolla({ takas: 1 });
    const v = await n.al(); if (m !== nesil || NET !== n) return; if (tk) { takasBasla(); return; }
    if (!ONLINE.desteMi(v.deste)) { netKapat(); odaHata('Arkadaşının destesi geçerli değil.'); return; }
    kapat(); sahneHazirla(KURAL.yeni(D.deste, v.deste, undefined, true), { r: 0, online: 1, oad: temiz(v.ad) }); n.yolla({ ...ONLINE.paketle(G, []), ad: benAd() });
    bilgi = G.sira ? 'Arkadaşın başlıyor.' : 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira) rakipTuru();
  }
  async function odaKatil(kod) {
    const m = ++nesil; netKapat(); if (!ONLINE.kodMu(kod)) { odaHata('Kod 7 karakter olmalı ve E ya da H ile başlamalı.'); return; }
    ust.innerHTML = '<h1>Odaya katılıyorsun</h1><p id="odadurum">Bağlanılıyor.</p><button class="ikinci" data-a="online">Vazgeç</button>';
    const n = NET = ONLINE.katil(kod, netHaber); n.ontepki = i => tepkiGoster(1, i); const v = await n.al(); if (m !== nesil || NET !== n) return;
    if (v.takas) { takasBasla(); return; }
    let x; try { x = ONLINE.coz(v); } catch (e) { netKapat(); odaHata('Beklenmeyen bir yanıt geldi.'); return; }
    kapat(); sahneHazirla(x.G, { r: 0, online: 1, oad: temiz(v.ad) }); bilgi = G.sira ? 'Arkadaşın başlıyor.' : 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); misafirDongu();
  }
  // ---------- kart takası: teklifi ve onayı iki taraf da görür, değişimi oda kuran kesinleştirir ----------
  let T = null; // { ben, o: önerilen kartlar, onay, oOnay, cift: onayladığım ikililer, not }
  const ciftAd = (a, b) => a + '+' + b;
  const alinir = id => !!KART[id];
  async function takasBasla() {
    const m = nesil, net = NET; T = { ben: null, o: null, onay: 0, oOnay: 0, cift: new Set(), not: '' }; history.pushState({ s: 3 }, ''); takasCiz();
    for (;;) {
      const v = await net.al(); if (m !== nesil || NET !== net) return; if (!v || typeof v !== 'object') continue;
      if (v.cik) { takasBitti('Arkadaşın takastan çıktı.'); return; }
      if ('ver' in v) { T.o = typeof v.ver === 'string' && KART[v.ver] ? v.ver : null; T.onay = T.oOnay = 0; takasCiz(); }
      else if (Array.isArray(v.tamam)) { // arkadaşın [onun verdiği, benim verdiğim] ikilisini onayladı
        if (v.tamam[0] !== T.o || v.tamam[1] !== T.ben) continue; T.oOnay = 1;
        if (net.evsahibi && T.onay) { net.yolla({ bitti: [T.ben, T.o] }); await takasYap(T.ben, T.o); if (m !== nesil) return; } else takasCiz();
      } else if (Array.isArray(v.bitti) && !net.evsahibi && T.cift.has(ciftAd(v.bitti[1], v.bitti[0]))) { await takasYap(v.bitti[1], v.bitti[0]); if (m !== nesil) return; }
    }
  }
  async function takasOnayla() {
    if (!T || T.onay || !takasUygun()) return; T.onay = 1; T.cift.add(ciftAd(T.ben, T.o)); const net = NET;
    if (net.evsahibi && T.oOnay) { net.yolla({ bitti: [T.ben, T.o] }); await takasYap(T.ben, T.o); return; }
    net.yolla({ tamam: [T.ben, T.o] }); takasCiz();
  }
  const takasUygun = () => T.ben && T.o && T.ben !== T.o && D.kol[T.ben] > 0 && alinir(T.o);
  async function takasYap(verilen, gelen) { // önce kayıt, sonra animasyon
    const m = nesil; D.kol[verilen]--; if (!D.kol[verilen]) delete D.kol[verilen]; D.kol[gelen] = (D.kol[gelen] || 0) + 1;
    const a = D.deste.indexOf(verilen); if (a >= 0 && D.deste.filter(c => c === verilen).length > (D.kol[verilen] || 0)) D.deste.splice(a, 1);
    const desteye = D.deste.length < EN_COK; if (desteye) D.deste.push(gelen); kaydet();
    T = { ben: null, o: null, onay: 0, oOnay: 0, cift: new Set(), not: `${KART[gelen].ad} artık senin. ${desteye ? 'Destene eklendi.' : 'Koleksiyonuna eklendi.'}`, mesgul: 1 };
    if (!NET.evsahibi) NET.yolla({ ver: null }); // arada değişen teklif iki tarafta da sıfırlansın
    const y = [0, 1].map(i => $('#t' + i)), o = y.map(e => e && FX.orta(e)); if (!o[0]) { T.mesgul = 0; takasCiz(); return; }
    SES.hazirla(gelen); SES.cal('takas'); $('#fx').classList.add('onde'); y.forEach(e => e.style.opacity = 0);
    const s = o[0].w / FX.W, ky = innerHeight * .42, kart2 = [verilen, gelen].map((id, i) => FX.ucan(kart(id, { tag: 'div' }), { x: o[i].x, y: o[i].y, s }));
    await Promise.all(kart2.map((d, i) => FX.oyn(d, [{ transform: FX.poz({ x: o[i].x, y: o[i].y, s }) }, { transform: FX.poz({ x: innerWidth / 2, y: ky + (i ? -120 : 120), s: s * 1.25, rz: i ? -10 : 10, ry: 180 }), offset: .5 }, { transform: FX.poz({ x: o[1 - i].x, y: o[1 - i].y, s, ry: 360 }) }], { duration: 1100, easing: 'ease-in-out' })));
    const h = o[0], k = KART[gelen]; FX.parla(h.x, h.y, SOY[k.soy].acik, 2, 480); FX.sac(h.x, h.y, k.soy, 18, 150); FX.halka(h.x, h.y, '#ffc94d', 2.2, 560); SES.cal(k.nadir > 2 ? 'ac3' : 'ac2');
    await FX.bekle(700); kart2.forEach(d => d.remove()); $('#fx').classList.remove('onde'); if (m !== nesil) return;
    if (k.nadir > 3) { await HIKAYE.giris(gelen); SES.sahne(); if (m !== nesil) return; }
    T.mesgul = 0; takasCiz(); // bu sırada gelen yeni teklif T.o içinde durur
  }
  function takasBitti(t) { nesil++; T = null; netKapat(6000); $('#fx').innerHTML = ''; $('#fx').classList.remove('onde'); ciz(); ust.innerHTML = `<h1>Takas bitti</h1><p>${t}${desteTamam() ? '' : '<br>Destende 12 karttan az kaldı. Düellodan önce Kartlar sayfasında tamamla.'}</p><button class="ana" data-a="kapat">Tamam</button>`; }
  function takasCik() { if (NET) NET.yolla({ cik: 1 }); takasBitti('Takaslanan kartların kaydedildi.'); }
  function takasCiz() {
    if (!T || T.mesgul) return; const kay = $('.tkay') ? $('.tkay').scrollTop : 0, o = T.o && KART[T.o];
    const yuva = (i, id, bos) => `<div class="tyuva"><small>${i ? 'Arkadaşın veriyor' : 'Sen veriyorsun'}</small><div id="t${i}">${id ? kart(id, { tag: 'div' }) : `<i>${bos}</i>`}</div><small class="${(i ? T.oOnay : T.onay) ? 'onayli' : ''}">${(i ? T.oOnay : T.onay) ? 'Onayladı' : '&nbsp;'}</small></div>`;
    const not = T.ben && T.ben === T.o ? 'İkiniz de aynı kartı seçtiniz.' : o && !alinir(T.o) ? `${o.ad} kartından sende en fazla sayıda var, daha fazla alamazsın.` : T.onay ? 'Arkadaşının onayı bekleniyor.' : T.ben && T.o ? `${KART[T.ben].ad} gider, ${o.ad} gelir. ${D.kol[T.o] ? `Sende ${D.kol[T.o]} tane var.` : 'Bu kart sende yok!'}` : T.ben ? 'Arkadaşının kart seçmesi bekleniyor.' : T.not || 'Aşağıdan vereceğin kartı seç.';
    ust.innerHTML = `<div class="takas"><h1>Kart takası</h1><div class="tmasa">${yuva(0, T.ben, 'Kart seç')}${yuva(1, T.o, 'Seçiyor')}</div><p aria-live="polite">${not}</p>
      <div class="dizi"><button class="ana" data-a="takasOnayla" ${takasUygun() && !T.onay ? '' : 'disabled'}>Takası onayla</button><button class="ikinci" data-a="takasCik">Çık</button></div>
      <div class="tkay"><div class="izgara">${KARTLAR.filter(k => D.kol[k.id]).sort((a, b) => D.kol[b.id] - D.kol[a.id] || b.nadir - a.nadir).map(k => kart(k.id, { cls: k.id === T.ben ? 'secili' : '', at: `data-a="takasSec" data-i="${k.id}"`, ek: `<span class="adet">×${D.kol[k.id]}</span>` })).join('')}</div></div></div>`;
    $('.tkay').scrollTop = kay;
  }

  function sahneHazirla(g2, mac) { nesil++; mesgul = false; $('#fx').innerHTML = ''; app.innerHTML = ''; G = g2; G.olay = []; D.mac = { ...mac, G }; history.pushState({ s: 1 }, ''); }
  document.addEventListener('submit', e => {
    e.preventDefault(); if (e.target.id === 'arkform') arkEkle($('#arkgir').value);
    if (e.target.id === 'lobiform') { const k = $('#lobigir').value.trim().toUpperCase(); if (!ONLINE.kodMu(k)) { tost('Kod 7 karakter olmalı ve E ya da H ile başlamalı.'); return; } lobiKapat(); lobiBaslat(k, e.target.dataset.t, false); }
    if (e.target.id === 'sohform') sohYolla($('#sohgir').value);
    if (e.target.id === 'savform') savAc($('#savgir').value);
    if (e.target.id === 'klankurform') klanKur($('#klanad').value);
    if (e.target.id === 'klankatilform') klanKatil($('#klangir').value);
    if (e.target.id === 'katilform') odaKatil($('#kod').value.trim().toUpperCase());
    if (e.target.id === 'adform') { const v = temiz($('#adgir').value); if (!v) { $('#adgir').focus(); return; } const s = e.target.dataset.s; D.ad = v; kaydet(); kapat(); ciz(); tost(`Merhaba, ${v}!`); if (s === 'ogr') ogrSor(); }
  });

  async function adim(fn, kaynak) {
    const m = nesil; mesgul = true; ogrCiz();
    if (D.mac && D.mac.bul !== undefined) { const r = Math.random; Math.random = () => .999; try { fn(); } finally { Math.random = r; } } else fn(); // bulmacada şans yok
    const ol = G.olay; G.olay = []; D.mac.G = G; tkEkle(ol); gorevSay(ol); if (NET) NET.yolla(ONLINE.paketle(G, ol)); kaydet();
    await oynat(ol, kaynak); if (m !== nesil) return false;
    mesgul = false; if (D.mac && D.mac.boss) bossIzle();
    if (D.mac && D.mac.bul !== undefined && (G.biten !== null || G.sira === 1)) { bulSonuc(); return false; }
    if (G.biten !== null) { sonuc(); return false; }
    ciz(); return true;
  }
  async function rakipTuru() {
    const m = nesil;
    while (NET && G && G.sira === 1 && G.biten === null) { // arkadaşının hamlesini bekle
      bilgi = 'Sıra arkadaşında.'; ciz(); const v = await NET.al(); if (m !== nesil) return; if (v.cik) { arkadasCikti(); return; }
      if (!await adim(() => uygula(1, v.h))) return;
    }
    while (!D.mac.online && G && G.sira === 1 && G.biten === null) {
      mesgul = true; bilgi = 'Rakip oynuyor.'; ciz(); await FX.bekle(420); if (m !== nesil) return;
      const og = G.o[1].el.indexOf('saksi'), h = !G.ogr ? KURAL.hamle(G, rakip().zeka) : og >= 0 && G.o[1].akce ? { i: og, y: 0 } : null; // öğreticide rakip hep aynı oynar
      if (!await adim(() => h ? KURAL.yap(G, h) : KURAL.bitir(G, G.ogr ? 'saldir' : KURAL.karar(G, rakip().zeka)))) return;
    }
  }

  // ---------- basılı tutunca Ultra Mega kartın hikâyesi ----------
  const hikaye = id => { history.pushState({ s: 2 }, ''); HIKAYE.oynat(id, () => { if (history.state && history.state.s === 2) history.back(); }); };
  let tut = null, yut = 0;
  const tutBirak = () => { clearTimeout(tut && tut.z); tut = null; };
  document.addEventListener('pointerdown', e => {
    tutBirak(); const c = !G && !ust.innerHTML && !HIKAYE.acik && e.target.closest && e.target.closest('.izgara .n4, .deste .n4'); if (!c || e.button) return;
    const id = c.dataset.a === 'cikar' ? D.deste[c.dataset.i] : c.dataset.i;
    tut = { x: e.clientX, y: e.clientY, z: setTimeout(() => { tut = null; yut = Date.now(); if (navigator.vibrate) navigator.vibrate(25); hikaye(id); }, 450) };
  });
  document.addEventListener('pointermove', e => { if (tut && Math.hypot(e.clientX - tut.x, e.clientY - tut.y) > 10) tutBirak(); });
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { tutBirak(); if (yut) yut = Date.now(); }));
  document.addEventListener('click', e => { if (yut && Date.now() - yut < 400) { e.stopPropagation(); e.preventDefault(); } yut = 0; }, true); // parmak kalkınca gelen dokunuş sayılmaz
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('dragstart', e => e.preventDefault()); // kart resmi tarayıcının kendi sürüklemesini başlatmasın

  // ---------- öğretici: yönlendirmeli kısa bir düello ----------
  const elde = id => { const i = G.o[0].el.indexOf(id); return i < 0 ? null : document.querySelectorAll('#el .kart')[i]; };
  const koy = (id, y) => h => h.t === 'oyna' && G.o[0].el[h.i] === id && y(h.y), bitis = s => h => h.t === 'bitir' && h.s === s;
  const OGR = [
    { m: 'Önce masaya bir kart koy. <b>Kızıl Yumak</b> kartını tut, <b>Öncü</b> yerine sürükle ve bırak.', k: () => elde('yumak'), h: '#y00', izin: koy('yumak', y => y === 0) },
    { m: 'Kılıç gücü, kalp canı gösterir. Rakibin kartını kırmak için <b>Saldır</b>’a dokun!', h: '.sald', izin: bitis('saldir') },
    { m: 'Kartı kırılan can kaybeder. İkinci <b>Yumak</b>’ı masadakinin <b>üstüne</b> bırak, evrimleşsin!', k: () => elde('yumak'), h: '#y00', izin: koy('yumak', y => y === 0) },
    { m: 'Gücü iki katına çıktı! <b>Kader Makarası</b>’nı <b>Destek</b> yerine koy: aynı renkten destek +1 güç verir.', k: () => elde('makara'), h: '#y02', izin: koy('makara', y => y > 0) },
    { m: 'Rakip de güçleniyor. Bu tur <b>Savun</b>’a dokun: savunan kart yarım hasar alır.', h: '.savn', izin: bitis('savun') },
    { m: '<b>Güç küresi</b> geldi! Tut ve Dev Yumak’ın üstüne bırak: +2 güç, +2 can.', k: () => $('#k0 .kure'), h: '#y00', izin: h => h.t === 'kure' && h.y === 0 },
    { m: 'Artık gücün rakibin canından fazla. <b>Saldır</b> ve ez!', h: '.sald', izin: bitis('saldir') },
    { m: 'Rakibin önü boş, vuruşun doğrudan onun canına gider. <b>Saldır</b> ve kazan!', h: '.sald', izin: bitis('saldir') }
  ];
  const izinli = h => !G || !G.ogr || !!(OGR[D.mac.adm] && OGR[D.mac.adm].izin(h));
  function ogrCiz() { // konuşma balonu ve yol gösteren parmak
    document.querySelectorAll('.ogr,.parmak').forEach(e => e.remove()); const a = G && G.ogr && benim() && OGR[D.mac.adm], s = $('.savas'); if (!a || !s) return;
    const b = document.createElement('div'); b.className = 'ogr'; b.setAttribute('role', 'status'); b.innerHTML = `<small>${D.mac.adm + 1}/${OGR.length}</small><p>${a.m}</p>`; s.append(b);
    const m = $('#meydan').getBoundingClientRect(); b.style.top = m.top + 8 + 'px'; b.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
    const h = $(a.h), k = a.k && a.k(); if (!h) return; const p = document.createElement('span'); p.className = 'parmak'; s.append(p);
    const y = FX.orta(h), x = k ? FX.orta(k) : y, t = (o, c) => `translate(${o.x}px,${o.y}px) scale(${c})`;
    p.animate(k ? [{ transform: t(x, 1.5), opacity: 0 }, { transform: t(x, 1), opacity: 1, offset: .2 }, { transform: t(y, 1), opacity: 1, offset: .75 }, { transform: t(y, 1.6), opacity: 0 }] : [{ transform: t(y, 1.7), opacity: 0 }, { transform: t(y, .9), opacity: 1, offset: .5 }, { transform: t(y, 1.7), opacity: 0 }], { duration: k ? 1900 : 1200, iterations: Infinity, easing: 'ease-in-out' });
  }
  const ogrSor = () => ust.innerHTML = `<h1>Sokemon’a hoş geldin!</h1>${kart('yumak', { tag: 'div', cls: 'buyuk' })}<p>Kısa bir düelloda oynayarak öğren. Sonunda seni bir kart paketi bekliyor.</p><div class="dizi"><button class="ana" data-a="ogren">Öğreticiye başla</button><button class="ikinci" data-a="ogratla">Geç</button></div>`;
  function ogrBasla() {
    kapat(); SAHNE.temizle(); const g = KURAL.yeni(BASLANGIC, BASLANGIC, 0, true), [a, b] = g.o;
    Object.assign(a, { el: ['yumak', 'makara', 'yumak'], deste: ['tepsi', 'havan', 'corap', 'cezve', 'havan', 'tepsi', 'corap', 'cezve'], ust: 2, akce: 2, kure: 0, hediye: 0 });
    Object.assign(b, { el: ['saksi', 'saksi'], deste: ['havan', 'tepsi', 'corap', 'havan', 'tepsi', 'corap'], ust: 0, akce: 0, kure: 0, hediye: 0, can: 6 }); b.saha[0] = { id: 'cezve', sv: 1, guc: 2, can: 1 };
    g.ogr = 4; bilgi = ''; sahneHazirla(g, { r: 0, ogr: 1, adm: 0 }); kaydet(); ciz(); // küre oyuncunun üçüncü turunda (4 akçe) gelir
  }
  function ogrBitti() {
    const ilk = !D.ogrendi; if (ilk) D.odul = (D.odul || 0) + 1; D.ogrendi = 1; D.yeni = 0; D.mac = null; G = null; nesil++; mesgul = false; SES.cal('kazan'); kaydet(); ciz();
    rehber(0, () => ogrOdul(ilk));
  }
  function ogrOdul(ilk) {
    ust.innerHTML = `<h1>Artık hazırsın!</h1>${kart('semaver', { tag: 'div', cls: 'buyuk' })}<p>Kart koymayı, evrimi, savunmayı ve küreyi öğrendin. İlk rakibin Çırak Nuri olsun.</p><div class="dizi">${ilk ? '<button class="ana" data-a="odul">Hediye paketini aç</button>' : '<button class="ana" data-a="kapat">Ana sayfa</button>'}</div>`;
  }
  // ---------- hesap sıfırlama: eski hesap silinmez, yedekte bekler ----------
  function hesapDegis(yeni) { // etkin hesap yedeğe, verilen hesap öne geçer
    const { yedek, ...eski } = D; D = { ...yeni, yedek: eski, ses: D.ses, muz: D.muz, z: D.z, ad: yeni.ad || D.ad }; sayfa = 'duello'; kaydet(); kapat(); ciz(); $('.kay').scrollTop = 0; if (D.yeni) ogrSor();
  }

  // ---------- sürükleme ----------
  let S = null;
  const birlesen = y => S.tur === 'kure' ? false : S.tur === 'el' ? KURAL.evrimlesir(G.o[0].saha[y], { id: S.id }) : KURAL.birlesir(G, 0, S.i, y);
  const uygunlar = () => [0, 1, 2, 3].filter(y => S.tur === 'kure' ? !!G.o[0].saha[y] : S.tur === 'el' ? KURAL.yerUygun(G, 0, y, G.o[0].el[S.i]) : birlesen(y) || (y === 0 && KURAL.degisir(G, 0, S.i))).filter(y => izinli(S.tur === 'kure' ? { t: 'kure', y } : S.tur === 'el' ? { t: 'oyna', i: S.i, y } : { t: 'tasi' }));
  const temizle = () => document.querySelectorAll('.yer.ac,.yer.hedef').forEach(e => e.classList.remove('ac', 'hedef', 'evr'));
  // Parmak elin üstünde gezinirken altındaki kart yükselir; yukarı çekilince elden çıkar.
  const elBul = x => { const l = document.querySelectorAll('#el .kart'), r = $('#el').getBoundingClientRect(), n = l.length, ar = Math.min(60, 270 / Math.max(1, n - 1)); return l[Math.max(0, Math.min(n - 1, Math.round((x - r.left - r.width / 2) / ar + (n - 1) / 2)))]; };
  const indir = () => document.querySelectorAll('#el .kalk,#el .yan').forEach(e => e.classList.remove('kalk', 'yan'));
  function kaldir(c) {
    if (!c || c.classList.contains('kalk')) return; indir(); c.classList.add('kalk'); [c.previousElementSibling, c.nextElementSibling].forEach(y => y && y.classList.add('yan')); SES.cal('cek', .35); if (navigator.vibrate) try { navigator.vibrate(6); } catch (e) { }
    const i = +c.dataset.i, id = G.o[0].el[i], k = KART[id]; S.i = i; S.id = id; S.el = c; if (!benim()) return;
    bilgi = `<span><b>${k.ad}:</b> ${KURAL.oynanir(G, 0, i) ? yazi(k) : k.id === 'sonsuzel' && k.bedel <= G.o[0].akce ? 'Önce Bay Kare masada olmalı. Eldiveni onun üstüne bırak.' : ESYA[k.id] && k.bedel <= G.o[0].akce ? `Önce masada ${ESYA[k.id].map(h => KART[h].ad).join(' ya da ')} olmalı.` : `${k.bedel} akçe gerek, sende ${G.o[0].akce} var.`}</span>`; yaz('#bilgi', bilgi);
  }
  document.addEventListener('pointerdown', e => {
    if (S || !G || G.biten !== null || ust.innerHTML || e.button || (!benim() && !e.target.closest('#el'))) return;
    const c = e.target.closest('#el .kart') && elBul(e.clientX), y = e.target.closest('.arka .yer'), x = { id0: e.pointerId, bx: e.clientX, by: e.clientY, x: e.clientX, y: e.clientY };
    if (e.target.closest('#k1')) { bilgi = G.o[1].kure ? 'Bu küre rakibinin. Seninki kendi canının altına gelir.' : 'Rakibin güç küresi buraya gelir.'; yaz('#bilgi', bilgi); return; }
    const kr = e.target.closest('#k0');
    if (kr) { if (G.o[0].kure) { bilgi = G.o[0].saha.some(v => v) ? '<span><b>Güç küresi:</b> Kartının üzerine sürükleyip bırak, +2 güç ve +2 can kazansın.</span>' : '<span><b>Güç küresi:</b> Önce masaya bir kart koy, sonra küreyi üzerine bırak.</span>'; S = { ...x, tur: 'kure', el: kr.firstElementChild }; } else bilgi = 'Her turunda yüzde 10 ihtimalle buraya güç küresi gelir.'; yaz('#bilgi', bilgi); return; }
    if (c) {
      S = { ...x, tur: 'el', gez: true }; kaldir(c);
    } else if (y && y.dataset.p === '0' && (KURAL.degisir(G, 0, +y.dataset.i) || [0, 1, 2, 3].some(b => KURAL.birlesir(G, 0, +y.dataset.i, b)))) { S = { ...x, tur: 'saha', i: +y.dataset.i, id: G.o[0].saha[y.dataset.i].id, el: y.firstElementChild }; }
  });
  function basla2() {
    const o = FX.orta(S.el); S.p = { x: o.x, y: o.y, s: o.w / FX.W, rx: 0, rz: 0 };
    const v = S.tur === 'saha' && G.o[0].saha[S.i];
    document.querySelectorAll('.parmak').forEach(e => e.remove()); S.d = S.tur === 'kure' ? FX.ucan('<span class="kure iri"></span>', S.p) : FX.ucan(kart(S.id, v ? { tag: 'div', sv: v.sv, guc: v.guc, can: v.can } : { tag: 'div' }), S.p); S.el.style.opacity = 0; S.iz = 0;
    uygunlar().forEach(y => yerEl(0, y).classList.add('ac', ...(birlesen(y) ? ['evr'] : [])));
    const kare = () => {
      if (!S || !S.d) return;
      const p = S.p, hx = S.x, hy = S.y - (S.tur === 'kure' ? 14 : 56), vx = hx - p.x, vy = hy - p.y;
      p.x += vx * .34; p.y += vy * .34; p.s += ((S.tur === 'kure' ? .42 : .62) - p.s) * .22;
      p.rz += (Math.max(-28, Math.min(28, vx * .55)) - p.rz) * .25; p.rx += (Math.max(-35, Math.min(35, -vy * .6)) - p.rx) * .25;
      S.d.style.transform = FX.poz(p);
      if (Math.hypot(vx, vy) > 14 && ++S.iz % 4 === 0) FX.sac(p.x, p.y + (S.tur === 'kure' ? 0 : 40), S.tur === 'kure' ? 'kalp' : KART[S.id].soy, 1, 34);
      S.kare = requestAnimationFrame(kare);
    };
    kare();
  }
  document.addEventListener('pointermove', e => {
    if (!S || e.pointerId !== S.id0) return;
    S.x = e.clientX; S.y = e.clientY;
    if (S.gez) {
      S.by = Math.max(S.by, S.y); const c = elBul(S.x); if (S.by - S.y < 26) { kaldir(c); return; }
      if (!S.el || !S.el.isConnected || !benim() || !KURAL.oynanir(G, 0, S.i)) { if (!S.red && S.el) { S.red = 1; S.el.animate([0, 6, -6, 4, 0].map(a => ({ translate: a + 'px 0' })), { duration: 240 }); } return; }
      S.gez = false; SES.cal('tut', .7);
    }
    if (!S.d) { if (Math.hypot(S.x - S.bx, S.y - S.by) < 8) return; basla2(); }
    let en = null, u = 1e9;
    for (const y of uygunlar()) { const o = FX.orta(yerEl(0, y)), a = Math.max(Math.abs(S.x - o.x) - o.w / 2, 0), b = Math.min(Math.abs(S.y - o.y), S.tur === 'kure' ? 1e9 : Math.abs(S.y - 56 - o.y)) - o.h / 2, m = Math.hypot(a, Math.max(0, b)); if (m < (S.tur === 'kure' ? 60 : 26) && m < u) { u = m; en = y; } }
    if (en !== S.hedef) {
      document.querySelectorAll('.hedef').forEach(x => x.classList.remove('hedef')); S.hedef = en;
      if (S.tur === 'kure') { if (en !== null) { const v = G.o[0].saha[en]; yerEl(0, en).classList.add('hedef'); bilgi = `<span><b>${adi(v.id, v.sv)}:</b> Bırak, gücü ${v.guc + KURAL.KURE_GUC}, canı ${v.can + KURAL.KURE_CAN} olsun!</span>`; yaz('#bilgi', bilgi); } return; }
      const k = KART[S.id]; let t = yazi(k);
      if (en !== null) { yerEl(0, en).classList.add('hedef'); const v = G.o[0].saha[en]; if (ALAN[S.id]) t = `Bırak, ${k.ad} bütün masayı etkilesin! ${ALAN[S.id]}`; else if (ESYA[S.id]) t = `Bırak, ${adi(v.id, v.sv)} ${k.ad} eşyasını taksın: +${k.guc} güç, +${k.can} can!`; else if (S.id === 'sonsuzel') t = en > 0 ? 'Bırak, Bay Kare eldiveni giyip parmak şıklatsın!' : 'Bırak, Bay Kare saldırsın, sonra eldiveni ajanına versin!'; else if (birlesen(en)) t = `Bırak, ${adi(S.id, (v.sv || 1) + (S.tur === 'el' ? 1 : G.o[0].saha[S.i].sv || 1))} olsun!`; else if (S.tur === 'saha') t = 'Öncüyle yer değiştirir.'; else if (v) t = `Bırakırsan ${adi(v.id, v.sv)} masadan kalkar.`; }
      bilgi = `<span><b>${k.ad}:</b> ${t}</span>`; yaz('#bilgi', bilgi);
    }
  });
  async function birakildi(e) {
    if (!S || e.pointerId !== S.id0) return;
    const s = S; S = null; temizle(); indir(); cancelAnimationFrame(s.kare);
    if (!s.d) return;
    const git = e.type === 'pointerup' && s.hedef != null && benim();
    if (git && s.tur === 'el' && (s.id === 'sonsuzel' || ESYA[s.id] || ALAN[s.id])) { s.d.remove(); bilgi = ''; yap({ t: 'oyna', i: s.i, y: s.hedef }, {}); return; } // eldiven masaya konmaz, Bay Kare giyer
    if (git && s.tur === 'el') { bilgi = ''; yap({ t: 'oyna', i: s.i, y: s.hedef }, { d: s.d, bas: s.p }); return; }
    if (git && s.tur === 'kure') { s.d.remove(); bilgi = ''; yap({ t: 'kure', y: s.hedef }, {}); return; }
    if (git) { s.d.remove(); s.el.style.opacity = ''; yap({ t: 'tasi', a: s.i, b: s.hedef }); return; }
    const o = FX.orta(s.el); // boşa bırakıldı: kart yerine döner
    await FX.oyn(s.d, [{ transform: FX.poz(s.p) }, { transform: FX.poz({ x: o.x, y: o.y, s: o.w / FX.W }) }], { duration: 220, easing: 'ease-out' });
    s.d.remove(); s.el.style.opacity = ''; if (G && G.ogr) ogrCiz();
  }
  addEventListener('pointerup', birakildi); addEventListener('pointercancel', birakildi);
  function sonuc(not = '') {
    if (G.ogr) { ogrBitti(); return; }
    if (D.mac.ser !== undefined) { serSonuc(); return; }
    if (D.mac.tr !== undefined) { trSonuc(); return; }
    if (D.mac.ku !== undefined) { kuleSonuc(); return; }
    if (D.mac.hf) { hfSonuc(); return; }
    if (D.mac.arena) { arenaSonuc(); return; }
    if (D.mac.boss) { bossSonuc(); return; }
    if (D.mac.etk) { etkSonuc(); return; }
    const k = G.biten === 0, on = D.mac.online, o = k ? rakip().odul : 30, i = D.mac.r; if (on) { izleYay(true); netKapat(20000); } const lp = ligEkle(on ? (k ? 30 : -10) : (k ? 10 + 5 * (i || 0) : -5));
    SES.cal(k ? 'kazan' : 'kaybet'); if (k) say('kazan'); sezonXp(k ? 40 : 15); D.para += o; if (k) { D.galip++; D.odul = (D.odul || 0) + 1; if (on) art('online'); } D.mac = null; G = null; nesil++; mesgul = false; kaydet(); ciz();
    ust.innerHTML = `<h1>${k ? 'Kazandın!' : 'Bu sefer olmadı'}</h1>${kart(k ? 'semaver' : 'corap', { tag: 'div', cls: 'buyuk' })}<p>${not ? not + '<br>' : ''}${o} akçe kazandın. Toplam ${D.para} akçen var.<br>${ligYazi(lp)}</p>${tkVar() ? '<button class="ikinci izlebtn" data-a="tekrar">▶ Son hamleleri izle</button>' : ''}<div class="dizi">${k ? `<button class="ana" data-a="odul" ${on ? '' : `data-i="${i}"`}>Ödül paketini aç</button>` : `<button class="ana" data-a="${on ? 'online' : 'mac'}" data-i="${i}">Tekrar oyna</button><button class="ikinci" data-a="kapat">Ana sayfa</button>`}</div>`;
  }
  // ---------- Ustalar Kulesi: 20 kat, her katta bir usta kendi destesiyle bekler ----------
  const kuKat = () => Math.min(D.kule || 0, USTA.length), kuOdul = i => 100 + i * 10;
  function kuleKapi() {
    const n = kuKat(), u = USTA[Math.min(n, USTA.length - 1)], bit = n >= USTA.length;
    return `<button class="kulekapi" data-a="git" data-i="kule" style="--z:url(r-z-${u.soy}.webp)"><span class="ustaresim">${svg(u.on)}</span><span><b>${bit ? 'Kulenin efendisi sensin' : `${n + 1}. kat: ${u.ad}`}</b><small>${bit ? 'Yirmi ustayı da yendin. İstediğin katı yeniden oyna.' : u.not}</small><i class="kulecubuk"><i style="width:${n / USTA.length * 100}%"></i></i></span></button>`;
  }
  function kuleHtml() {
    const n = kuKat();
    return `<p class="ipucu">Yirmi kat, yirmi usta, yirmi ayrı deste. Bir ustayı ilk yenişinde destesinin iki nadide kartını, altın bir kartını ve akçe kazanırsın. En tepede Büyükusta Rok bekliyor.</p><div class="kule"><div class="kulecati" aria-hidden="true"></div>${USTA.map((u, i) => ({ u, i })).reverse().map(({ u, i }) => {
      const bit = i < n, simdi = i === n, k = i > n;
      return `<button class="kat${simdi ? ' simdi' : ''}${bit ? ' bit' : ''}" data-a="kulebas" data-i="${i}" ${k ? 'disabled' : ''} style="--z:url(r-z-${u.soy}.webp);--a:${SOY[u.soy].acik}"><i class="katno">${i + 1}</i><span class="ustaresim${k ? ' gizli' : ''}">${k ? `<img src="r-s-${u.on}.webp" alt="">` : svg(u.on)}</span><span class="katyaz"><b>${k ? '???' : u.ad}</b><small>${k ? SOY[u.soy].ad + ' ustası' : u.not}</small></span><span class="katdur">${bit ? '✓' : simdi ? 'Dövüş' : '🔒'}</span></button>`; }).join('')}<div class="kuletaban" aria-hidden="true"></div></div>`;
  }
  function destelerHtml() {
    const ay = x => D.deste.slice().sort().join() === x.slice().sort().join();
    return `<p class="ipucu">Birini seç, eksik kartların hediye gelsin. Kendi desten kaybolmaz, Kartlar sayfasında seni bekler. Her soyun paketini Paketler sayfasında bulabilirsin.</p><div class="desteler">${USTA.map(u => { const h = HAZIR[u.soy], s = ay(h.deste), b = h.deste; return `<button class="destekart${s ? ' secili' : ''}" data-a="hazir" data-i="${u.soy}" ${s ? 'disabled' : ''} style="--z:url(r-z-${u.soy}.webp);--a:${SOY[u.soy].acik}"><span class="yelpaze">${[b[2], h.on, b[8]].map(x => kart(x, { tag: 'span' })).join('')}</span><b>${h.ad}</b><small>${h.not}</small><em>${s ? 'Seçili ✓' : 'Seç'}</em></button>`; }).join('')}</div>`;
  }
  function kuleSor(i) {
    if (i > kuKat()) return; if (!desteTamam()) { sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; }
    const u = USTA[i], ilk = i === kuKat();
    ust.innerHTML = `<div class="ustasahne" style="--z:url(r-y-${u.soy}.webp);--a:${SOY[u.soy].acik}"><small>${i + 1}. kat · ${SOY[u.soy].ad}</small><h1>${u.ad}</h1><span class="ustadev">${resim(u.on)}</span><p class="ustasoz">“${u.not}”</p></div>${ilk ? `<p>Kazanırsan: <b>${KART[u.uc[1]].ad}</b>, <b>${KART[u.uc[2]].ad}</b>, altın <b>${KART[u.uc[0]].ad}</b> ve ${kuOdul(i)} akçe.</p>` : '<p>Bu katı geçmiştin. Yeniden kazanırsan 30 akçe.</p>'}<div class="dizi"><button class="ana" data-a="kulebasla" data-i="${i}">Dövüş</button><button class="ikinci" data-a="kapat">Vazgeç</button></div>`; SES.cal('holo');
  }
  function kuleBasla(i) {
    if (i > kuKat() || !desteTamam()) return; kapat(); SAHNE.temizle();
    const g2 = KURAL.yeni(D.deste, USTA[i].deste, undefined, true); if (i % 5 === 4) g2.o[1].kure = 1; // her beşinci katın ustası ateş küresiyle başlar
    sahneHazirla(g2, { r: 0, ku: i }); kaydet(); bilgi = 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira === 1) rakipTuru();
  }
  function kuleSonuc() {
    const i = D.mac.ku, u = USTA[i], k = G.biten === 0, ilk = i === kuKat(), son = i === USTA.length - 1, al = u.uc[0]; let not = '';
    sezonXp(k ? 40 : 15);
    if (k && ilk) { D.kule = i + 1; D.galip++; D.para += kuOdul(i); u.uc.slice(1).forEach(c => D.kol[c] = (D.kol[c] || 0) + 1); D.altin[al] = (D.altin[al] || 0) + 1; if (son) D.efsane = (D.efsane || 0) + 3; not = `${KART[u.uc[1]].ad}, ${KART[u.uc[2]].ad}, altın ${KART[al].ad} ve ${kuOdul(i)} akçe senin!${son ? '<br><b>Kulenin efendisi oldun! Üç Efsane Paketi de hediye.</b>' : ''}`; }
    else { const o = k ? 30 : 10; D.para += o; if (k) D.galip++; not = `${o} akçe kazandın.`; }
    SES.cal(k ? 'kazan' : 'kaybet'); if (k) say('kazan'); D.mac = null; G = null; nesil++; mesgul = false; kaydet(); sayfa = 'kule'; ciz();
    ust.innerHTML = k ? `<h1>${ilk ? `${i + 1}. kat senin!` : 'Kazandın!'}</h1>${ilk ? `<div class="yelpaze buyukyel">${[u.uc[1], al, u.uc[2]].map((x, j) => kart(x, { tag: 'div', altin: j === 1 })).join('')}</div>` : kart(u.on, { tag: 'div', cls: 'buyuk' })}<p>${not}</p>${tkVar() ? '<button class="ikinci izlebtn" data-a="tekrar">▶ Son hamleleri izle</button>' : ''}<div class="dizi">${USTA[i + 1] ? `<button class="ana" data-a="kulebas" data-i="${i + 1}">Üst kata çık</button>` : ''}<button class="ikinci" data-a="kapat">Kule</button></div>`
      : `<h1>${u.ad} seni durdurdu</h1>${kart(u.on, { tag: 'div', cls: 'buyuk' })}<p class="ustasoz">“${u.not}”</p><p>${not} Destende evrimleşebilecek kartları çoğaltmayı dene.</p><div class="dizi"><button class="ana" data-a="kulebasla" data-i="${i}">Tekrar dene</button><button class="ikinci" data-a="kapat">Kule</button></div>`;
  }
  // ---------- davetler: uygulama açıkken arkadaşların çağrısı dinlenir ----------
  let DAVET = null, DV = null; const gorulen = new Set();
  const davetAc = () => { if (DAVET || document.hidden) return; try { DAVET = ONLINE.davetDinle(benimKod(), davetGeldi); } catch (e) { } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (DAVET) { DAVET.kapat(); DAVET = null; } } else davetAc(); });
  setTimeout(davetAc, 2500);
  const davetGizle = () => { DV = null; const k = $('#davet'); if (k) k.remove(); };
  function davetGeldi(v) {
    if (gorulen.has(v.oda) || Math.abs(Date.now() - v.z) > 180000) return; gorulen.add(v.oda);
    if (G || NET || (L && L.kod === v.oda)) return; // düellodayken gelen çağrı sessizce geçer
    DV = v; let k = $('#davet'); if (!k) { k = document.createElement('div'); k.id = 'davet'; document.body.append(k); }
    k.innerHTML = `<b>${v.ad}</b> seni ${{ duello: 'düelloya', arena: 'arenaya', boss: 'ortak boss savaşına' }[v.tip]} çağırıyor!<div class="dizi"><button class="ana" data-a="davetkabul">Katıl</button><button class="ikinci" data-a="davetred">Şimdi değil</button></div>`;
    SES.cal('kazan', .5); if (navigator.vibrate) try { navigator.vibrate([60, 60, 60]); } catch (x) { }
    setTimeout(() => { if (DV === v) davetGizle(); }, 60000);
  }
  // ---------- lobi: arena (3-4 kişi, eleme usulü) ve ortak boss ----------
  let L = null; const LOBI_AD = { arena: 'Arena', boss: 'Ortak Boss' };
  const lobiAd = id => id === (L && L.ben) ? benAd() : temiz((L && L.o[id] && L.o[id].ad) || (L && L.d && L.d.ad && L.d.ad[id])) || 'Yolcu';
  function lobiSec(tip) {
    if (!desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; }
    if (L) { lobiCiz(); return; }
    ust.innerHTML = `<h1>${LOBI_AD[tip]}</h1>${kart(tip === 'boss' ? 'tepegoz' : 'sancak', { tag: 'div', cls: 'buyuk' })}<p>${tip === 'boss' ? 'Arkadaşlarınla birlikte aynı dev düşmana saldırın. Herkes kendi masasında döğüşür, verdiğiniz hasar toplanır. Bossun canı biterse hepiniz kazanırsınız.' : '3 ya da 4 arkadaş bir lobide toplanır. Her tur eşleşip birbirinizle düello yaparsınız, kaybeden elenir. Son kalan şampiyon olur.'}</p>
      <button class="ana" data-a="lobikur" data-i="${tip}">Lobi kur</button><form id="lobiform" class="katil" data-t="${tip}"><label for="lobigir">Arkadaşının lobi kodu</label><input id="lobigir" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="7 harf"><button class="ikinci">Lobiye katıl</button></form><button class="ikinci" data-a="kapat">Kapat</button>`;
  }
  async function lobiKur(tip) {
    lobiKapat(); ust.innerHTML = '<h1>Lobi kuruluyor</h1><p id="odadurum">Bağlanılıyor.</p><button class="ikinci" data-a="kapat">Vazgeç</button>';
    let kod; try { kod = await ONLINE.lobiKod(); } catch (e) { ust.innerHTML = '<h1>Olmadı</h1><p>Sunucuya ulaşılamadı. İnternetini kontrol edip tekrar dene.</p><button class="ana" data-a="kapat">Tamam</button>'; return; }
    if (!$('#odadurum')) return; lobiBaslat(kod, tip, true);
  }
  function lobiBaslat(kod, tip, kurucu) {
    L = { kod, tip: tip === 'boss' ? 'boss' : 'arena', kurucu, ben: Math.random().toString(36).slice(2, 12), o: {}, d: null, r: {}, h: 0, y: 0, oda: null, odul: 0, katil: Date.now() };
    if (kurucu) L.d = { tip: L.tip, bas: 0, oy: [L.ben], ad: {} };
    L.net = ONLINE.lobi(kod, lobiGelen); L.saat = setInterval(lobiTik, 1500); lobiTik(); lobiCiz();
  }
  function lobiKapat() { if (!L) return; clearInterval(L.saat); L.net.kapat(); L = null; const b = $('#bossbar'); if (b) b.remove(); }
  const kimlik = x => typeof x === 'string' && x.length <= 20 ? x : '';
  function lobiGelen(v) {
    if (!L || v.f === L.ben) return;
    if (v.t === 'o') {
      const o = L.o[v.f] || (L.o[v.f] = {}); o.ad = temiz(v.ad) || 'Yolcu'; o.son = Date.now(); o.h = Math.max(0, Math.min(15, Math.round(+v.h) || 0)); o.y = v.y ? 1 : 0;
      if (v.r && typeof v.r === 'object') for (const k in v.r) if (ONLINE.kodMu(k) && kimlik(v.r[k]) && !L.r[k]) L.r[k] = v.r[k];
    } else if (v.t === 'd' && !L.kurucu && Array.isArray(v.oy)) {
      L.d = { tip: v.tip === 'boss' ? 'boss' : 'arena', bas: !!v.bas, oy: v.oy.map(kimlik).filter(Boolean).slice(0, 4), ad: v.ad && typeof v.ad === 'object' ? v.ad : {}, tur: +v.tur || 0, kalan: Array.isArray(v.kalan) ? v.kalan.map(kimlik) : [], es: Array.isArray(v.es) ? v.es.filter(e => Array.isArray(e) && ONLINE.kodMu(e[2])).map(e => [kimlik(e[0]), kimlik(e[1]), e[2]]) : [], bay: kimlik(v.bay), sampiyon: kimlik(v.sampiyon), b: Math.abs(+v.b || 0) % BOSSLAR.length, can: Math.max(1, Math.min(99, +v.can || 30)), top: Math.max(0, +v.top || 0), oldu: !!v.oldu, kazandi: !!v.kazandi };
      if (v.r && typeof v.r === 'object') for (const k in v.r) if (ONLINE.kodMu(k) && kimlik(v.r[k])) L.r[k] = v.r[k];
      lobiDurum();
    }
  }
  function lobiTik() {
    if (!L) return;
    L.net.yolla({ t: 'o', f: L.ben, ad: benAd(), h: L.h, y: L.y, r: L.r });
    if (L.kurucu) { kurucuIlerlet(); L.net.yolla({ t: 'd', f: L.ben, ...L.d, r: L.r }); lobiDurum(); }
    else if (!L.d && Date.now() - L.katil > 20000) { lobiKapat(); ust.innerHTML = '<h1>Lobi bulunamadı</h1><p>Kodu kontrol et. Lobiyi kuran arkadaşının oyunu açık olmalı.</p><button class="ana" data-a="kapat">Tamam</button>'; }
  }
  const varMi = id => id === L.ben || (L.o[id] && Date.now() - L.o[id].son < 60000);
  function kurucuIlerlet() {
    const d = L.d, s = Date.now();
    if (!d.bas) d.oy = [L.ben, ...Object.keys(L.o).filter(id => s - L.o[id].son < 12000)].slice(0, 4);
    d.oy.forEach(id => d.ad[id] = lobiAd(id));
    if (!d.bas) return;
    if (d.tip === 'arena' && !d.sampiyon) {
      d.es.forEach(e => { if (!L.r[e[2]]) { if (!varMi(e[0])) L.r[e[2]] = e[1]; else if (!varMi(e[1])) L.r[e[2]] = e[0]; } });
      if (d.es.every(e => L.r[e[2]])) { d.kalan = [...d.es.map(e => L.r[e[2]]), ...(d.bay ? [d.bay] : [])]; if (d.kalan.length <= 1) d.sampiyon = d.kalan[0] || L.ben; else { d.tur++; eslestir(); } }
    }
    if (d.tip === 'boss' && !d.oldu && !d.kazandi) {
      d.top = d.oy.reduce((t, id) => t + (id === L.ben ? L.h : (L.o[id] || {}).h || 0), 0);
      if (d.top >= d.can) d.oldu = true; else if (d.oy.every(id => id === L.ben ? L.y : !varMi(id) || (L.o[id] || {}).y)) d.kazandi = true;
    }
  }
  function eslestir() {
    const d = L.d, k = karistir(d.kalan, Math.random); d.es = []; d.bay = k.length % 2 ? k.pop() : '';
    for (let i = 0; i < k.length; i += 2) d.es.push([k[i], k[i + 1], ONLINE.odaKodu(L.kod)]);
  }
  function lobiBaslatOyun() {
    if (!L || !L.kurucu || L.d.bas) return; const d = L.d;
    if (d.oy.length < 2) { tost('En az iki kişi gerekli.'); return; }
    d.bas = 1;
    if (d.tip === 'arena') { d.tur = 1; d.kalan = d.oy.slice(); eslestir(); }
    else { d.b = Math.floor(Math.random() * BOSSLAR.length); d.can = 12 * d.oy.length + 6; d.top = 0; }
    lobiTik();
  }
  function lobiDurum() { // gelen duruma göre düello başlatır, bitirir ya da lobiyi günceller
    if (!L || !L.d) return; const d = L.d;
    if (d.bas && !d.oy.includes(L.ben)) { lobiKapat(); if (!G) ust.innerHTML = '<h1>Lobi dolu</h1><p>Oyun sensiz başladı. Bir dahaki sefere!</p><button class="ana" data-a="kapat">Tamam</button>'; return; }
    if (d.tip === 'arena' && d.bas && !d.sampiyon && !G) { const e = d.es.find(x => (x[0] === L.ben || x[1] === L.ben) && !L.r[x[2]]); if (e && L.oda !== e[2]) { eslesmeBasla(e); return; } }
    if (d.tip === 'boss' && d.bas) {
      if (!L.bb && !G && !d.oldu && !d.kazandi) { bossBasla(); return; }
      if (G && D.mac && D.mac.boss) { bossCubuk(); if (d.oldu && !mesgul && G.biten === null) { nesil++; SAHNE.temizle(); $('#fx').innerHTML = ''; G.biten = 0; sonuc(); return; } }
    }
    if (!G) lobiCiz(true);
  }
  function lobiCiz(sessiz) {
    if (!L) return; if (G) return; const d = L.d;
    if (sessiz && ust.innerHTML && !$('#lobiekran')) return; // başka bir pencere açıkken araya girme
    const kim = id => `<span class="lobikisi${id === L.ben ? ' ben' : ''}">${lobiAd(id)}</span>`;
    let govde = '';
    if (!d) govde = '<p>Lobiye bağlanılıyor. Lobiyi kuran arkadaşının oyunu açık olmalı.</p>';
    else if (!d.bas) govde = `<div class="lobiliste">${d.oy.map(id => `<div>${kim(id)}<small>${id === d.oy[0] ? 'kurucu' : 'hazır'}</small></div>`).join('')}</div><p>${d.oy.length}/4 kişi. ${L.kurucu ? (d.oy.length < 2 ? 'Arkadaşlarını çağır ya da lobi kodunu gönder.' : 'Herkes geldiyse başlat.') : 'Kurucunun başlatması bekleniyor.'}</p>
      ${L.kurucu ? `<button class="ana" data-a="lobibasla" ${d.oy.length < 2 ? 'disabled' : ''}>Başlat (${d.oy.length} kişi)</button>${D.ark.length ? `<div class="lobicagir">${D.ark.map((f, i) => `<button class="ikinci kucuk" data-a="lobicagir" data-i="${i}">${temiz(f.ad)} çağır</button>`).join('')}</div>` : ''}` : ''}`;
    else if (d.tip === 'arena') {
      const elendi = !d.kalan.includes(L.ben) && !d.sampiyon, sen = d.sampiyon === L.ben;
      if (d.sampiyon && !L.odul) { L.odul = 1; if (sen) { D.para += 150; D.efsane++; ligEkle(50); art('sampiyon'); } else D.para += 20; kaydet(); }
      govde = d.sampiyon ? `${kart('sancak', { tag: 'div', cls: 'buyuk', altin: sen })}<p>${sen ? '<b>Arenanın şampiyonu sensin!</b><br>150 akçe, bir Efsane Paketi ve 50 lig puanı kazandın.' : `<b>${lobiAd(d.sampiyon)}</b> arenanın şampiyonu oldu. Katıldığın için 20 akçe.`}</p>`
        : `<p><b>${d.tur}. tur</b>${elendi ? ' · Elendin, kalanları izliyorsun.' : d.bay === L.ben ? ' · Bu turu bay geçtin, sıradaki turu bekle.' : ''}</p><div class="lobiliste">${d.es.map(e => `<div>${kim(e[0])}<small>${L.r[e[2]] ? (L.r[e[2]] === e[0] ? '◀ kazandı' : 'kazandı ▶') : 'düelloda'}</small>${kim(e[1])}</div>`).join('')}${d.bay ? `<div>${kim(d.bay)}<small>bay geçti</small></div>` : ''}</div>`;
    } else {
      const b = BOSSLAR[d.b], yuz = Math.min(100, Math.round(d.top / d.can * 100));
      if ((d.oldu || d.kazandi) && !L.odul) { L.odul = 1; if (d.oldu) { D.para += 150; D.efsane++; ligEkle(40); } else D.para += 30; kaydet(); }
      govde = `${kart(b.u, { tag: 'div', cls: 'buyuk' })}<p><b>${b.ad}</b><br>${b.not}</p><div class="bosscan"><i style="width:${100 - yuz}%"></i><span>${Math.max(0, d.can - d.top)} / ${d.can}</span></div>
        <p>${d.oldu ? '<b>Boss yenildi!</b> Hepiniz 150 akçe, bir Efsane Paketi ve 40 lig puanı kazandınız.' : d.kazandi ? 'Boss hepinizi yendi. Katıldığın için 30 akçe. Desteni güçlendirip yeniden deneyin.' : 'Arkadaşların hâlâ döğüşüyor. Bossun canı bitince hepiniz kazanırsınız.'}</p><div class="lobiliste">${d.oy.map(id => `<div>${kim(id)}<small>${(id === L.ben ? L.h : (L.o[id] || {}).h || 0)} hasar${(id === L.ben ? L.y : (L.o[id] || {}).y) ? ' · yenildi' : ''}</small></div>`).join('')}</div>`;
    }
    const bitti = d && (d.sampiyon || d.oldu || d.kazandi);
    ust.innerHTML = `<div id="lobiekran"><h1>${LOBI_AD[L.tip]}${d && d.tip === 'boss' && d.bas ? '' : ' lobisi'}</h1>${!d || !d.bas ? `<div class="odakod">${L.kod}</div><button class="ikinci kucuk" data-a="lobikodpaylas">Lobi kodunu gönder</button>` : ''}${govde}<div class="dizi">${bitti ? '<button class="ana" data-a="lobicik">Tamam</button>' : '<button class="ikinci" data-a="lobicik">Lobiden çık</button><button class="ikinci" data-a="kapat">Gizle</button>'}</div></div>`;
  }
  async function eslesmeBasla(e) {
    L.oda = e[2]; const ev = e[0] === L.ben, rid = ev ? e[1] : e[0], oad = lobiAd(rid), m = ++nesil; netKapat(); takasMi = false;
    ust.innerHTML = `<h1>Arena: ${L.d.tur}. tur</h1><p id="odadurum"><b>${oad}</b> ile eşleştin. Bağlanılıyor.</p>`;
    const n = NET = ev ? ONLINE.kurKod(e[2], netHaber) : ONLINE.katil(e[2], netHaber); n.ontepki = i => tepkiGoster(1, i); const v = await n.al(); if (m !== nesil || NET !== n || !L) return;
    const mac = { r: 0, online: 1, arena: 1, rid, oad };
    if (ev) {
      if (!ONLINE.desteMi(v.deste)) { netKapat(); L.r[e[2]] = L.ben; lobiCiz(); return; }
      kapat(); sahneHazirla(KURAL.yeni(D.deste, v.deste, undefined, true), mac); n.yolla({ ...ONLINE.paketle(G, []), ad: benAd() });
      bilgi = G.sira ? `${oad} başlıyor.` : 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira) rakipTuru();
    } else {
      let x; try { x = ONLINE.coz(v); } catch (er) { netKapat(); return; }
      kapat(); sahneHazirla(x.G, mac); bilgi = G.sira ? `${oad} başlıyor.` : 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); misafirDongu();
    }
  }
  function arenaSonuc() {
    const k = G.biten === 0, rid = D.mac.rid; if (L && L.oda) L.r[L.oda] = k ? L.ben : rid; netKapat(20000); ligEkle(k ? 20 : -8); bitirMac(k); kaydet(); ciz();
    if (L) lobiCiz(); else ust.innerHTML = `<h1>${k ? 'Kazandın!' : 'Elendin'}</h1><button class="ana" data-a="kapat">Tamam</button>`;
  }
  function bossBasla() {
    L.bb = 1; const b = BOSSLAR[L.d.b]; kapat(); SAHNE.temizle();
    const g2 = KURAL.yeni(D.deste, bossDeste(b), undefined, true); g2.o[1].akce += 3; sahneHazirla(g2, { r: 0, boss: 1, bad: b.ad }); kaydet();
    bilgi = `${b.ad} geldi! Ona vurduğun her hasar ortak cana sayılır.`; ciz(); bossCubuk(); if (G.sira === 1) rakipTuru();
  }
  function bossIzle() { if (!L || !G) return; L.h = Math.max(L.h, Math.min(15, 15 - G.o[1].can)); if (L.d && L.d.oldu && G.biten === null) G.biten = 0; bossCubuk(); }
  function bossCubuk() {
    if (!L || !L.d || !G) return; let b = $('#bossbar'); if (!b) { b = document.createElement('div'); b.id = 'bossbar'; document.body.append(b); }
    const d = L.d, top = Math.max(d.top, L.h), kal = Math.max(0, d.can - top);
    b.innerHTML = `<b>${BOSSLAR[d.b].ad}</b><i><i style="width:${kal / d.can * 100}%"></i></i><span>${kal}/${d.can}</span>`;
  }
  function bossSonuc() {
    const k = G.biten === 0; if (L) { if (k) L.h = 15; else L.y = 1; } bitirMac(k); kaydet(); ciz(); const b = $('#bossbar'); if (b) b.remove();
    if (L) lobiCiz(); else ust.innerHTML = `<h1>${k ? 'Bossu yendin!' : 'Boss kazandı'}</h1><button class="ana" data-a="kapat">Tamam</button>`;
  }
  // ---------- lig ----------
  function ligSezon() {
    const s = sezon(); if (!D.lig) D.lig = { p: 0, s, en: 0 }; if (D.lig.s === s) return;
    if (!D.lig.s) { D.lig.p *= 2; D.lig.s = s; D.lig.en = Math.max(D.lig.en || 0, ligKat(D.lig.p)); return; } // 1.38 hatası puanı yarıya indirip ayı silmişti: geri ver
    const en = D.lig.en || 0, od = LIG_ODUL[en]; D.para += od; if (en >= 2) D.efsane++;
    const p = Math.floor(D.lig.p / 2); D.lig = { p, s, en: ligKat(p) };
    setTimeout(() => tost(`Lig sezonu bitti! ${LIG[en].ad} ödülü: ${od} akçe${en >= 2 ? ' ve bir Efsane Paketi' : ''}.`), 2200);
  }
  function ligEkle(n) {
    ligSezon(); const l = D.lig, k = ligKat(l.p), once = l.p; l.p = Math.max(LIG[k].en, l.p + n); const y = ligKat(l.p);
    if (y > (l.en || 0)) l.en = y; if (y > k) setTimeout(() => tost(`Tebrikler! ${LIG[y].ad} ligine yükseldin.`), 1200);
    profilYay(); if (n > 0) klanPuan(n); return l.p - once;
  }
  const ligYazi = lp => lp > 0 ? `Lig: +${lp} puan` : lp < 0 ? `Lig: ${lp} puan` : '';
  const ligTas = k => `<span class="ligtas" style="--l:${LIG[k].renk}">${['B', 'G', 'A', 'E', '★'][k]}</span>`;
  function ligHtml() {
    ligSezon(); const p = D.lig.p, k = ligKat(p), s = LIG[k + 1], yuz = s ? Math.round((p - LIG[k].en) / (s.en - LIG[k].en) * 100) : 100;
    return `<button class="rakip" data-a="lig">${ligTas(k)}<span><b>${LIG[k].ad} ligi · ${p} puan</b><small>${s ? `${s.ad} için ${s.en - p} puan daha` : 'En üst lig!'} · Sezonun bitmesine ${sezonKalan()} gün</small><i class="ligbar"><i style="width:${yuz}%"></i></i></span><span>Ödüller</span></button>`;
  }
  function ligAc() {
    ligSezon(); const k = ligKat(D.lig.p);
    ust.innerHTML = `<h1>Lig</h1><p>Düello kazandıkça puan toplar, liglerde yükselirsin. Kaybedince biraz puan gider ama bulunduğun ligden düşmezsin.</p>
      <div class="liglist">${LIG.map((l, i) => `<div class="${i === k ? 'sec' : ''}">${ligTas(i)}<b>${l.ad}</b><small>${l.en} puan</small><span>${LIG_ODUL[i]} akçe${i >= 2 ? ' + Efsane' : ''}</span></div>`).join('')}</div>
      <p class="ipucu">Rakip düellosu: +10 ile +25 · Online düello: +30 · Arena galibiyeti: +20, şampiyonluk: +50 · Boss: +40 · Haftanın rakibi: +25<br>Her ayın başında sezon biter: o sezon ulaştığın en yüksek ligin ödülünü alırsın, puanın yarıya iner.</p><button class="ana" data-a="kapat">Tamam</button>`;
  }
  ligSezon();
  // ---------- bayram şenlikleri ----------
  function susleHtml() {
    const x = etkinlikler()[0]; if (!x) return '';
    const R = ['#ff5a6a', '#ffd84a', '#5fe6dc', '#e07cff', '#7ad84a', '#fff'];
    return `<div class="susle ${x.susle}" aria-hidden="true">${Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 61) % 100}%;animation-duration:${7 + (i * 37) % 7}s;animation-delay:-${(i * 53) % 9}s;--x:${(i % 2 ? 1 : -1) * (10 + (i * 13) % 30)}px;${x.susle === 'kar' ? '' : `background:${R[i % R.length]};`}"></i>`).join('')}</div>`;
  }
  function etkAc(id) {
    const x = etkinlikler().find(y => y.id === id); if (!x) { kapat(); ciz(); return; }
    const hed = (D.etkGun || {})[x.id] !== bugun(), p = etkPaket(x);
    ust.innerHTML = `<div class="senlikust" style="--e1:${x.renk};--e2:${x.acik}"><h1>${x.simge} ${x.ad}</h1><p>${x.not}</p><small>${x.kal} gün kaldı</small></div>
      <div class="vitrin">${x.kart.map(id2 => kart(id2, { tag: 'div', cls: D.kol[id2] || D.altin[id2] ? '' : 'yok' })).join('')}</div><p class="ipucu">Bu üç kart yalnızca şenlik boyunca, şenlik paketlerinden çıkar.</p>
      <div class="dizi"><button class="ana" data-a="etkhediye" data-i="${x.id}" ${hed ? '' : 'disabled'}>${hed ? 'Günün şenlik hediyesini aç' : 'Hediye yarın yenilenir'}</button><button class="ana" data-a="paket" data-i="etk-${x.id}" ${D.para < p.bedel ? 'disabled' : ''}>${p.ad}: ${p.bedel} akçe</button><button class="ana" data-a="etkmac" data-i="${x.id}">Şenlik düellosu: ${x.rakip}</button><button class="ikinci" data-a="kapat">Kapat</button></div>`;
  }
  // ---------- günlük bulmaca: bu tur rakibi yen ----------
  const BUL_ODUL = 60, bulHamle = h => { const o = G.o[0]; return h.t === 'oyna' ? `${KART[o.el[h.i]] ? KART[o.el[h.i]].ad : 'Bir kart'} → ${h.y ? h.y + '. destek' : 'öncü'}` : h.t === 'kure' ? `Güç küresi → ${h.y ? h.y + '. destek' : 'öncü'}` : h.t === 'birles' ? `${h.a}. desteği ${h.b ? h.b + '. destekle' : 'öncüyle'} birleştir` : `${h.y}. destek öncüyle yer değiştirsin`; };
  function bulBasla() {
    const i = bulGun(), p = BULMACA[i], k = x => JSON.parse(JSON.stringify(x)), h = KARTLAR.filter(x => x.soy !== 'senlik').map(x => x.id);
    kapat(); SAHNE.temizle(); const g2 = KURAL.yeni(h.slice(0, 20), h.slice(0, 20), 0, true);
    Object.assign(g2, { sira: 0, biten: null, degisti: false, olay: [] }); const a = g2.o[0], b = g2.o[1];
    Object.assign(a, { can: p.ac, akce: p.ak, ust: 6, el: p.el.slice(), saha: k(p.a), kure: p.ku, deste: h.slice(30, 40) }); Object.assign(b, { can: p.bc, saha: k(p.b), el: ['yumak', 'cezve'], deste: h.slice(40, 50), kure: 0 });
    sahneHazirla(g2, { r: 0, bul: i }); bilgi = `Bulmaca: rakibin ${p.bc} canı var. Bu tur onu yenmelisin! En az ${p.zor} hamle, sonra Saldır.`; ciz();
  }
  function bulSonuc() {
    const ok = G.biten === 0, ilk = ok && D.bulGun !== bugun(); nesil++; mesgul = false;
    if (ilk) { D.bulGun = bugun(); D.bulSay = (D.bulSay || 0) + 1; D.para += BUL_ODUL; ligEkle(5); SES.cal('kazan'); } else SES.cal(ok ? 'kazan' : 'kaybet');
    D.mac = null; G = null; kaydet(); ciz();
    ust.innerHTML = ok ? `<h1>Çözdün!</h1><p>${ilk ? `+${BUL_ODUL} akçe. ` : ''}Toplam ${D.bulSay || 0} bulmaca çözdün. Yarın yeni bulmaca gelecek.</p><button class="ana" data-a="kapat">Tamam</button>` : `<h1>Olmadı</h1><p>Rakip bu tur ayakta kaldı. Kartların sırasını ve yerini değiştirip yeniden dene.</p><div class="dizi"><button class="ana" data-a="bulmaca">Yeniden dene</button><button class="ikinci" data-a="bulipucu">İpucu</button><button class="ikinci" data-a="kapat">Vazgeç</button></div>`;
  }
  const bulIpucu = () => { const p = BULMACA[bulGun()]; bulBasla(); setTimeout(() => { bilgi = `İpucu: önce ${bulHamle(p.cz[0])}.`; ciz(); }, 50); };
  function etkBasla(id) {
    const x = etkinlikler().find(y => y.id === id); if (!x) return;
    if (!desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; }
    kapat(); SAHNE.temizle(); sahneHazirla(KURAL.yeni(D.deste, etkDeste(x), undefined, true), { r: 0, etk: x.id, ead: x.rakip }); kaydet(); bilgi = 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira === 1) rakipTuru();
  }
  function etkSonuc() {
    const k = G.biten === 0, x = etkinlikler().find(y => y.id === D.mac.etk), ilk = k && x && (D.etkZafer || {})[x.id] !== bugun(); bitirMac(k); ligEkle(k ? 15 : -5);
    if (ilk) { D.etkZafer = { ...(D.etkZafer || {}), [x.id]: bugun() }; D.para += 80; } else if (k) D.para += 30;
    kaydet(); ciz();
    ust.innerHTML = k ? `<h1>Şenlik düellosunu kazandın!</h1>${x ? kart(x.kart[2], { tag: 'div', cls: 'buyuk' }) : ''}<p>${ilk ? 'Günün ilk şenlik zaferi: 80 akçe ve bir şenlik paketi!' : '30 akçe kazandın.'}</p><div class="dizi">${ilk ? `<button class="ana" data-a="etkodul" data-i="${x.id}">Şenlik paketini aç</button>` : ''}<button class="${ilk ? 'ikinci' : 'ana'}" data-a="kapat">Tamam</button></div>`
      : `<h1>Bu sefer olmadı</h1><p>${x ? x.rakip : 'Şenlik rakibi'} kazandı. Yeniden dene!</p><div class="dizi">${x ? `<button class="ana" data-a="etkmac" data-i="${x.id}">Tekrar dene</button>` : ''}<button class="ikinci" data-a="kapat">Ana sayfa</button></div>`;
    if (ilk) D.etkPk = x.id;
  }
  // ---------- turnuva ve haftalık özel rakip ----------
  // ---------- her gün: hediye ve günün kartı ----------
  const girGun = () => ((D.gir || {}).n || 0) % 7; // gün kaçsa da kaldığı yerden sürer
  const aracYok = () => { try { return !!(TEL && TEL.aracEkle) && !TEL.aracVar(); } catch (e) { return false; } };
  function gunHtml() {
    const g = gunKart(), al = D.gk === gunNo(), hed = (D.gir || {}).g !== gunNo();
    return `<div class="gunun">${kart(g.id, { tag: 'div' })}<div><small>Günün kartı</small><b>${g.ad}</b><p>${al ? 'Kazandın! Yarın yeni bir kart geliyor.' : 'Bugün bir düello kazan, bu kart senin olsun.'}</p></div></div>
      ${hed ? `<button class="hediyebtn" data-a="girhediye"><i aria-hidden="true">🎁</i><span><b>Günlük hediyen hazır!</b><small>${girGun() + 1}. gün: ${GIRIS[girGun()]} akçe${girGun() === 6 ? ' ve Efsane Paketi' : ''}</small></span></button>` : ''}`;
  }
  function girHediye() {
    if ((D.gir || {}).g === gunNo()) return; const i = girGun(), n = GIRIS[i]; D.gir = { g: gunNo(), n: ((D.gir || {}).n || 0) + 1 };
    D.para += n; if (i === 6) D.efsane++; kaydet(); ciz(); SES.cal('kazan');
    ust.innerHTML = `<h1>+${n} akçe${i === 6 ? ' ve Efsane Paketi!' : '!'}</h1><div class="girgun">${GIRIS.map((x, k) => `<div class="${k < i ? 'gecti' : k === i ? 'simdi' : ''}"><small>${k + 1}. gün</small><b>${k <= i ? '✓' : x}</b>${k === 6 ? '<small>+ Efsane</small>' : ''}</div>`).join('')}</div><p>${i === 6 ? 'Yedi günü tamamladın! Yarın yeni bir tur başlıyor.' : `Bir sonraki gelişinde ${GIRIS[i + 1]} akçe seni bekliyor. Gün kaçırsan da kaldığın yerden sürer.`}</p><button class="ana" data-a="kapat">Harika</button>`;
  }
  const bitirMac = k => { SES.cal(k ? 'kazan' : 'kaybet'); if (k) { say('kazan'); D.galip++; } D.mac = null; G = null; nesil++; mesgul = false; };
  function ozelBasla(deste, mac) {
    if (!desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; }
    kapat(); SAHNE.temizle(); sahneHazirla(KURAL.yeni(D.deste, deste, undefined, true), { r: 0, ...mac }); kaydet(); bilgi = 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira === 1) rakipTuru();
  }
  function turnuvaAc() {
    if (!D.tr) { ust.innerHTML = `<h1>Turnuva</h1>${kart('sancak', { tag: 'div', cls: 'buyuk' })}<p>Dört rakip, dört düello. Her galibiyette akçe kazanırsın, bir kez kaybedersen elenirsin.<br>Şampiyona <b>${TUR_ODUL[3]} akçe</b> ve bir <b>Efsane Paketi</b>.</p><div class="dizi"><button class="ana" data-a="trkatil" ${D.para < TUR_GIRIS ? 'disabled' : ''}>${D.para < TUR_GIRIS ? `${TUR_GIRIS - D.para} akçe daha gerek` : `${TUR_GIRIS} akçeye katıl`}</button><button class="ikinci" data-a="kapat">Vazgeç</button></div>`; return; }
    ust.innerHTML = `<h1>Turnuva</h1><div class="agac">${D.tr.l.map((x, i) => `<div class="tur${i < D.tr.r ? ' bitti' : i === D.tr.r ? ' simdi' : ''}">${svg(x.deste[0])}<span><small>${x.adim}</small><b>${x.ad}</b><small>${SOY[x.soy].ad} destesi · +${TUR_ODUL[i]} akçe</small></span><i>${i < D.tr.r ? '✓' : i === D.tr.r ? '▶' : '?'}</i></div>`).join('')}</div><div class="dizi"><button class="ana" data-a="trmac">${TUR_ADIM[D.tr.r]}: düelloya başla</button><button class="ikinci" data-a="kapat">Sonra</button></div>`;
  }
  function trSonuc() {
    const k = G.biten === 0, r = D.mac.tr, x = D.tr && D.tr.l[r]; bitirMac(k); let not = '';
    if (!x) { kaydet(); ciz(); return; }
    ligEkle(k ? 15 : -5);
    if (k) { D.para += TUR_ODUL[r]; D.tr.r++; not = `+${TUR_ODUL[r]} akçe.`; if (D.tr.r >= 4) { D.tr = null; D.efsane++; art('sampiyon'); } }
    else D.tr = null;
    kaydet(); ciz();
    ust.innerHTML = k && !D.tr ? `<h1>Şampiyon oldun!</h1>${kart('sancak', { tag: 'div', cls: 'buyuk', altin: 1 })}<p>${x.ad} da yenildi. ${not}<br>Efsane Paketin Paketler sayfasında seni bekliyor.</p><div class="dizi"><button class="ana" data-a="efsaneac">Efsane Paketini aç</button><button class="ikinci" data-a="kapat">Ana sayfa</button></div>`
      : k ? `<h1>${x.adim} kazanıldı!</h1>${kart(x.deste[0], { tag: 'div', cls: 'buyuk' })}<p>${x.ad} yenildi. ${not}<br>Sıradaki: ${TUR_ADIM[D.tr.r]}, ${D.tr.l[D.tr.r].ad}.</p><div class="dizi"><button class="ana" data-a="trmac">Devam et</button><button class="ikinci" data-a="kapat">Sonra</button></div>`
      : `<h1>Elendin</h1>${kart(x.deste[0], { tag: 'div', cls: 'buyuk' })}<p>${x.adim}da ${x.ad} seni yendi. Kazandığın akçeler sende kalır.</p><div class="dizi"><button class="ana" data-a="turnuva">Yeni turnuva</button><button class="ikinci" data-a="kapat">Ana sayfa</button></div>`;
  }
  function hfSonuc() {
    const k = G.biten === 0, h = haftalik(D.mac.hf), ilk = k && !(D.hf && D.hf.w === h.w && D.hf.k); bitirMac(k); let not = ''; ligEkle(k ? 25 : -5);
    if (ilk) { D.hf = { w: h.w, k: 1 }; D.para += 250; D.efsane++; art('hafta'); not = '250 akçe ve bir Efsane Paketi kazandın!'; } else if (k) { D.para += 40; not = 'Bu hafta onu yine yendin: 40 akçe.'; }
    kaydet(); ciz();
    ust.innerHTML = k ? `<h1>${h.ad} yenildi!</h1>${kart(h.r, { tag: 'div', cls: 'buyuk' })}<p>${not}</p><div class="dizi">${ilk ? '<button class="ana" data-a="efsaneac">Efsane Paketini aç</button>' : ''}<button class="${ilk ? 'ikinci' : 'ana'}" data-a="kapat">Ana sayfa</button></div>`
      : `<h1>Bu sefer olmadı</h1>${kart(h.r, { tag: 'div', cls: 'buyuk' })}<p>${h.ad} çok güçlü. Desteni güçlendirip bu hafta içinde yeniden dene.</p><div class="dizi"><button class="ana" data-a="hafta">Tekrar dene</button><button class="ikinci" data-a="kapat">Ana sayfa</button></div>`;
  }
  // ---------- serüven: konuşmalar, bölüm düellosu, ödül ----------
  const KISI_RESIM = b => (KISI[b.soz.find(([k]) => KISI[k])?.[0]] || [0, b.rakip.r])[1];
  let K = null; // { i, n: sıradaki söz }
  function bolumAc(i) { if (i > (D.ser || 0) || !BOLUM[i]) return; K = { i, n: 0 }; history.pushState({ s: 4 }, ''); konus(); }
  function konus() {
    const b = BOLUM[K.i], z = b.soz[K.n], son = K.n >= b.soz.length - 1;
    const [kim, soz] = z, ben = kim === 's', an = kim === 'a', k = KISI[kim], res = ben ? 'yumak' : an ? b.rakip.r : k[1];
    const metin = soz.replace(/\{ad\}/g, benAd());
    ust.innerHTML = `<div class="konus${ben ? ' ben' : ''}${an ? ' anlat' : ''}"><small class="kyer">${K.i + 1}. ${b.ad} · ${b.bolge}</small>${an ? '' : `<div class="kisi">${svg(res)}<b>${ben ? benAd() : k[0]}</b></div>`}<p>${metin}</p>
      <div class="dizi">${son ? `<button class="ana" data-a="serbasla">Düelloya başla: ${b.rakip.ad}</button>` : '<button class="ana" data-a="ileri">İleri</button>'}<button class="ikinci" data-a="serkapat">${son ? 'Sonra' : 'Atla'}</button></div><small class="sayac">${K.n + 1} / ${b.soz.length}</small></div>`;
    SES.cal('cek', .3);
  }
  function serBasla() {
    const b = BOLUM[K.i]; if (!desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; }
    const rd = b.rakip.deste === 'yansima' ? D.deste.slice() : b.rakip.deste.slice(), i = K.i; K = null;
    kapat(); SAHNE.temizle(); sahneHazirla(KURAL.yeni(D.deste, rd, undefined, true), { r: 0, ser: i }); kaydet(); bilgi = 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira === 1) rakipTuru();
  }
  function serSonuc() {
    const k = G.biten === 0, i = D.mac.ser, b = BOLUM[i], ilk = k && i === (D.ser || 0), od = b.odul;
    let not = '';
    if (k) ligEkle(10);
    if (k && ilk) { D.ser = i + 1; D.para += od.para; D.kol[od.kart] = (D.kol[od.kart] || 0) + 1; not = `Yeni kart: <b>${KART[od.kart].ad}</b> ve ${od.para} akçe!`; }
    else if (k) { D.para += 30; not = 'Bölümü yeniden kazandın: 30 akçe.'; }
    SES.cal(k ? 'kazan' : 'kaybet'); if (k) say('kazan'); D.mac = null; G = null; nesil++; mesgul = false; kaydet(); sayfa = 'seruven'; ciz();
    ust.innerHTML = k ? `<h1>${i + 1}. bölüm bitti!</h1>${kart(od.kart, { tag: 'div', cls: 'buyuk' })}<p class="sonsoz">${b.son.replace(/\{ad\}/g, benAd())}</p><p>${not}</p><div class="dizi">${BOLUM[i + 1] ? `<button class="ana" data-a="bolum" data-i="${i + 1}">Sonraki bölüm</button>` : ''}<button class="ikinci" data-a="kapat">Serüven haritası</button></div>`
      : `<h1>Bu sefer olmadı</h1>${kart(b.rakip.r, { tag: 'div', cls: 'buyuk' })}<p>${b.rakip.ad} seni yendi. Desteni güçlendirip yeniden dene.</p><div class="dizi"><button class="ana" data-a="bolum" data-i="${i}">Tekrar dene</button><button class="ikinci" data-a="kapat">Serüven haritası</button></div>`;
  }
  function basla(i) {
    if (!desteTamam()) { sayfa = 'kartlar'; ciz(); return; }
    nesil++; mesgul = false; $('#fx').innerHTML = ''; app.innerHTML = ''; G = KURAL.yeni(D.deste, RAKIP[i].deste, undefined, true); G.olay = []; D.mac = { r: i, G }; kaydet();
    history.pushState({ s: 1 }, ''); bilgi = 'Sıra sende. Kartı tutup masaya sürükle.'; ciz(); if (G.sira === 1) rakipTuru();
  }
  const birak = () => ust.innerHTML = `<h1>${G && G.ogr ? 'Öğretici' : 'Düello'} bitsin mi?</h1><p>${G && G.ogr ? 'Ana sayfadan istediğin zaman yeniden başlatabilirsin.' : 'Çıkarsan bu düelloyu kaybetmiş sayılırsın ve akçe kazanmazsın.' + (D.mac && D.mac.tr !== undefined ? ' Turnuvadan da elenirsin.' : '')}</p>${ayarHtml()}<div class="dizi"><button class="ana" data-a="kapat">Devam et</button><button class="ikinci" data-a="cik">${G && G.ogr ? 'Öğreticiden' : 'Düellodan'} çık</button></div>`;

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
    const i = b.dataset.i, n = +i; if (!['el', 'bak', 'bitir'].includes(b.dataset.a)) SES.cal('tik', .6);
    ({
      git() { sayfa = i; ciz(); $('.kay').scrollTop = 0; if (i === 'kule') kuleKaydir(); }, kapat, nasil, birak() { if (G && G.izle) izleBitir(); else birak(); }, tekrar: tekrarIzle, izlecik: izleBitir, tepac: tepkiAc, alanbak() { const al = G && KURAL.alanNe(G.o); if (al) { bilgi = `<span><b>${KART[al.id].ad}</b> (${al.p ? 'rakibin' : 'senin'} saha kartın): ${ALAN[al.id]}</span>`; yaz('#bilgi', bilgi); } }, tepyolla: () => tepkiYolla(n), bulmaca: bulBasla, bulipucu: bulIpucu,
      klankur: () => klanKurSor(), klankatil: () => klanKatilSor(), klanyenile() { klanUye = null; ciz(); },
      klanpaylas() { if (!D.klan) return; const t = `Sokemon'da ${D.klan.ad} klanıma katıl! Klan kodu: ${D.klan.kod}`; if (TEL) TEL.yaziPaylas(t); else if (navigator.share) navigator.share({ text: t }).catch(() => { }); else tost('Klan kodu: ' + D.klan.kod); },
      klancik() { ust.innerHTML = `<h1>Klandan ayrıl?</h1><p>${temiz(D.klan.ad)} klanından ayrılırsın. Bu haftaki puanın klanda kalmaz.</p><div class="dizi"><button class="ana" data-a="klancikevet">Ayrıl</button><button class="ikinci" data-a="kapat">Vazgeç</button></div>`; },
      klancikevet() { if (D.klan) try { ONLINE.klanYaz(D.klan.kod, klanBen(true)); } catch (e) { } D.klan = null; klanUye = null; kaydet(); kapat(); ciz(); },
      klanodul() { if (D.kodul === hafta()) return; D.kodul = hafta(); D.para += KLAN_ODUL; SES.cal('kazan'); kaydet(); ciz(); tost(`Klan ödülü: +${KLAN_ODUL} akçe!`); },
      mac() { kapat(); SAHNE.temizle(); basla(n); },
      online() { if (b.closest('.kay')) takasMi = false; online(); }, takas() { takasMi = true; online(); }, takasOnayla, takasCik,
      takasSec() { if (!T || T.mesgul) return; T.ben = T.ben === i ? null : i; T.onay = T.oOnay = 0; T.not = ''; NET.yolla({ ver: T.ben }); takasCiz(); },
      gorevAl() { const x = gorevler().l[n]; if (!x || x.al || x.n < GOREV[x.id][1]) { ciz(); return; } x.al = 1; D.para += GOREV[x.id][2]; SES.cal('akce'); if (D.gorev.l.every(y => y.al) && !D.gorev.hepsi) { D.gorev.hepsi = 1; D.odul = (D.odul || 0) + 1; tost('Üç görev tamam! Ödül paketin Paketler sayfasında.'); } kaydet(); ciz(); },
      ayhiz() { D.hiz = +i; window.HIZ = D.hiz; kaydet(); ayarYenile(); },
      aytit() { D.tit = D.tit === 0 ? 1 : 0; kaydet(); ayarYenile(); if (D.tit) navigator.vibrate && navigator.vibrate(40); },
      ayarlar() { ust.innerHTML = `<h1>Ayarlar</h1>${ayarHtml()}<button class="ana" data-a="kapat">Tamam</button>`; },
      odakur() { odaKur(); }, arkcagir() { const f = D.ark[n]; if (!f) return; if (!desteTamam()) { kapat(); sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; } takasMi = false; odaKur(f); },
      davetkabul() { const v = DV; davetGizle(); if (!v) return; if (G) { tost('Önce bu düelloyu bitir.'); return; } if (!desteTamam()) { sayfa = 'kartlar'; ciz(); tost('Önce destende en az 12 kart olsun.'); return; } lobiKapat(); if (v.tip === 'duello') { takasMi = false; odaKatil(v.oda); } else lobiBaslat(v.oda, v.tip, false); },
      davetred() { davetGizle(); },
      lobiac() { lobiSec(i); }, lobikur() { lobiKur(i); }, lobi() { lobiCiz(); }, lobicik() { lobiKapat(); kapat(); ciz(); }, lobibasla() { lobiBaslatOyun(); },
      lobicagir() { const f = D.ark[n]; if (!f || !L) return; ONLINE.davetEt(f.kod, { oda: L.kod, tip: L.tip, ad: benAd(), z: Date.now() }); tost(`${temiz(f.ad)} çağrıldı.`); },
      lobikodpaylas() { if (L) { const t = `Sokemon'da ${LOBI_AD[L.tip]} lobime gel! Lobi kodu: ${L.kod}`; if (TEL) TEL.yaziPaylas(t); else if (navigator.share) navigator.share({ text: t }).catch(() => { }); } },
      lig() { ligAc(); }, etk() { etkAc(i); }, etkhediye() { const x = etkinlikler().find(y => y.id === i); if (!x || (D.etkGun || {})[x.id] === bugun()) return; D.etkGun = { ...(D.etkGun || {}), [x.id]: bugun() }; kapat(); paketAc(undefined, 'etk-' + x.id); }, etkmac() { etkBasla(i); }, etkodul() { if (D.etkPk !== i) return; D.etkPk = null; kapat(); paketAc(undefined, 'etk-' + i); },
      kodgonder() { if (TEL && NET) TEL.yaziPaylas(`Sokemon'da ${takasMi ? 'kart takasına' : 'düelloya'} gel! Oda kodu: ${NET.kod}`); },
      iphone() { const t = 'Sokemon\'u iPhone\'da oyna! Bu bağlantıyı Safari ile aç: ' + SITE + ' Sonra Paylaş düğmesine dokunup "Ana Ekrana Ekle"yi seç.'; if (TEL) TEL.yaziPaylas(t); else if (navigator.share) navigator.share({ text: t }).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => tost('Bağlantı kopyalandı. iPhone\'a gönder.')); },
      girhediye: girHediye, aracekle() { let ok = false; try { ok = TEL.aracEkle(); } catch (e) { } if (!ok) tost('Ana ekranda boş bir yere basılı tut, Widget’lar bölümünden Sokemon’u seç.'); },
      oyungonder() { if (TEL) TEL.oyunuPaylas(); },
      cik() { if (D.mac && D.mac.tr !== undefined) D.tr = null; if (D.mac && D.mac.arena && L) L.r[L.oda] = D.mac.rid; if (D.mac && D.mac.boss && L) L.y = 1; const lob = D.mac && (D.mac.arena || D.mac.boss); const bb = $('#bossbar'); if (bb) bb.remove(); if (NET) { NET.yolla({ cik: 1 }); netKapat(6000); } kapat(); SAHNE.temizle(); nesil++; $('#fx').innerHTML = ''; mesgul = false; if (G && G.ogr) D.yeni = 0; G = null; D.mac = null; kaydet(); ciz(); if (lob) lobiCiz(); },
      kulebas() { kapat(); kuleSor(n); }, kulebasla() { kuleBasla(n); },
      incele() { incele(i); if (KART[i].nadir > 3) SES.sahne(i); },
      hikaye() { hikaye(i); },
      ekle() { D.hz = 0; D.deste.push(i); kaydet(); kapat(); ciz(); },
      hazir() { const h = HAZIR[i], g = []; if (!h) return; sakla(); for (const c of new Set(h.deste)) { const n = h.deste.filter(x => x === c).length; if ((D.kol[c] || 0) < n) { D.kol[c] = n; g.push(c); } } D.deste = h.deste.slice(); D.hz = 1; kaydet(); ciz(); $('.kay').scrollTop = 0; SES.cal('ac3'); tost(`${h.ad} hazır!${g.length ? ' Eksik kartların hediye edildi.' : ''}`); },
      benim() { const v = { ...D.kol }, d = D.benim.filter(c => KART[c] && v[c]-- > 0); D.deste = d; D.hz = 0; kaydet(); ciz(); $('.kay').scrollTop = 0; SES.cal('ac2'); },
      cikar() { D.hz = 0; D.deste.splice(n, 1); kaydet(); ciz(); },
      odul() { if (D.odul > 0) { D.odul--; paketAc(i === undefined ? undefined : n); } },
      bedava() { D.gun = bugun(); paketAc(); },
      paket() { const x = String(i).startsWith('etk-') && etkinlikler().find(y => 'etk-' + y.id === i), p = x ? etkPaket(x) : PAKETLER[i] || PAKETLER.std; if (D.para >= p.bedel) { D.para -= p.bedel; paketAc(undefined, x ? i : PAKETLER[i] ? i : 'std'); } },
      efsaneac() { if (D.efsane > 0) { D.efsane--; kapat(); paketAc(undefined, 'efsane'); } },
      izle() { seyirBasla(+i); }, hdsec() { hediyeSec(+i); }, hdyolla() { hediyeYolla(i); }, birles() { birles(i); }, rozetler, gorunum, albumler, sezon: sezonAc, sezonal: sezonAl, albumal() { albumAl(i); }, kilifsec() { gorSec('k', i); }, masasec() { gorSec('m', i); },
      turnuva() { kapat(); turnuvaAc(); },
      trkatil() { if (D.tr || D.para < TUR_GIRIS) return; D.para -= TUR_GIRIS; D.tr = { r: 0, l: turnuva() }; kaydet(); ciz(); turnuvaAc(); },
      trmac() { if (D.tr) ozelBasla(D.tr.l[D.tr.r].deste, { tr: D.tr.r }); },
      hafta() { const h = haftalik(); ozelBasla(h.deste, { hf: h.w }); },
      el() { // klavye ile oynama (fareyle ve parmakla sürüklenir)
        if (e.detail || !benim() || !KURAL.oynanir(G, 0, n)) return;
        let y = G.o[0].saha.findIndex(v => KURAL.evrimlesir(v, { id: G.o[0].el[n] })); if (y < 0) y = [0, 1, 2, 3].find(a => !G.o[0].saha[a]); if (y !== undefined) yap({ t: 'oyna', i: n, y });
      },
      bak() { const v = !mesgul && G.o[+b.dataset.p].saha[n]; if (v) { const k = KART[v.id]; bilgi = `<span><b>${adi(v.id, v.sv)}:</b> ${yazi(k)}</span>`; yaz('#bilgi', bilgi); } },
      adim() { adSor(); },
      bolum() { kapat(); bolumAc(n); }, ileri() { if (!K) return; K.n++; konus(); }, serbasla() { if (K) serBasla(); },
      serkapat() { K = null; kapat(); if (history.state && history.state.s === 4) history.back(); },
      simgesec() { kartSecici('Simgeni seç', 'simgekoy'); }, simgekoy() { D.prof.simge = i; kaydet(); kapat(); ciz(); },
      vitrinsec() { vitrinYer = +i; kartSecici('Vitrine kart seç', 'vitrinkoy'); }, vitrinkoy() { const v = D.prof.vitrin.slice(0, 3); while (v.length < vitrinYer) v.push(null); v[vitrinYer] = i; D.prof.vitrin = v.filter(Boolean).filter((x, j, l) => l.indexOf(x) === j); kaydet(); kapat(); ciz(); },
      vitrinbos() { D.prof.vitrin.splice(vitrinYer, 1); kaydet(); kapat(); ciz(); },
      kodpaylas() { const t = `Sokemon'da arkadaş olalım! Arkadaş kodum: ${benimKod()}`; if (TEL) TEL.yaziPaylas(t); else if (navigator.share) navigator.share({ text: t }).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => tost('Kodun kopyalandı.')); },
      guncelindir() { if (TEL && TEL.guncellemeIndir) TEL.guncellemeIndir(); kapat(); tost('İndirme başladı. Bitince dosyaya dokunup kur.'); }, gunceldenetle() { guncelDenetle(true); },
      arkekle() { arkSor(); }, arkbak() { arkBak(+i); }, arksil() { D.ark.splice(+i, 1); kaydet(); kapat(); ciz(); },
      rehbergeri() { rehber(Math.max(0, +ust.dataset.r - 1)); }, rehberileri() { const i = +ust.dataset.r + 1; if (i < REHBER.length) rehber(i); else if (rehberSon) { const f = rehberSon; rehberSon = null; f(); } else kapat(); },
      ogren: ogrBasla, ogratla() { D.yeni = 0; kaydet(); kapat(); },
      sifirla() { ust.innerHTML = `<h1>Hesap sıfırlansın mı?</h1><p>Kartların, akçelerin, desten ve görevlerin baştan başlar.<br><br>Şimdiki hesabın yedekte kalır. Ana sayfadaki “Eski hesaba dön” ile geri alabilirsin.${D.yedek ? ' Yedekteki daha eski hesap ise silinir.' : ''}</p><div class="dizi"><button class="ana" data-a="kapat">Vazgeç</button><button class="ikinci" data-a="sifirlaevet">Evet, sıfırla</button></div>`; },
      sifirlaevet() { hesapDegis(JSON.parse(ILK)); },
      eskihesap() { ust.innerHTML = `<h1>Eski hesaba dönülsün mü?</h1><p>Yedekteki hesabında ${Object.keys(D.yedek.kol).length} çeşit kart ve ${D.yedek.para} akçe var. Şimdiki hesabın onun yerine yedeğe geçer.</p><div class="dizi"><button class="ana" data-a="eskievet">Eski hesaba dön</button><button class="ikinci" data-a="kapat">Vazgeç</button></div>`; },
      eskievet() { if (D.yedek) hesapDegis(D.yedek); },
      async bitir() { if (!benim() || S || !izinli({ t: 'bitir', s: i })) return; bilgi = ''; mesgul = true; ciz(); if (await yap({ t: 'bitir', s: i })) rakipTuru(); }
    })[b.dataset.a]();
  });
  addEventListener('popstate', () => { if (K) { K = null; kapat(); } else if (HIKAYE.acik) HIKAYE.kapat(); else if (G) { history.pushState({ s: 1 }, ''); birak(); } else if (T) takasCik(); else if (NET) { netKapat(); nesil++; kapat(); } else if (PAKET.acik) history.pushState({ s: 1 }, ''); else kapat(); });

  if (D.mac && D.mac.G && D.mac.G.biten === null && D.mac.G.o[0].saha.length === 4 && !D.mac.online) { G = D.mac.G; G.olay = []; history.pushState({ s: 1 }, ''); bilgi = 'Kaldığın yerden devam. Sıra sende.'; ciz(); if (G.sira === 1) rakipTuru(); }
  else { D.mac = null; ciz(); if (!temiz(D.ad)) adSor(D.yeni ? 'ogr' : ''); else if (D.yeni) ogrSor(); }
  (async () => { for (const k of KARTLAR) { const i = new Image(); i.src = `r-k-${k.id}.webp`; await i.decode().catch(() => { }); } })(); // resimler önden ısınsın
  if (TEL) SES.uyan(); // uygulamada müzik dokunmayı beklemez
  if (location.protocol !== 'file:' && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
})();
