// Görsel efektler. Hepsi yalnızca transform ve opacity kullanır, M10'da akıcı kalsın diye.
(function (g) {
  const W = 170, H = 238; // uçan kartın gerçek boyu; küçükken ölçeklenir, büyürken bulanıklaşmaz
  const fx = () => document.getElementById('fx');
  const H_ = () => g.HIZ || 1; // ayarlardaki animasyon hızı
  const bekle = ms => new Promise(r => setTimeout(r, ms / H_()));
  const oyn = (el, kf, o) => { const a = el.animate(kf, { fill: 'forwards', ...o }); a.playbackRate = H_(); return Promise.race([a.finished.catch(() => { }), bekle((o.duration || 0) + (o.delay || 0) + 250)]); };
  const orta = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; };
  const rast = (a, b) => a + Math.random() * (b - a);
  const poz = ({ x, y, s = 1, rx = 0, ry = 0, rz = 0 }) => `translate3d(${x - W / 2}px,${y - H / 2}px,0) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`;
  const ekle = (cls, st = '', ic = '') => { const d = document.createElement('div'); d.className = cls; d.style.cssText = st; d.innerHTML = ic; fx().append(d); return d; };
  const gecici = (d, kf, o) => oyn(d, kf, o).then(() => d.remove());

  function ucan(yuz, p) {
    const d = ekle('ucan', '', `<div class="yuz">${yuz}</div><div class="yuz sirt"></div>`);
    d.style.transform = poz(p); return d;
  }
  // ---- parçacıklar tek bir tuvale çizilir; her biri ayrı katman olsaydı telefon kasardı ----
  const tv = document.getElementById('fxc'), tx = tv.getContext('2d'), liste = []; let donuyor = false;
  const boyut = () => { tv.width = innerWidth; tv.height = innerHeight; }; boyut(); addEventListener('resize', boyut);
  function kare(t) {
    tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalAlpha = 1; tx.clearRect(0, 0, tv.width, tv.height);
    for (let i = liste.length - 1; i >= 0; i--) { const p = liste[i], k = (t - p.t0) / p.sure; if (k >= 1) { liste[i] = liste[liste.length - 1]; liste.pop(); } else if (k >= 0) p.ciz(k); }
    if (liste.length) requestAnimationFrame(kare); else { donuyor = false; tx.setTransform(1, 0, 0, 1, 0, 0); tx.clearRect(0, 0, tv.width, tv.height); }
  }
  function parcacik(sure, gec, ciz) { if (document.hidden) return; liste.push({ t0: performance.now() + gec, sure, ciz }); if (!donuyor) { donuyor = true; requestAnimationFrame(kare); } }
  const yavas = k => 1 - (1 - k) * (1 - k), yer = (x, y, s = 1, r = 0) => { const c = Math.cos(r) * s, n = Math.sin(r) * s; tx.setTransform(c, n, -n, c, x, y); };
  const isiklar = {};
  function isikTopu(renk, ic = .18, dis = .68) { // ışık lekesi renk başına bir kez boyanır
    const ad = renk + ic; if (isiklar[ad]) return isiklar[ad]; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g2 = x.createRadialGradient(64, 64, 0, 64, 64, 64 * dis);
    g2.addColorStop(0, ic < .18 ? '#fff' : renk); g2.addColorStop(ic / dis, ic < .18 ? '#fff' : renk); if (ic < .18) g2.addColorStop(.5, renk); x.globalCompositeOperation = 'source-over'; g2.addColorStop(1, 'transparent'); x.fillStyle = g2; x.fillRect(0, 0, 128, 128); return isiklar[ad] = c;
  }
  // Soy başına farklı parçacık: kıvılcım, cam kırığı, iplik halkası, toprak.
  const dai = (c, r, x = 0, y = 0) => { tx.fillStyle = c; tx.beginPath(); tx.arc(x, y, r, 0, 7); tx.fill(); }, cok = (c, ...n) => { tx.fillStyle = c; tx.beginPath(); for (let i = 0; i < n.length; i += 2) tx.lineTo(n[i], n[i + 1]); tx.fill(); }, ciz1 = (c, w, ...n) => { tx.strokeStyle = c; tx.lineWidth = w; tx.beginPath(); for (let i = 0; i < n.length; i += 2) tx.lineTo(n[i], n[i + 1]); tx.stroke(); }, sec = (...l) => l[Math.random() * l.length | 0];
  const SEKIL = {
    korsan() { dai('#d9a63e', 6); dai('#ffe07a', 4); }, // altın sikke
    uzay() { dai('#c8d8ff', 4); tx.strokeStyle = '#ffb060'; tx.lineWidth = 1.6; tx.beginPath(); tx.ellipse(0, 0, 8, 2.6, .5, 0, 7); tx.stroke(); }, // halkalı gezegen
    golge() { dai('#2a1840', 6); dai('#b08aff', 2); }, // gölge gözü
    saat() { ciz1('#ffe0a0', 1.6, 0, -6, 0, 0, 4, 2); tx.strokeStyle = '#d9a63e'; tx.beginPath(); tx.arc(0, 0, 7, 0, 7); tx.stroke(); }, // kadran
    mutfak() { cok(sec('#ff5a3a', '#7ac83a', '#ffd84a'), -5, -5, 5, -5, 5, 5, -5, 5); }, // doğranmış sebze
    ezgi() { dai('#ff9ae0', 3.4, -2, 4); ciz1('#ff9ae0', 1.8, 1, 4, 1, -7, 6, -4); }, // nota
    kitap() { cok('#fff4d8', -5, -6, 5, -4, 4, 6, -6, 4); ciz1('#5a4a3a', 1, -3, -2, 3, -1); ciz1('#5a4a3a', 1, -3, 1, 2, 2); }, // sayfa
    bocek() { tx.fillStyle = '#d8f0ffaa'; tx.beginPath(); tx.ellipse(-4, -2, 5, 2.4, .6, 0, 7); tx.ellipse(4, -2, 5, 2.4, -.6, 0, 7); tx.fill(); dai('#ffc83a', 2.6); }, // kanatlı
    bataklik() { dai('#8ac83a', 5); dai('#d8ff8a', 1.6, -2, -2); }, // çamur kabarcığı
    mucevher() { cok(sec('#ff6a9a', '#6ad8ff', '#8aff9a', '#e0a0ff'), 0, -7, 6, -1, 0, 7, -6, -1); cok('#ffffffaa', 0, -7, 2, -1, -6, -1); }, // elmas
    masal() { cok('#ffe07a', 0, -8, 1.6, -1.6, 8, 0, 1.6, 1.6, 0, 8, -1.6, 1.6, -8, 0, -1.6, -1.6); }, // peri tozu
    sirk() { cok(sec('#ff4a5a', '#ffd84a', '#5ac8ff', '#ffffff'), -6, -2, 6, -2, 6, 2, -6, 2); }, // konfeti
    robot() { cok(sec('#4affe8', '#ff4ad0', '#ffffff'), -4, -4, 4, -4, 4, 4, -4, 4); }, // piksel
    sovalye() { ciz1('#e8f0ff', 2.4, -7, 0, 7, 0); ciz1('#ffd84a', 1.4, -4, -3, 4, 3); }, // çelik kıvılcımı
    dino() { cok('#f3e9d2', -3, 5, 0, -8, 4, 5); }, // diş
    kemik() { ciz1('#f0e8d0', 3, -5, 0, 5, 0); for (const x of [-6, 6]) { dai('#f0e8d0', 2.4, x, -2); dai('#f0e8d0', 2.4, x, 2); } }, // kemik
    kagit() { cok(sec('#fffaf0', '#ff8a7a', '#7ac8c0', '#ffd86a'), -7, 3, 0, -6, 7, 3, 0, 1); }, // katlı kâğıt
    bostan() { tx.fillStyle = '#ffd030'; tx.beginPath(); tx.ellipse(0, 0, 2.6, 5, 0, 0, 7); tx.fill(); dai('#6ac83a', 1.8, 0, 5); }, // mısır tanesi
    boya() { const c = sec('#ff3a6a', '#3a8aff', '#ffd030', '#4ac070', '#a05ae0'); dai(c, 5.5); dai(c, 2, 7, 3); dai(c, 1.6, -5, 6); }, // boya lekesi
    satranc() { const c = sec('#ffffff', '#2a2a3c'); cok(c, -4, -4, 4, -4, 4, 4, -4, 4); ciz1('#a8b0d8', 1, -4, -4, 4, -4, 4, 4, -4, 4, -4, -4); }, // kare
    senlik() { tx.fillStyle = ['#ff5a6a', '#ffd84a', '#5fe6dc', '#e07cff'][Math.random() * 4 | 0]; tx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 3 : 7.5; tx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } tx.fill(); }, // şenlik yıldızı
    ates() { tx.fillStyle = '#ff7a2a'; tx.beginPath(); tx.moveTo(0, -8); tx.quadraticCurveTo(6, 0, 0, 6); tx.quadraticCurveTo(-6, 0, 0, -8); tx.fill(); tx.fillStyle = '#ffe066'; tx.beginPath(); tx.arc(0, 2, 2.2, 0, 7); tx.fill(); }, // alev damlası
    buz() { tx.strokeStyle = '#dff6ff'; tx.lineWidth = 1.6; tx.beginPath(); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; tx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); tx.lineTo(-Math.cos(a) * 6, -Math.sin(a) * 6); } tx.stroke(); }, // kar tanesi
    demir() { tx.fillStyle = '#c8c0b8'; tx.beginPath(); tx.arc(0, 0, 5, 0, 7); tx.fill(); tx.fillStyle = '#2a2420'; tx.beginPath(); tx.arc(0, 0, 2, 0, 7); tx.fill(); tx.fillStyle = '#ffb040'; tx.fillRect(5, -1, 4, 2); }, // dişli ve kıvılcım
    ruya() { tx.fillStyle = '#e8b8ff'; tx.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; tx.lineTo(Math.cos(a) * 7, Math.sin(a) * 7); tx.lineTo(Math.cos(a + .785) * 2, Math.sin(a + .785) * 2); } tx.fill(); }, // düş pırıltısı
    orman() { tx.fillStyle = '#7ac04a'; tx.beginPath(); tx.ellipse(0, 0, 7, 3.5, .6, 0, 7); tx.fill(); tx.strokeStyle = '#3a6a2a'; tx.lineWidth = 1; tx.beginPath(); tx.moveTo(-5, -3); tx.lineTo(5, 3); tx.stroke(); }, // yaprak
    kum() { tx.fillStyle = '#e8c890'; for (const [x, y, r] of [[0, 0, 3], [5, 3, 2], [-4, 4, 1.6]]) { tx.beginPath(); tx.arc(x, y, r, 0, 7); tx.fill(); } }, // kum taneleri
    gok() { tx.fillStyle = '#ffe66a'; tx.beginPath(); tx.moveTo(2, -8); tx.lineTo(-4, 1); tx.lineTo(0, 1); tx.lineTo(-2, 8); tx.lineTo(4, -1); tx.lineTo(0, -1); tx.fill(); }, // şimşek
    derin() { tx.strokeStyle = '#a0ffe0'; tx.lineWidth = 2; tx.beginPath(); tx.arc(0, 0, 5, 0, 7); tx.stroke(); }, // kabarcık
    ote() { tx.fillStyle = '#e9a6ff'; tx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 2.4 : 7, a = i * Math.PI / 5; tx.lineTo(Math.sin(a) * r, -Math.cos(a) * r); } tx.fill(); }, // mor yıldız
    turk() { tx.fillStyle = '#5fe6dc'; tx.beginPath(); tx.moveTo(0, -7); tx.lineTo(4.5, 0); tx.lineTo(0, 7); tx.lineTo(-4.5, 0); tx.fill(); }, // turkuaz baklava
    bakir() { tx.fillStyle = '#ffb13c'; tx.fillRect(-8, -2, 16, 4); }, cam() { tx.fillStyle = '#dff4ff'; tx.beginPath(); tx.moveTo(0, -6); tx.lineTo(6, 6); tx.lineTo(-6, 2); tx.fill(); },
    iplik() { tx.strokeStyle = '#f0a9b8'; tx.lineWidth = 3; tx.beginPath(); tx.arc(0, 0, 5, .8, 5.5); tx.stroke(); }, toprak() { tx.fillStyle = '#c79255'; tx.beginPath(); tx.arc(0, 0, 5.5, 0, 7); tx.fill(); }, kalp() { tx.fillStyle = '#ff6b78'; tx.beginPath(); tx.arc(0, 0, 6, 0, 7); tx.fill(); }
  };
  function sac(x, y, soy, n, uzak = 90) {
    const ciz = SEKIL[soy] || SEKIL.bakir;
    for (let i = 0; i < n; i++) {
      const a = rast(0, Math.PI * 2), u = rast(uzak * .4, uzak), b = rast(.6, 1.5), dx = Math.cos(a) * u, dy = Math.sin(a) * u * .8;
      parcacik(rast(420, 760), 0, k => {
        const p = 1 - (1 - k) ** 3, q = p < .55 ? p / .55 : 1, w = p < .55 ? 0 : (p - .55) / .45;
        tx.globalAlpha = 1 - w; yer(x + dx * q * (1 + .15 * w), y + dy * q * (1 + .15 * w) + 34 * w, b * (1 - w) + .01, a + p * 3.5); ciz();
      });
    }
  }
  function halka(x, y, renk, buy, sure = 420, gec = 0) { parcacik(sure, gec, k => { const p = yavas(k), s = .2 + (buy - .2) * p; tx.globalAlpha = 1 - p; tx.setTransform(1, 0, 0, 1, x, y); tx.strokeStyle = renk; tx.lineWidth = 7 * s; tx.beginPath(); tx.arc(0, 0, 56 * s, 0, 7); tx.stroke(); }); }
  function parla(x, y, renk, buy, sure = 320) { const c = isikTopu(renk); parcacik(sure, 0, k => { const p = yavas(k), b = 200 * (.3 + (buy - .3) * p); tx.globalAlpha = 1 - p; tx.setTransform(1, 0, 0, 1, x, y); tx.drawImage(c, -b / 2, -b / 2, b, b); }); }
  function isin(x, y, renk) { parcacik(520, 0, k => { const p = yavas(k); tx.globalAlpha = 1 - p; tx.fillStyle = renk; for (let i = 0; i < 10; i++) { yer(x, y, 1, i * Math.PI / 5); tx.fillRect(34, -2.5, 120 * (.1 + 1.4 * p), 5); } }); }
  function sars(g = 5) {
    const k3 = document.querySelector('#uc3 .kamera'), el = k3 || document.getElementById('meydan'); if (!el) return;
    el.animate([0, 1, -.8, .6, -.4, .2, 0].map((k, i) => ({ transform: `translate3d(${k * g * (i % 2 ? 1 : .6)}px,${k * g}px,0) rotate(${k * g * .06}deg)` + (k3 ? ` scale(${(1 + Math.abs(k) * g * .005).toFixed(3)})` : '') })), { duration: 330 });
    if (navigator.vibrate) try { navigator.vibrate(Math.min(60, g * 5)); } catch (e) { }
  }
  function sayi(x, y, n, iyi) {
    const t = (dy, s) => `translate3d(${x - 40}px,${y - 24 + dy}px,0) scale(${s})`;
    gecici(ekle('sayi' + (iyi ? ' iyi' : ''), '', (n > 0 ? '+' : '') + n), [{ transform: t(0, .3), opacity: 0 }, { transform: t(-8, 1.5), opacity: 1, offset: .2 }, { transform: t(-14, 1), opacity: 1, offset: .65 }, { transform: t(-44, .9), opacity: 0 }], { duration: 900 });
  }
  function kesik(x, y) {
    [-38, 34].forEach((a, i) => { const t = s => `translate3d(${x - 75}px,${y - 4}px,0) rotate(${a}deg) scaleX(${s})`; gecici(ekle('kesik', 'opacity:0'), [{ transform: t(0), opacity: 1 }, { transform: t(1), opacity: 1, offset: .4 }, { transform: t(1.1), opacity: 0 }], { duration: 300, delay: i * 70, easing: 'ease-out' }); });
  }
  // Kart elden ya da rakipten kalkar, dönerek ekrana yaklaşır, sonra masaya çakılır.
  async function firlat(d, bas, hedefEl, o) {
    const h = orta(hedefEl), mx = innerWidth / 2, my = innerHeight * .44, s = h.w / W, buyuk = o.bedel >= 5;
    const yon = o.rakip ? -1 : 1, son = 720 * yon;
    const tepe = { x: mx, y: my, s: Math.min(1.5, innerWidth / W * .68), rx: -8 * yon, ry: son, rz: 0 };
    d.style.zIndex = 3; SES.cal('firlat', .8);
    if (o.kisa) { tepe.x = o.kisa.x; tepe.y = o.kisa.y; tepe.s = o.kisa.s; }
    if (!o.kisa) await oyn(d, [{ transform: poz({ rx: 0, ry: 0, rz: 0, ...bas }) }, { transform: poz(tepe) }], { duration: buyuk ? 680 : 540, easing: 'cubic-bezier(.2,.75,.3,1)' });
    if (buyuk && !o.kisa) { parla(mx, my, o.renk, 2.4, 480); isin(mx, my, o.renk); }
    const geri = { ...tepe, y: my - 14 * yon, s: tepe.s * 1.1, rx: 24, rz: -5 };
    await oyn(d, [{ transform: poz(tepe) }, { transform: poz(geri) }], { duration: buyuk ? 260 : 130, easing: 'ease-out' });
    await oyn(d, [{ transform: poz(geri) }, { transform: poz({ x: h.x, y: h.y, s, ry: son }) }], { duration: 150, easing: 'cubic-bezier(.7,0,1,.7)' });
    d.remove();
    const g = 4 + o.bedel * 1.6;
    SES.cal(buyuk ? 'agir' : 'carp', Math.min(1, .6 + o.bedel * .08)); sars(g); parla(h.x, h.y, '#fff3c9', .8 + o.bedel * .12); halka(h.x, h.y, o.renk, 1.2 + o.bedel * .2); halka(h.x, h.y, '#fff', 1 + o.bedel * .15, 360, 70);
    sac(h.x, h.y, o.soy, 8 + o.bedel * 2, 70 + o.bedel * 12);
  }
  async function kay(el, bas, sure = 320) { // öğeyi eski konumundan yenisine kaydırır
    const n = orta(el), k = bas.w / n.w, t = (a, b, s) => `translate3d(${a}px,${b}px,0) scale(${s})`;
    await oyn(el, [{ transform: t(bas.x - n.x, bas.y - n.y, k), zIndex: 2 }, { transform: t((bas.x - n.x) / 2, (bas.y - n.y) / 2, Math.max(k, 1) * 1.2), zIndex: 2, offset: .55 }, { transform: t(0, 0, 1), zIndex: 2 }], { duration: sure, easing: 'ease-in-out', fill: 'none' });
  }
  function mermi(a, b, renk, sure = 260, boy = 1) {
    SES.cal('mermi', .4); const c = isikTopu(renk, .16, 1), mx = (a.x + b.x) / 2 + rast(-40, 40), my = (a.y + b.y) / 2;
    parcacik(sure, 0, k => { const p = k * k, i = p < .5, t = i ? p * 2 : p * 2 - 1, f = i ? a : { x: mx, y: my }, h = i ? { x: mx, y: my } : b, s = 34 * (i ? .3 + (1.3 * boy - .3) * t : boy * (1.3 - .5 * t)); tx.globalAlpha = 1; tx.setTransform(1, 0, 0, 1, f.x + (h.x - f.x) * t, f.y + (h.y - f.y) * t); tx.drawImage(c, -s / 2, -s / 2, s, s); });
    return bekle(sure);
  }
  // Sıra el değiştirince alev duvarı masayı boydan boya geçer.
  async function alev(yukari, yazi) {
    const dil = (n, h, f, k) => { let d = `M0 100`; for (let i = 0; i < n; i++) { const x = i * 400 / n, w = 400 / n, t = 100 - h * (.65 + .35 * Math.abs(Math.sin(i * 2.3 + k))); d += `Q${x + w * .1} ${t + 30} ${x + w * .55} ${t}Q${x + w * .6} ${t + 34} ${x + w} 88`; } return `<svg viewBox="0 0 400 100" preserveAspectRatio="none" style="animation-delay:-${k * .13}s"><path d="${d}L400 100z" fill="${f}"/></svg>`; };
    const H2 = innerHeight, d = ekle('alevd', '', dil(7, 96, '#d8321f', 0) + dil(9, 74, '#ff7a2c', 1) + dil(11, 50, '#ffd45c', 2)), b = H2 * .42;
    const t = y => `translate3d(0,${y}px,0) scaleY(${yukari ? 1 : -1})`, a = ekle('afis ates', '', yazi), ta = (x, s) => `translate3d(${x}px,0,0) scale(${s})`;
    SES.cal('alev', .8); sars(6); for (let i = 0; i < 12; i++) setTimeout(() => sac(rast(20, innerWidth - 20), yukari ? H2 * (1 - i / 12) : H2 * i / 12, 'bakir', 2, 60), i * 55);
    gecici(a, [{ transform: ta(0, .4), opacity: 0 }, { transform: ta(0, 1.15), opacity: 1, offset: .25 }, { transform: ta(0, 1), opacity: 1, offset: .75 }, { transform: ta(0, 1.3), opacity: 0 }], { duration: 950 });
    await gecici(d, [{ transform: t(yukari ? H2 : -b) }, { transform: t(yukari ? -b : H2) }], { duration: 820, easing: 'cubic-bezier(.4,.1,.6,.9)' });
  }
  async function afis(yazi) {
    const d = ekle('afis', '', yazi), t = x => `translate3d(${x}%,0,0)`;
    await gecici(d, [{ transform: t(-100), opacity: 0 }, { transform: t(0), opacity: 1, offset: .25 }, { transform: t(0), opacity: 1, offset: .75 }, { transform: t(100), opacity: 0 }], { duration: 800, easing: 'ease-out' });
  }
  g.FX = { W, H, bekle, oyn, orta, poz, ucan, sac, halka, parla, isin, sars, sayi, kesik, firlat, kay, mermi, afis, alev };
})(this);
