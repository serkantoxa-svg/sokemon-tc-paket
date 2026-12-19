// Ultra Mega kartların oluşum hikâyeleri (üç sahne) ve paketten çıkış sahneleri.
(function (g) {
  // id: [mekân, olay, 1. sahne, 2. sahne, 3. sahne]
  const HIKAYE = {
    evren: ['magara', 'alev', 'Dünya henüz gençken, yerin en dibinde tek bir yumurta vardı.', 'Bin yıl boyunca dağların ateşini içti. Kabuğu çatladığında gök kızıla döndü.', 'Evren uyandı. Göğün çarkını döndüren ejder, artık senin çağrını bekliyor.'],
    simurg: ['dag', 'yildiz', 'Kaf Dağı\'nın ardında, kimsenin ulaşamadığı bir ağaçta yaşardı.', 'Her bin yılda bir yuvasını yıldız ateşiyle tutuşturdu ve kül oldu.', 'Küller her seferinde kanat açtı. Simurg ölümü bir uyku sayar.'],
    erlik: ['magara', 'kan', 'Göğün kapısından kovuldu ve yerin yedi kat altına indi.', 'Orada demirden bir saray kurdu. Adı anılan her ruh, kapısında diz çöktü.', 'Erlik Han hükmünü bir kez verir. İkinciye gerek kalmaz.'],
    sahmeran: ['magara', 'zehir', 'Bir kuyunun dibinde, yılanların bahçesinde hüküm sürüyordu.', 'Güvendiği tek insan yerini söyledi. İhanet, bilgeliğini zehre çevirdi.', 'Şahmeran affetmeyi unuttu. Uzaktan bakışı bile yavaş yavaş öldürür.'],
    baykare: ['dag', 'yildiz', 'Şehrin ışıkları sönünce sokaklarda kare kafalı bir gölge belirirdi.', 'Kimse onu koşarken görmedi. Yalnızca kibar bir selam ve uzakta çalan bir telefon.', 'Bay Kare tek bir arama yapar. Gerisini ajanları halleder.'],
    sonsuzel: ['dag', 'yildiz', 'Gökyüzünden beş taş düştü. Her biri başka bir renkte yanıyordu.', 'Bir demirci onları tek bir eldivenin üstüne dizdi. O gece bütün ocaklar kendiliğinden tutuştu.', 'Eldiveni takan, beş taşın gücünü birden kullanır. Ama taşlar sahibini kendileri seçer.'],
    tepegoz: ['dag', 'yildirim', 'Bir çoban, peri pınarının başında parlayan bir yığın buldu.', 'Yığına vurdukça büyüdü. Gök yarıldı, içinden tek gözlü bir dev çıktı.', 'Tepegöz\'e ne kılıç işler ne kalkan dayanır. O yalnızca ezer.']
  };
  // ---------- mekânlar: gökyüzü renkleri, uzak ve yakın siluet, ışık rengi ----------
  const M = {
    dag: ['#0b1030', '#5a3a78', 'M0 430L60 330 110 390 180 270 240 380 300 310 360 400V640H0z', 'M0 530L70 470 150 520 230 460 310 510 360 480V640H0z', '#c8b4ff'],
    magara: ['#2a1440', '#1a5a5a', 'M0 0H360V640H0zM40 640Q20 300 110 170 180 90 250 170 340 300 320 640z', 'M0 0H360V60L330 130 310 70 270 180 240 80 190 140 150 70 110 190 80 80 40 150 0 60zM0 560H360V640H0z', '#b4ffd8']
  };
  const RENK = { alev: '#ff7a1e', kan: '#ff2a4a', zehir: '#9be83a', yildirim: '#d8ecff', yildiz: '#fff0b4' };
  const oyn = (el, kf, o) => { const a = el.animate(kf, { fill: 'both', ...o }); return a.finished.catch(() => { }); };
  const bekle = ms => new Promise(r => setTimeout(r, ms)), rs = (a, b) => a + Math.random() * (b - a);
  const ekle = (k, c, st = '', ic = '') => { const e = document.createElement('div'); e.className = c; e.style.cssText = st; e.innerHTML = ic; k.append(e); return e; };
  const svg = id => resim(id, 1, true);
  const W = () => innerWidth, Y = () => innerHeight;

  // ---------- olaylar: nesnenin başına gelen şey ----------
  // Parçacıklar tuvale çizilir: CSS geçişi bir kez resme dönüşür, hareket anahtar karelerden okunur.
  const bellek = {}, tuvaller = new WeakMap();
  function leke(renk, uzun, sivri) {
    const ad = renk + uzun + sivri; if (bellek[ad]) return bellek[ad]; const c = document.createElement('canvas'), w = 64, h = c.height = Math.min(512, Math.round(w * uzun)); c.width = w; const x = c.getContext('2d');
    const m = /^(radial|linear)-gradient\((?:circle(?: at (\d+)% (\d+)%)?,|(\d+)deg,)?(.*)\)$/.exec(renk); x.beginPath(); if (sivri) { x.moveTo(w, 0); x.quadraticCurveTo(w, h, 0, h); x.quadraticCurveTo(0, 0, w, 0); } else x.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 7);
    if (m) { const dz = m[5].split(','), px = (m[2] ? m[2] / 100 : .5) * w, py = (m[3] ? m[3] / 100 : .5) * h, g2 = m[1] === 'radial' ? x.createRadialGradient(px, py, 0, px, py, w * (m[2] ? .95 : .707)) : m[4] ? x.createLinearGradient(0, 0, w, h) : x.createLinearGradient(0, 0, 0, h);
      dz.forEach((d, i) => { const [r, o] = d.trim().split(' '); g2.addColorStop(o ? parseFloat(o) / (o.includes('%') ? 100 : 1) : i / (dz.length - 1), r === 'transparent' ? dz[i - 1].trim().split(' ')[0].slice(0, 7) + '00' : r); }); x.fillStyle = g2; } else x.fillStyle = renk;
    x.fill(); return bellek[ad] = c;
  }
  function tuval(k) {
    if (tuvaller.has(k)) return tuvaller.get(k); const c = document.createElement('canvas'); c.className = 'hcan'; c.width = W(); c.height = Y(); k.append(c); const x = c.getContext('2d'), l = []; tuvaller.set(k, l);
    const kare = t => {
      if (!c.isConnected) return; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
      for (const p of l) {
        let n = (t - p.t0) / p.sure; if (n < 0) continue; if (n >= 1) { if (p.tek) continue; n %= 1; } n = p.egri(n); const al = z => { let i = 1; while (i < z.length - 1 && z[i][0] < n) i++; const [a, u] = z[i - 1], [b, v] = z[i] || z[0], q = b > a ? Math.min(1, Math.max(0, (n - a) / (b - a))) : 1; return u.map((y, j) => y + (v[j] - y) * q); };
        const [o] = al(p.op); if (o <= .01) continue; const [tx, ty, s, r] = al(p.tr), a = r * Math.PI / 180; x.globalAlpha = Math.min(1, o); x.setTransform(Math.cos(a) * s, Math.sin(a) * s, -Math.sin(a) * s, Math.cos(a) * s, tx + p.w / 2, ty + p.h / 2); x.drawImage(p.res, -p.w / 2, -p.h / 2, p.w, p.h);
      }
      requestAnimationFrame(kare);
    }; requestAnimationFrame(kare); return l;
  }
  const EGRI = { linear: n => n, 'ease-in': n => n * n, 'ease-out': n => 1 - (1 - n) * (1 - n) };
  function parca(k, n, boy, renk, kf, sure, o = {}) {
    const l = tuval(k), res = leke(renk, o.uzun || 1, !!o.st);
    for (let i = 0; i < n; i++) {
      const w = rs(boy * .5, boy), f = kf(i), of = f.map((x, j) => x.offset ?? j / (f.length - 1)), sec = (ad, fn) => f.map((x, j) => x[ad] === undefined ? 0 : [of[j], fn(x[ad])]).filter(Boolean), op = sec('opacity', v => [v]);
      l.push({ res, w, h: w * (o.uzun || 1), t0: performance.now() + rs(0, o.yay || 1600), sure: rs(sure * .7, sure * 1.3), tek: !!o.tek, egri: EGRI[o.e || 'linear'] || EGRI.linear, op: op.length ? op : [[0, [1]]], tr: sec('transform', s => s.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?(?=px|\)|deg)/g).filter((_, j, a) => a.length === 4 || j !== 2).map(Number)) });
    }
  }
  const T = (x, y, s = 1, r = 0) => `translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`;
  const OLAY = {
    alev(k, cx, cy) { parca(k, 26, 46, 'radial-gradient(circle,#fff0b4 0,#ff8a1e 35%,transparent 70%)', () => { const x = cx + rs(-90, 90); return [{ transform: T(x, cy + 90, .4), opacity: 0 }, { transform: T(x + rs(-20, 20), cy + 10, 1.3), opacity: .95, offset: .4 }, { transform: T(x + rs(-40, 40), cy - 170, .2), opacity: 0 }]; }, 1100); },
    kan(k, cx, cy) { parca(k, 18, 150, 'radial-gradient(circle,#ff2a4a88,transparent 68%)', i => { const a = i * .7; return [{ transform: T(cx + Math.cos(a) * 240 - 60, cy + Math.sin(a) * 240 - 60, 1.2), opacity: 0 }, { opacity: .9, offset: .6 }, { transform: T(cx - 60, cy - 60, .2), opacity: 0 }]; }, 1900); },
    zehir(k, cx, cy) { parca(k, 24, 30, 'radial-gradient(circle at 35% 30%,#f2ffc8 0,#8fe03a 30%,#2c6a14 70%)', () => { const x = cx + rs(-120, 120); return [{ transform: T(x, cy + 130, .2), opacity: 0 }, { transform: T(x + rs(-14, 14), cy + 20, 1), opacity: .9, offset: .5 }, { transform: T(x, cy - 130, 1.5), opacity: 0 }]; }, 1900); },
    yildiz(k, cx, cy) { parca(k, 16, 5, 'linear-gradient(#fff0b400,#fff)', () => { const x = rs(-40, 220); return [{ transform: T(cx + x + 110, cy - 420 + rs(-60, 60), 1, 28), opacity: 1 }, { transform: T(cx + x * .25, cy - 10, 1, 28), opacity: 1, offset: .9 }, { transform: T(cx + x * .25, cy, 3, 28), opacity: 0 }]; }, 900, { uzun: 26, yay: 2200, e: 'ease-in' }); },
    yildirim(k, cx, cy) {
      const fl = ekle(k, 'hflas'); (async () => { for (let i = 0; i < 9 && k.isConnected; i++) {
        let d = 'M0 -420', x = rs(-60, 60); for (let y = -420; y < -10; y += 42) { x = y > -60 ? 0 : x + rs(-30, 30); d += `L${x.toFixed(0)} ${Math.min(0, y + 42)}`; }
        const e = ekle(k, 'hsim', `left:${cx}px;top:${cy}px`, `<svg width="1" height="1" style="overflow:visible"><path d="${d}" fill="none" stroke="#7ab8ff" stroke-width="12" stroke-opacity=".4"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4"/></svg>`);
        oyn(fl, [{ opacity: .75 }, { opacity: 0 }, { opacity: .4 }, { opacity: 0 }], { duration: 380 }); oyn(e, [{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }, { opacity: 0 }], { duration: 420 }).then(() => e.remove()); await bekle(rs(330, 620));
      } })();
    }
  };

  let kok = null, sonra = null;
  const kapat = () => { if (kok) { kok.remove(); SES.sahne(); } kok = null; if (sonra) { const f = sonra; sonra = null; f(); } };
  function mekan(k, ad, yakin) {
    const [u, a, uzak, on, isik] = M[ad], s = (d, f, c) => `<svg class="${c}" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice"><path d="${d}" fill="${f}" fill-rule="evenodd"/></svg>`;
    const kat = ekle(k, 'hkat', `background:radial-gradient(circle at 50% 58%,${isik}55 0,transparent 46%),linear-gradient(${u},${a} 88%)`);
    if (ad !== 'magara') for (let i = 0; i < 24; i++) ekle(kat, 'hyil', `left:${rs(0, 100)}%;top:${rs(0, 45)}%`);
    const b = ekle(kat, 'hkat', '', s(uzak, '#120a1e', '')), c = ekle(kat, 'hkat', '', s(on, '#050309', ''));
    const z = yakin ? [1.25, 1.5] : [1, 1.14], o = { duration: 6500, easing: 'linear' };
    oyn(b, [{ transform: `scale(${z[0]})` }, { transform: `scale(${(z[0] + z[1]) / 2})` }], o); oyn(c, [{ transform: `scale(${z[0] * 1.02})` }, { transform: `scale(${z[1] * 1.06}) translateY(14px)` }], o);
    return isik;
  }
  // Üç sahneli oluşum hikâyesi. Dokunmak sıradaki sahneye geçirir.
  function oynat(id, bitti) {
    kapat(); SES.sahne(id); sonra = bitti || null; const [mk, olay, ...yazi] = HIKAYE[id], k = kok = ekle(document.body, '', ''); k.id = 'hkok';
    k.innerHTML = '<div class="hsahne"></div><div class="hyazi"></div><div class="hnokta"><i></i><i></i><i></i></div><button class="hgec" aria-label="Hikâyeyi kapat">✕</button>';
    const sahne = k.querySelector('.hsahne'), yz = k.querySelector('.hyazi'), nok = k.querySelectorAll('.hnokta i'); let atla = null;
    k.addEventListener('click', e => { if (e.target.closest('.hgec')) { kapat(); return; } if (atla) atla(); });
    const don = ms => Promise.race([bekle(ms), new Promise(r => atla = r)]);
    (async () => {
      for (let n = 0; n < 3; n++) {
        const cx = W() / 2, cy = Y() * .47, b = ekle(sahne, 'hkat'), eski = b.previousElementSibling; nok[n].className = 'dolu';
        oyn(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 650 }).then(() => eski && eski.remove());
        yz.textContent = yazi[n]; oyn(yz, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: 250, easing: 'ease-out' });
        if (n === 0) { // nesne uzakta, siluet olarak durur
          const isik = mekan(b, mk), h = ekle(b, 'hhale', `left:${cx - 110}px;top:${cy - 80}px;width:220px;height:220px;color:${isik}`), o = ekle(b, 'hnesne kara', `left:${cx - 65}px;top:${cy - 22}px;width:130px`, svg(id));
          oyn(h, [{ opacity: .3, transform: 'scale(.8)' }, { opacity: .85, transform: 'scale(1.15)' }], { duration: 2200, direction: 'alternate', iterations: 4, easing: 'ease-in-out' }); oyn(o, [{ transform: 'translateY(18px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1500, delay: 400, easing: 'ease-out' });
          parca(b, 14, 5, isik, () => { const x = rs(0, W()); return [{ transform: T(x, Y() * .75), opacity: 0 }, { opacity: .9, offset: .4 }, { transform: T(x + rs(-40, 40), Y() * .2), opacity: 0 }]; }, 4200, { yay: 3000 });
          await don(5200);
        } else if (n === 1) { // yakına girilir, olay nesneyi dönüştürür
          mekan(b, mk, true); const r = RENK[olay], h = ekle(b, 'hhale', `left:${cx - 170}px;top:${cy - 170}px;width:340px;height:340px;color:${r}`), arka = ekle(b, 'hkat'), o = ekle(b, 'hnesne kara', `left:${cx - 115}px;top:${cy - 92}px;width:230px`, svg(id)), c = ekle(b, 'hnesne', o.style.cssText, svg(id)), on = ekle(b, 'hkat');
          OLAY[olay](olay === 'alev' ? arka : on, cx, cy); oyn(h, [{ opacity: .2, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.2)' }], { duration: 3600, easing: 'ease-in' });
          const sal = Array.from({ length: 27 }, (_, i) => ({ transform: `translate(${(i % 2 ? 1 : -1) * i * .2}px,${i % 3 - 1}px) scale(${1 + i * .004})` })); oyn(o, sal, { duration: 4600 }); oyn(c, sal.map((s, i) => ({ ...s, opacity: i < 9 ? 0 : Math.min(1, (i - 9) / 14) })), { duration: 4600 });
          await don(5200);
        } else { // uyanış
          SES.cal(id);
          const ac = SOY[KART[id].soy].acik, f = ekle(b, 'hflas', 'background:#fff'); b.style.background = `radial-gradient(circle at 50% 46%,${SOY[KART[id].soy].renk} 0,#1a0c26 45%,#050309 85%)`;
          const is = ekle(b, 'hisin', `left:${cx - 420}px;top:${cy - 420}px;color:${ac}`); oyn(is, [{ transform: 'scale(.3) rotate(0deg)', opacity: 0 }, { transform: 'scale(1) rotate(20deg)', opacity: .8, offset: .15 }, { transform: 'scale(1.1) rotate(80deg)', opacity: .7 }], { duration: 9000 });
          ekle(b, 'hhale', `left:${cx - 190}px;top:${cy - 190}px;width:380px;height:380px;color:${ac}`); const w = Math.min(320, W() * .86), o = ekle(b, 'hnesne', `left:${cx - w / 2}px;top:${cy - w * .42}px;width:${w}px`, svg(id));
          oyn(f, [{ opacity: 1 }, { opacity: 0 }], { duration: 800 }); oyn(o, [{ transform: 'scale(.35)', opacity: 0 }, { transform: 'scale(1.16)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { duration: 750, easing: 'ease-out' }).then(() => oyn(o, [{ transform: 'none' }, { transform: 'translateY(-8px) scale(1.03)' }], { duration: 1500, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' }));
          const t = ekle(b, 'hbaslik', `color:${ac}`, adi(id)); oyn(t, [{ opacity: 0, letterSpacing: '.5em' }, { opacity: 1, letterSpacing: '.04em' }], { duration: 1100, delay: 350, easing: 'ease-out' });
          parca(b, 20, 7, ac, i => { const a = i * .9; return [{ transform: T(cx, cy), opacity: 1 }, { transform: T(cx + Math.cos(a) * 260, cy + Math.sin(a) * 260, .3), opacity: 0 }]; }, 2200, { e: 'ease-out' });
          await don(7000);
        }
        atla = null; if (kok !== k) return;
      }
      kapat();
    })();
  }

  // ---------- Ultra Mega kartların paketten çıkışı: her birinin kendi sahnesi ----------
  const GIRIS = {
    async evren(a, o) { // ateş denizinden yükselir, kükrer
      a.olay('alev', a.arka, a.cx, a.cy + 190); a.olay('alev', a.arka, a.cx - 110, a.cy + 220); a.olay('alev', a.arka, a.cx + 110, a.cy + 220); a.sars(1400, 5);
      await oyn(o, [{ transform: 'translateY(420px) scale(.6)', opacity: 1 }, { transform: 'translateY(-30px) scale(1.1)', opacity: 1 }], { duration: 1500, easing: 'cubic-bezier(.2,.8,.3,1)' }); a.sars(900, 16); a.halka('#ff7a1e', 4);
      await oyn(o, [{ transform: 'translateY(-30px) scale(1.1)' }, { transform: 'translateY(0) scale(1.7,1.55)' }, { transform: 'translateY(0) scale(1.6,1.7)' }, { transform: 'translateY(0) scale(1.75,1.6)' }, { transform: 'none' }], { duration: 1300 });
    },
    async simurg(a, o) { // küller toplanır, ışık yumurtası çatlar
      const y = ekle(a.k, 'hhale', `left:${a.cx - 90}px;top:${a.cy - 110}px;width:180px;height:220px;color:#ffb638`); o.style.opacity = 0;
      parca(a.k, 40, 9, '#cfc4b8', i => [{ transform: T(a.cx + Math.cos(i) * 260, a.cy + Math.sin(i * 1.7) * 330), opacity: 0 }, { opacity: 1, offset: .5 }, { transform: T(a.cx, a.cy, .3), opacity: 0 }], 1100, { yay: 700, tek: true, e: 'ease-in' });
      await oyn(y, [{ transform: 'scale(.1)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .6 }, { transform: 'scale(.92) rotate(5deg)' }, { transform: 'scale(1.06) rotate(-5deg)' }, { transform: 'scale(1.1)' }], { duration: 1700 }); y.remove(); a.flas('#d8f8ff'); a.halka('#8ff0ff', 5); a.sars(500, 10);
      parca(a.k, 26, 16, 'linear-gradient(#8ff0ff,#1c659a)', i => [{ transform: T(a.cx, a.cy, 1, i * 14), opacity: 1 }, { transform: T(a.cx + Math.cos(i) * 300, a.cy + Math.sin(i) * 300, .7, i * 60), opacity: 0 }], 1500, { yay: 60, tek: true, uzun: 2.4, st: 'border-radius:100% 0;', e: 'ease-out' });
      await oyn(o, [{ transform: 'scale(.1,.2)', opacity: 1 }, { transform: 'translateY(-60px) scale(1.5)', opacity: 1, offset: .4 }, { transform: 'translateY(-30px) scale(1.3,1.45)', offset: .6 }, { transform: 'translateY(-44px) scale(1.48,1.3)', offset: .8 }, { transform: 'none', opacity: 1 }], { duration: 1500, easing: 'ease-out' });
    },
    async erlik(a, o) { // karanlıkta önce gözleri, sonra üç kızıl biçme
      o.classList.add('kara'); a.olay('kan', a.arka, a.cx, a.cy); await oyn(o, [{ transform: 'scale(.9)', opacity: 0 }, { transform: 'scale(1.25)', opacity: 1 }], { duration: 1300 });
      for (const r of [-38, 34, -4]) { const c = ekle(a.k, 'hkes', `left:${a.cx - 260}px;top:${a.cy}px`); oyn(c, [{ transform: `rotate(${r}deg) scaleX(0)`, opacity: 1 }, { transform: `rotate(${r}deg) scaleX(1)`, opacity: 1, offset: .4 }, { transform: `rotate(${r}deg) scale(1,0)`, opacity: 0 }], { duration: 420 }).then(() => c.remove()); a.flas('#ff2a4a', .5); a.sars(260, 14); await bekle(330); }
      o.classList.remove('kara'); a.flas('#fff'); a.halka('#ff3a6a', 5); await oyn(o, [{ transform: 'scale(1.8)' }, { transform: 'scale(1.5)', offset: .6 }, { transform: 'none' }], { duration: 1200, easing: 'ease-out' });
    },
    async sahmeran(a, o) { // pullar sarmal çizip bedenini örer
      o.style.opacity = 0; parca(a.k, 46, 22, 'linear-gradient(135deg,#7de8d8,#115a66)', i => [0, 1, 2, 3, 4].map(j => ({ transform: T(a.cx + Math.cos(i * .4 + j * 1.5) * (260 - j * 62), a.cy + Math.sin(i * .4 + j * 1.5) * (260 - j * 62), 1.2 - j * .15, i * 23 + j * 86), opacity: [0, 1, 1, 1, 0][j] })), 1900, { yay: 800, tek: true, st: 'border-radius:80% 8%;' });
      await bekle(1700); a.olay('zehir', a.arka, a.cx, a.cy + 60); a.flas('#9be83a'); a.halka('#9be83a', 4); a.sars(400, 8); o.style.opacity = '';
      await oyn(o, [{ transform: 'rotate(-200deg) scale(.1)', opacity: 0 }, { transform: 'rotate(14deg) scale(1.45)', opacity: 1, offset: .45 }, { transform: 'translateX(-26px) rotate(-9deg) scale(1.4)', offset: .65 }, { transform: 'translateX(20px) rotate(6deg) scale(1.3)', offset: .82 }, { transform: 'none', opacity: 1 }], { duration: 1900, easing: 'ease-out' });
    },
    async baykare(a, o) { // karanlıkta telefon çalar, spot ışığı yanar, ajanlar iki yandan belirir, şapka çıkarıp selam verir
      o.style.opacity = 0; await bekle(450);
      const spot = ekle(a.k, 'hhale', `left:${a.cx - 120}px;top:${a.cy - 150}px;width:240px;height:300px;color:#fff6d0`);
      await oyn(spot, [{ opacity: 0, transform: 'scaleX(.15)' }, { opacity: .9, transform: 'none' }], { duration: 450 });
      o.style.opacity = ''; await oyn(o, [{ transform: 'translateY(40px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, easing: 'ease-out' });
      const aj = [-1, 1].map(s => [ekle(a.k, 'hajan', `left:${a.cx + s * 125 - 55}px;top:${a.cy - 20}px`, '<img src="r-n-ajan.webp" alt="">'), s]);
      await Promise.all(aj.map(([e, s]) => oyn(e, [{ transform: `translateX(${s * 220}px)`, opacity: 0 }, { transform: s > 0 ? 'scaleX(-1)' : 'none', opacity: 1 }], { duration: 600, easing: 'ease-out' })));
      a.flas('#fff', .6); a.halka('#b060ff', 4); a.sars(400, 8);
      await oyn(o, [{ transform: 'none' }, { transform: 'rotate(-6deg) scale(1.05,.96)', offset: .45 }, { transform: 'none' }], { duration: 900 });
      // Bay Kare seninle konuşur: kartlar arasında bunu yapan tek karakter
      const ad = (() => { try { return JSON.parse(localStorage.getItem('tilsim1')).ad; } catch (e) { return ''; } })() || 'yolcu', bas = a.k.querySelector('.hbaslik');
      if (bas) oyn(bas, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
      const bal = ekle(a.k, 'hbalon', `left:${a.cx}px;top:${a.cy - 150}px`);
      const soyle = async (t, ms = 1600) => { bal.textContent = t; SES.cal('tik', .5); await oyn(bal, [{ transform: 'translate(-50%,-100%) scale(.5)', opacity: 0 }, { transform: 'translate(-50%,-100%) scale(1)', opacity: 1 }], { duration: 220, easing: 'ease-out', fill: 'forwards' }); await bekle(ms); };
      const sec = l => new Promise(r => { const kt = ekle(a.k, 'hsec'); l.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; b.addEventListener('pointerdown', e => e.stopPropagation()); b.addEventListener('click', e => { e.stopPropagation(); SES.cal('tik'); kt.remove(); r(i); }); kt.append(b); }); oyn(kt, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 260 }); });
      const egil = () => Promise.all(aj.map(([e, s]) => { const y = s > 0 ? 'scaleX(-1) ' : ''; return oyn(e, [{ transform: y || 'none' }, { transform: y + 'translateY(8px) scaleY(.9)' }, { transform: y || 'none' }], { duration: 500 }); }));
      await soyle(`İyi akşamlar, ${ad}.`, 1300);
      await soyle('Beni paketten çıkaran sen misin?', 200);
      const c1 = await sec(['Evet, benim!', 'Sen de kimsin?']);
      await soyle(c1 ? 'Adım Kare. Bay Kare. Bunlar da ajanlarım.' : 'Ne güzel. Uzun zamandır bir patron bekliyordum.', 1900);
      await soyle('Beni öne koyarsan şapkamla selam veririm. Arkaya koyarsan gizli elim iş görür.', 2700);
      await soyle('Anlaştık mı?', 200);
      const c2 = await sec(['Anlaştık!', 'Biraz düşüneyim.']);
      if (c2) await soyle('Acele yok. Ama telefonum hep açık.', 1900);
      else { await soyle(`Mükemmel. Çocuklar, yeni patronumuz ${ad}.`, 400); await egil(); await bekle(900); }
      await oyn(bal, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }); bal.remove();
    },
    async tepegoz(a, o) { // karanlıkta dev bir göz açılır, sonra yer sarsılır
      o.style.opacity = 0; const u = Math.min(340, W() * .94), gz = ekle(a.k, 'hgoz', `left:${a.cx - u / 2}px;top:${a.cy - u * .3}px;width:${u}px;height:${u * .6}px`, '<i></i>'), b = gz.firstChild;
      await oyn(gz, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(.35)', offset: .3 }, { transform: 'scaleY(.05)', offset: .45 }, { transform: 'scaleY(1)' }], { duration: 1300 }); await oyn(b, [{ transform: 'none' }, { transform: 'translateX(-70px)' }, { transform: 'translateX(70px)' }, { transform: 'scale(1.3)' }], { duration: 1100, easing: 'ease-in-out' });
      oyn(gz, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.18)', opacity: 0 }], { duration: 420, easing: 'ease-in' }).then(() => gz.remove()); await bekle(320); o.style.opacity = ''; a.flas('#d4ff6a', .7); a.olay('yildirim', a.arka, a.cx, a.cy);
      for (const s of [.7, 1.05, 1.5]) { a.sars(300, 8 + s * 8); a.halka('#9be83a', 2 + s * 2); await oyn(o, [{ transform: `scale(${s * .92}) translateY(-34px)`, opacity: 1 }, { transform: `scale(${s * 1.06},${s * .92})`, opacity: 1, offset: .6 }, { transform: `scale(${s})`, opacity: 1 }], { duration: 400, easing: 'ease-in' }); } await oyn(o, [{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 320 });
    }
  };
  async function giris(id) { SES.sahne(id); setTimeout(() => SES.cal(id), 650);
    const eski = document.getElementById('hg'); if (eski) eski.remove(); const k = ekle(document.body, ''); k.id = 'hg'; let bitir; const atla = new Promise(r => bitir = r), ac = SOY[KART[id].soy].acik, cx = W() / 2, cy = Y() * .43, w = Math.min(290, W() * .8);
    setTimeout(() => k.addEventListener('pointerdown', bitir), 900); await oyn(k, [{ opacity: 0 }, { opacity: 1 }], { duration: 380 });
    const yz = ekle(k, 'hbaslik', 'top:12%;color:#fff0b4;font-size:26px', 'Ultra Mega'); oyn(yz, [{ opacity: 0, letterSpacing: '.8em' }, { opacity: 1, letterSpacing: '.2em' }], { duration: 1500 });
    const arka = ekle(k, 'hkat'), o = ekle(k, 'hnesne', `left:${cx - w / 2}px;top:${cy - w * .42}px;width:${w}px`, svg(id));
    const a = { k, arka, cx, cy, olay: (t, kt, x, y) => OLAY[t](kt, x, y), sars: (ms, g) => k.animate(Array.from({ length: 12 }, (_, i) => ({ transform: `translate(${rs(-g, g) * (1 - i / 12)}px,${rs(-g, g) * (1 - i / 12)}px)` })), { duration: ms }), flas: (c, op = 1) => { const f = ekle(k, 'hflas', `background:${c}`); oyn(f, [{ opacity: op }, { opacity: 0 }], { duration: 600 }).then(() => f.remove()); },
      halka: (c, s) => { const h = ekle(k, 'hhalka', `left:${cx - 60}px;top:${cy - 60}px;color:${c}`); oyn(h, [{ transform: 'scale(.2)', opacity: 1 }, { transform: `scale(${s})`, opacity: 0 }], { duration: 800, easing: 'ease-out' }).then(() => h.remove()); } };
    await Promise.race([atla, (async () => { await GIRIS[id](a, o); const t = ekle(k, 'hbaslik', `color:${ac};top:72%;font-size:46px`, adi(id)); a.halka(ac, 5); await oyn(t, [{ transform: 'scale(2.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'ease-in' }); a.sars(300, 8); await bekle(950); })()]);
    await oyn(k, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 }); k.remove();
  }
  g.HIKAYE = { oynat, giris, kapat, HEPSI: HIKAYE, get acik() { return !!kok; } };
})(this);
