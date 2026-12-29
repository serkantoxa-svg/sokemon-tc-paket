// 3 boyutlu dövüş sahnesi: masa yatar, tılsım feneri atılır, kartlar hologram olarak ayağa kalkar.
// Derinlik, aynı çizimin arka arkaya dizilmiş katmanlarıyla verilir; yalnızca CSS 3D kullanır.
(function (g) {
  const { bekle, orta } = FX;
  let hiz = 1, kok = null;
  const svgUrl = ic => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160" viewBox="0 0 100 80">${ic}</svg>`);
  const doku = id => [`r-k-${id}.webp`, `r-s-${id}.webp`], nes = ad => `r-n-${ad}.webp`; // kartın resmi ve kenar katmanları için tek renk gölgesi
  const oyn = (el, kf, ms, o = {}) => { const a = el.animate(kf, { duration: ms, fill: 'forwards', ...o }); a.playbackRate = hiz; return Promise.race([a.finished.catch(() => { }), bekle(ms * 1.3 + 300)]); };
  const dur = ms => bekle(ms / hiz);

  async function oyna(o) {
    const meydan = document.getElementById('meydan'), r = meydan.getBoundingClientRect(), W = r.width, H = r.height;
    const p = o.p || 0, ben = orta(document.getElementById('y00')), o2 = orta(document.getElementById('y10')), cx = ben.x - r.left;
    const alt = ben.y - r.top + 34, ustu = o2.y - r.top - 34, Ay = p ? ustu : alt, Dy = p ? alt : ustu, bak = p ? -20 : 20, F = 52; // F: sahnenin yan dönüş açısı
    hiz = g.HIZ || 1; temizle(); SES.cal('holo');
    kok = document.createElement('div'); kok.id = 'uc3';
    kok.innerHTML = `<div class="gok"><i class="ufuk" style="background-image:url(r-y-${KART[o.a].soy}.webp)"></i></div><div class="kamera"><div class="dunya" style="left:${r.left}px;top:${r.top}px;width:${W}px;height:${H}px"><div class="zemin"></div></div></div><div class="flas"></div><div class="kunye"></div><div class="gec">Hızlandırmak için dokun</div>`;
    const dunya = kok.querySelector('.dunya'), kat = kok.querySelector('.zemin'), kopya = meydan.cloneNode(true);
    kopya.removeAttribute('id'); kopya.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); kat.append(kopya);
    document.body.append(kok);
    const hizli = () => { hiz = 5; if (kok) kok.getAnimations({ subtree: true }).forEach(a => a.playbackRate = 5); };
    setTimeout(() => document.addEventListener('pointerdown', hizli), 300);
    const kam = (p, f, s, y = 0) => ({ transform: `translate3d(0,${y}px,0) perspective(900px) rotateX(${p}deg) rotateZ(${f}deg) scale3d(${s},${s},${s})` });

    // Ayakta duran cisim. Durum: t (0 saldıran, 1 savunan), x yana, z yükseklik, don dikey eksende, yat yüzünde dönüş
    function cisim(w, h, yuz, katman, bak) {
      const el = document.createElement('div'); el.className = katman ? 'cisim gen' : 'cisim'; el.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h}px`;
      (katman ? [-7, -2.5, 2] : []).forEach(z => { const i = new Image(); i.src = katman; i.style.transform = `translateZ(${z}px)`; el.append(i); });
      const i = new Image(); i.src = yuz; i.style.transform = `translateZ(${katman ? 6 : 0}px)`; el.append(i);
      if (katman) { // gerçek hologram: alttan yükselen ışık konisi, tarama çizgileri, ara ara titreme
        i.className = 'yuz'; const ko = document.createElement('i'); ko.className = 'koni'; ko.style.transform = 'translateZ(-9px)'; el.prepend(ko);
        const ta = document.createElement('i'); ta.className = 'tara'; ta.style.cssText = `transform:translateZ(7px);-webkit-mask-image:url(${yuz});mask-image:url(${yuz})`; el.append(ta);
      }
      dunya.append(el);
      const c = { el, w, h, bak, d: null, yuz };
      if (katman) golge(c);
      return c;
    }
    const tr = (c, k) => `translate3d(${cx + k.x}px,${Ay + (Dy - Ay) * k.t}px,${k.z}px) rotateZ(${-F + c.bak}deg) rotateX(-90deg) rotateY(${k.don}deg) translateY(${-c.h / 2}px) rotateZ(${k.yat}deg) translateY(${c.h / 2}px) scale3d(${k.sx},${k.sy},1)`;
    const tam = (c, k) => ({ t: c.t0 || 0, x: 0, z: 0, don: 0, yat: 0, sx: 1, sy: 1, ...k });
    const koy = (c, k) => { c.d = tam(c, k); c.el.style.transform = tr(c, c.d); if (c.gol) { const g = gtr(c, c.d); c.gol.style.transform = g.transform; c.gol.style.opacity = g.opacity; } return c; };
    function git(c, kf, ms, e = 'ease-in-out') {
      const l = [c.d, ...kf.map(k => tam(c, k))]; c.d = l[l.length - 1];
      const ofs = i => kf[i - 1] && kf[i - 1].at ? { offset: kf[i - 1].at } : {}, kare = l.map((k, i) => ({ transform: tr(c, k), ...ofs(i) }));
      if (c.gol) oyn(c.gol, l.map((k, i) => ({ ...gtr(c, k), ...ofs(i) })), ms, { easing: e });
      if (c.iz && hiz === 1 && ms <= 340) { // hızlı hareket iz bırakır
        let yol = 0; for (let i = 1; i < l.length; i++) yol += Math.hypot(l[i].x - l[i - 1].x, (l[i].t - l[i - 1].t) * (Dy - Ay), l[i].z - l[i - 1].z);
        if (yol / ms > .45) iz(c, kare, ms, e);
      }
      return oyn(c.el, kare, ms, { easing: e });
    }
    // Yerdeki gölge: kart yükseldikçe küçülür ve solar
    const gtr = (c, k) => { const y = Math.max(0, k.z), b = Math.min(1, Math.max(0, (k.sx + k.sy) / 2)); return { transform: `translate3d(${cx + k.x}px,${Ay + (Dy - Ay) * k.t}px,.8px) scale(${(Math.max(.3, 1 - y / 240) * b).toFixed(3)})`, opacity: +(Math.max(.1, .8 - y / 260) * Math.min(1, Math.max(0, k.sy) * 2)).toFixed(3) }; };
    function golge(c, f = 1) {
      const g = document.createElement('i'), z = c.w * .8 * f; g.className = 'golge'; g.style.cssText = `width:${z}px;height:${z}px;left:${-z / 2}px;top:${-z / 2}px`; dunya.append(g); c.gol = g;
      const r = c.el.remove.bind(c.el); c.el.remove = () => { r(); g.remove(); }; return c;
    }
    function iz(c, kare, ms, e) { // arkasında silikleşen iki hayalet
      [[40, .42], [85, .2]].forEach(([gec, op]) => {
        const g = document.createElement('div'); g.className = 'cisim gen iz'; g.style.cssText = c.el.style.cssText; const i = new Image(); i.src = c.yuz; g.append(i); dunya.append(g);
        const a = g.animate(kare.map((f, j) => ({ ...f, opacity: j === kare.length - 1 ? 0 : op })), { duration: ms, delay: gec, easing: e, fill: 'both' }); a.playbackRate = hiz;
        const sil = () => g.remove(); a.finished.then(sil, sil); setTimeout(sil, ms + gec + 700);
      });
    }
    const durak = ms => { // vuruş anında kısa donma
      if (hiz > 1 || !kok) return; const an = kok.getAnimations({ subtree: true }).filter(a => a.playState === 'running'); an.forEach(a => a.pause());
      setTimeout(() => an.forEach(a => { try { if (a.playState === 'paused') a.play(); } catch (e) { } }), ms);
    };
    const sok = (c, renk, buy = 1, ms = 480) => { // yerde yayılan şok dalgası
      if (!kok) return; const e = document.createElement('i'), z = c.w * 1.1, p = `translate3d(${cx + c.d.x}px,${Ay + (Dy - Ay) * c.d.t}px,2px)`; e.className = 'sok'; e.style.cssText = `width:${z}px;height:${z}px;left:${-z / 2}px;top:${-z / 2}px;--c:${renk}`; dunya.append(e);
      oyn(e, [{ transform: p + ' scale(.2)', opacity: 1 }, { transform: p + ` scale(${buy * 1.6})`, opacity: 0 }], ms, { easing: 'cubic-bezier(.2,.7,.3,1)' }).then(() => e.remove());
    };
    const flas = (renk = '#fff', op = .5, ms = 200) => { if (!kok) return; const f = kok.querySelector('.flas'); f.style.background = `radial-gradient(circle at 50% 40%,${renk},${renk}55 45%,transparent 80%)`; oyn(f, [{ opacity: op }, { opacity: 0 }], ms); };
    const buyuSvg = r => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${r}"><circle cx="50" cy="50" r="47" stroke-width="2"/><circle cx="50" cy="50" r="41" stroke-width=".8" stroke-dasharray="3 2"/><circle cx="50" cy="50" r="22" stroke-width="1.2"/><path d="M50 9L85.5 70.5H14.5zM50 91L14.5 29.5h71z" stroke-width="1.2"/>${Array.from({ length: 12 }, (_, i) => `<path d="M50 3.5v5" stroke-width="2.4" transform="rotate(${i * 30} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="6" fill="${r}" fill-opacity=".5"/></svg>`);

    const ks = sv => 118 * (1 + ((sv || 1) - 1) * .16), ren = SOY[KART[o.a].soy].acik;
    const da = doku(o.a), dd = doku(o.d || 'kalp');
    const iri = id => id && KART[id].nadir > 3 ? 1.3 : 1, wa = ks(o.asv) * iri(o.a), wd = ks(o.dsv) * iri(o.d); // Ultra Mega'lar daha iri
    const A = cisim(wa, wa * .8, da[0], da[1], bak), D = cisim(wd, wd * .8, dd[0], dd[1], -bak);
    D.t0 = 1; koy(A, { sy: 0, sx: .2 }); koy(D, { sy: 0, sx: .2 }); A.iz = true;
    const buyu = document.createElement('i'), bs = A.w * (KART[o.a].nadir > 3 ? 1.5 : 1.2), bp = `translate3d(${cx}px,${Ay}px,1.2px)`; buyu.className = 'buyu'; buyu.style.cssText = `width:${bs}px;height:${bs}px;left:${-bs / 2}px;top:${-bs / 2}px;background-image:url("${buyuSvg(o.kure ? '#ff8a3c' : ren)}")`; dunya.append(buyu);
    buyu.animate([{ transform: bp + ' rotate(0deg)' }, { transform: bp + ' rotate(360deg)' }], { duration: 7000, iterations: Infinity });

    // ---------- giriş: kamera yatar, fener atılır ----------
    oyn(kok.querySelector('.gok'), [{ opacity: 0 }, { opacity: 1 }], 500);
    const kamera = oyn(dunya, [kam(0, 0, 1), kam(58, F * .6, 1.02, -10), kam(62, F, 1.14, 6)], 950, { easing: 'ease-in-out' });
    const fen = document.createElement('div'); fen.className = 'fener'; fen.innerHTML = '<i style="transform:translateZ(0)"></i><i style="transform:translateZ(5px)"></i><i style="transform:translateZ(10px) scale(.8)"></i><b style="transform:translateZ(14px)"></b>'; dunya.append(fen);
    const oy = (Ay + Dy) / 2, dis = p ? -160 : H + 160, ft = (y, z, a, s) => ({ transform: `translate3d(${cx}px,${y}px,${z}px) rotateX(${a}deg) rotateZ(${a * 1.5}deg) scale3d(${s},${s},${s})` });
    await oyn(fen, [ft(dis, 220, 900, 1.6), { ...ft(oy, 0, 0, 1), offset: .7 }, { ...ft(oy, 34, 0, 1), offset: .84 }, ft(oy, 0, 0, 1)], 900, { easing: 'ease-in' });
    let m = orta(fen); FX.sars(6); FX.halka(m.x, m.y, '#8ff0ff', 1.6); FX.sac(m.x, m.y, 'bakir', 10, 80); flas('#8ff0ff', .3, 280);
    await kamera;
    // ışık huzmeleri ve yükselen hologramlar
    const isiklar = [[A, 0], [D, 1]].map(([c, t]) => {
      const h = document.createElement('div'); h.className = 'huzme'; h.style.setProperty('--c', c === A && o.kure ? '#ff8a3c' : '#7fe9ff'); h.style.transform = `translate3d(${cx - 55}px,${Ay + (Dy - Ay) * t - 55}px,1px)`; dunya.append(h);
      oyn(h, [{ opacity: 0 }, { opacity: 1 }], 250); return h;
    });
    const kunye = kok.querySelector('.kunye'); kunye.innerHTML = (p ? '<small>Rakip saldırıyor</small>' : '') + adi(o.a, o.asv); oyn(kunye, [{ opacity: 0, transform: 'translateY(-20px)' }, { opacity: 1, transform: 'none' }], 260);
    sok(A, '#7fe9ff', .9, 520); sok(D, '#7fe9ff', .9, 520); oyn(buyu, [{ opacity: 0 }, { opacity: .9 }], 420);
    await Promise.all([git(A, [{ sy: 1.25, sx: .8, don: 360, at: .7 }, { don: 360 }], 520, 'ease-out'), git(D, [{ sy: 1.25, sx: .8, don: -360, at: .7 }, { don: -360 }], 520, 'ease-out')]);
    A.d.don = D.d.don = 0;
    let kubbe = null;
    if (o.savun) { kubbe = koy(cisim(D.w * 1.35, D.h * 1.4, svgUrl('<path d="M4 78Q4 4 50 4t46 74z" fill="#63b7ff55" stroke="#c8ecff" stroke-width="3"/><path d="M22 60Q24 24 46 18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'), null, -bak), { t: 1.02 }); }
    oyn(dunya, [kam(62, F, 1.14, 6), kam(56, F + 12, 1.26, 14)], 2600, { easing: 'linear' });

    // ---------- koreografi yardımcıları ----------
    const yer = c => orta(c.el);
    const s = {
      A, D, olur: o.olur, ust: o.olur ? 4 : D.h * .8,
      a: (kf, ms, e) => git(A, kf, ms, e), d: (kf, ms, e) => git(D, kf, ms, e), dur,
      sac: (soy, n, u) => { const p = yer(D); FX.sac(p.x, p.y, soy, n, u); },
      vur(gk = 6) { // ara vuruş
        const p = yer(D); durak(45); sok(D, ren, .7, 380); SES.cal('vur', .8); FX.sars(gk); FX.parla(p.x, p.y, '#fff3c9', .8); FX.halka(p.x, p.y, ren, 1.3); FX.sac(p.x, p.y, KART[o.a].soy, 7, 80);
        return git(D, [{ t: 1.07, yat: 9, sy: .86, sx: 1.1 }, {}], 170);
      },
      async at(ad, n, ms, { z0 = 60, z1 = 50, boy = 34, yay = 60, ara = 70, dag = 24, t0 = 0, t1 = 1, don = 0 } = {}) { // savunana doğru nesne atar
        await Promise.all(Array.from({ length: n }, async (_, i) => {
          await dur(i * ara); SES.cal({ su: 'su', dalgaSes: 'ofke', kahve: 'su', buhar: 'alev', alev: 'alev', isik: 'isik', para: 'akce', kum: 'tut', ruh: 'isik', yildiz: 'isik', kabarcik: 'su', murekkep: 'su', damla: 'su', boya: 'su', gulle: 'carp', nota: 'isik', top: 'tut', elmas: 'isik', sayfa: 'tut', kod: 'isik', simsek: 'carp', bulut: 'tut', dalga: 'ofke', tuy: 'tut', yaprak: 'tut' }[ad] || 'mermi', .5); const c = koy(golge(cisim(boy, boy * .8, nes(ad), null, 0), .6), { t: t0, z: z0 }), x = (Math.random() - .5) * dag;
          await git(c, [{ t: (t0 + t1) / 2, x: x * 1.5, z: Math.max(z0, z1) + yay, yat: don / 2 }, { t: t1, x, z: z1, yat: don }], ms, 'ease-in'); c.el.remove();
        }));
      },
      nesne: (ad, boy, k, g) => { const c = cisim(boy, boy * .8, nes(ad), null, 0); return koy(g ? golge(c, g) : c, k); }, git,
      sinema(ac) { // sinema şeritleri
        let b = kok.querySelector('.sinema'); if (!b) { b = document.createElement('div'); b.className = 'sinema'; b.innerHTML = '<i></i><i></i>'; kok.append(b); }
        oyn(kunye, [{ opacity: ac ? 1 : 0 }, { opacity: ac ? 0 : 1 }], 300);
        return Promise.all([...b.children].map(e => oyn(e, [{ transform: `scaleY(${ac ? 0 : 1})` }, { transform: `scaleY(${ac ? 1 : 0})` }], 420, { easing: 'ease-out' })));
      },
      async konus(c, yazi, ms = 1100) { // konuşma balonu
        if (!kok) return; const p = orta(c.el), e = document.createElement('div'); e.className = 'balon'; e.textContent = yazi; e.style.cssText = `left:${p.x}px;top:${p.y - c.h * .55}px`; kok.append(e); const w = e.offsetWidth / 2 + 6; e.style.left = Math.max(w, Math.min(innerWidth - w, p.x)) + 'px'; // ekranın dışına taşmasın
        await oyn(e, [{ transform: 'translate(-50%,-100%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-100%) scale(1.08)', opacity: 1, offset: .14 }, { transform: 'translate(-50%,-100%) scale(1)', opacity: 1, offset: .86 }, { transform: 'translate(-50%,-100%) scale(.9)', opacity: 0 }], ms); e.remove();
      },
      async son(tur, gk = 11) { // son vuruş: hasar yazılır, kart kırılıyorsa kendine özgü biter
        if (o.ajan) { // Bay Kare'nin koruması araya atlar, darbeyi o karşılar
          const K = koy(golge(cisim(84, 67, nes('ajan'), null, -bak), .7), { t: 1.4, x: 120, z: 0, sx: .6, sy: .6 });
          await git(K, [{ t: 1.12, x: 50, z: 50, sx: .9, sy: .9 }, { t: .86, x: 0, z: 0, sx: 1, sy: 1 }], 300, 'ease-in');
          const q = orta(K.el), y = document.createElement('div'); SES.cal('savus'); durak(90); flas('#63b7ff', .45, 260); sok(K, '#63b7ff', 1.4, 560); FX.sars(12); FX.parla(q.x, q.y, '#ffe066', 1.6, 400); FX.sac(q.x, q.y, 'bakir', 14, 140);
          y.className = 'evad savus'; y.textContent = 'Korundu!'; document.getElementById('fx').append(y); oyn(y, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .2 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(1)', opacity: 0 }], 1100).then(() => y.remove());
          await Promise.all([git(K, [{ t: .8, yat: -14, sy: .9 }, { t: .86, yat: 0, sy: 1 }], 260), git(A, [{ t: .3, z: 80, yat: -180 }, { t: 0, yat: -360 }], 480, 'ease-out')]); A.d.yat = 0;
          await dur(320); await git(K, [{ t: 1.2, x: 80, z: 40 }, { t: 1.5, x: 120, sx: 0, sy: 0 }], 360); K.el.remove(); return;
        }
        if (o.koru) { // destekteki Kalkan kartı araya atlar
          const kd = doku(o.koru.id), K = koy(cisim(ks(o.koru.sv) * 1.08, ks(o.koru.sv) * .86, kd[0], kd[1], -bak), { t: 1.5, x: 70, z: 10, sx: .4, sy: .4 });
          git(A, [{ ...A.d, t: A.d.t - .12, z: A.d.z + 14 }], 190); await git(K, [{ t: 1.2, x: 40, z: 90, don: 200, at: .55 }, { t: .84, z: 6, don: 360 }], 300, 'ease-in'); K.d.don = 0;
          const q = orta(K.el), y = document.createElement('div'); SES.cal('savus'); durak(90); flas('#63b7ff', .45, 260); sok(K, '#63b7ff', 1.4, 560); FX.sars(13); FX.parla(q.x, q.y, '#63b7ff', 2, 460); FX.isin(q.x, q.y, '#c8ecff'); FX.halka(q.x, q.y, '#63b7ff', 2.6, 560); FX.sac(q.x, q.y, 'bakir', 18, 160);
          y.className = 'evad savus'; y.textContent = 'Savuşturdu!'; document.getElementById('fx').append(y); oyn(y, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: .2 }, { transform: 'scale(1)', opacity: 1, offset: .8 }, { transform: 'scale(1)', opacity: 0 }], 1100).then(() => y.remove());
          if (o.koru.kare && s.kareKalkan) await s.kareKalkan(K, o.koru.n); else { // Bay Kare takviye çağırır; değilse saldıran geri seker
          await Promise.all([git(K, [{ t: .9, sy: .85, sx: 1.12 }, { t: .84 }], 260), git(A, [{ t: .3, z: 90, yat: -200 }, { t: 0, yat: -360 }], 480, 'ease-out')]); A.d.yat = 0;
          if (o.koru.n) FX.sayi(q.x, q.y - 34, -o.koru.n);
          await dur(260);
          if (o.koru.olur) { const q2 = orta(K.el); SES.cal('kir', .8); FX.sac(q2.x, q2.y, 'cam', 22, 170); FX.parla(q2.x, q2.y, '#fff', 1.4, 300); await git(K, [{ ...K.d, sx: 1.3, sy: 1.3 }, { ...K.d, sx: 0, sy: 0 }], 260); } // kalkan darbede kırıldı
          else await git(K, [{ t: 1.3, x: 60, z: 60 }, { t: 1.5, x: 70, sx: 0, sy: 0 }], 300);
          return; }
        }
        durak(o.olur ? 130 : 80); flas(o.olur ? ren : '#fff', o.olur ? .6 : .4, o.olur ? 340 : 220); sok(D, ren, 1.6, 620); setTimeout(() => sok(D, '#ffc94d', 1.1, 520), 70);
        const p = yer(D); SES.cal(gk > 11 || o.n > 5 ? 'agir' : 'vur'); if (o.olur) setTimeout(() => SES.cal('kir', .8), 130); FX.sars(gk); FX.parla(p.x, p.y, '#fff', 1.5, 380); FX.halka(p.x, p.y, ren, 2.2, 520); FX.halka(p.x, p.y, '#ffc94d', 1.7, 460, 60);
        FX.sac(p.x, p.y, KART[o.a].soy, 16, 150); FX.sayi(p.x, p.y - 40, -o.n); if (o.kure) FX.sac(p.x, p.y, 'kalp', 10, 130);
        if (kubbe) git(kubbe, [{ t: 1.02, sx: 1.4, sy: 1.4 }, { t: 1.02, sx: 0, sy: 0 }], 300);
        if (!o.olur) { await git(D, [{ t: 1.2, yat: 22, sy: .8 }, { t: .96, yat: -8 }, {}], 420); return; }
        await BITIR[tur](s);
      }
    };
    if (KART[o.a].nadir > 3 && o.a !== 'baykare') SES.cal(o.a); else if (o.asv > 1) SES.cal('ofke', .6);
    kok.classList.add('tam'); // alttaki masa bu sırada çizilmez
    await HAREKET[o.a](s); if (kok) kok.classList.remove('tam');
    await Promise.all([git(A, [{ t: A.d.t * .5, z: 46 }, {}], 320), dur(260)]);

    // ---------- çıkış ----------
    git(A, [{ sy: 1.2, sx: .8 }, { sy: 0, sx: .1 }], 280); if (!o.olur) git(D, [{ sy: 0, sx: .1 }], 280);
    oyn(buyu, [{ opacity: .9 }, { opacity: 0 }], 250); isiklar.forEach(h => oyn(h, [{ opacity: 1 }, { opacity: 0 }], 250)); oyn(kunye, [{ opacity: 1 }, { opacity: 0 }], 200);
    oyn(fen, [ft(oy, 0, 0, 1), ft(dis, 160, 540, 1.3)], 420, { easing: 'ease-in' });
    await dur(200);
    oyn(kok.querySelector('.gok'), [{ opacity: 1 }, { opacity: 0 }], 420);
    await oyn(dunya, [kam(56, F + 12, 1.26, 14), kam(0, 0, 1)], 460, { easing: 'ease-in-out' });
    document.removeEventListener('pointerdown', hizli); temizle();
  }
  function temizle() { if (kok && kok.querySelector('.sinema')) SES.sahne(null); document.querySelectorAll('#uc3').forEach(e => e.remove()); kok = null; }

  // Kırılan kartın sonu
  const BITIR = {
    async ez(s) { await s.d([{ sy: .05, sx: 1.7 }], 110, 'ease-in'); s.sac('toprak', 14, 120); await s.dur(260); await s.d([{ sy: .05, sx: 0 }], 200); },
    async firlat(s) { await s.d([{ t: 1.7, z: 170, yat: 400, sx: .8, sy: .8 }, { t: 2.6, z: 260, yat: 900, sx: 0, sy: 0 }], 620, 'ease-out'); },
    async parcala(s) { s.sac('cam', 24, 190); await s.d([{ sx: 1.35, sy: 1.35 }, { sx: 0, sy: 0 }], 260); s.sac('cam', 12, 120); },
    async yut(s) { await s.d([{ t: .7, z: 30, sx: .5, sy: .5, yat: 180 }, { t: s.A.d.t, z: 20, sx: 0, sy: 0, yat: 400 }], 420, 'ease-in'); },
    async sar(s) { await s.d([{ don: 900, sx: .45 }, { don: 1800, sx: .25, sy: .7 }, { don: 2300, sx: 0, sy: 0, z: 60 }], 760); },
    async yak(s) { for (let i = 0; i < 3; i++) { s.sac('bakir', 9, 110); await s.d([{ x: 4, sy: 1 - i * .25 }, { x: -4, sy: .75 - i * .3, sx: 1 - i * .2 }], 170); } await s.d([{ sx: 0, sy: 0 }], 120); },
    async ikiye(s) {
      const iki = [-1, 1].map(y => { const e = s.D.el.cloneNode(true); e.querySelectorAll('img').forEach(i => i.style.clipPath = y < 0 ? 'polygon(0 0,62% 0,38% 100%,0 100%)' : 'polygon(62% 0,100% 0,100% 100%,38% 100%)'); s.D.el.parentNode.append(e); return { ...s.D, el: e, y }; });
      s.D.el.remove(); await s.dur(180);
      await Promise.all(iki.map(c => s.git(c, [{ x: c.y * 46, yat: c.y * 50, z: 24 }, { x: c.y * 80, yat: c.y * 110, sx: 0, sy: 0 }], 520)));
    },
    async sel(s) { s.sac('cam', 14, 130); await s.d([{ t: 1.5, yat: 70, x: 20, z: 12 }, { t: 2.3, yat: 190, x: 50, sx: 0, sy: 0 }], 560, 'ease-in'); },
    async yassi(s) { await s.d([{ sy: .5, sx: 1.2 }, { sy: .04, sx: 1.9 }], 300); await s.dur(160); await s.d([{ sy: 0, sx: 0, z: 30 }], 220); }
  };

  // Her kartın kendine özgü saldırısı
  const HAREKET = {
    // Ultra Mega
    async evren(s) { // havalanır, iki kez alev püskürtür, dalıp kapar
      FX.sars(8); await s.a([{ sy: .75, sx: 1.2 }, { t: .15, z: 150, sx: 1.15, sy: 1.15 }], 460, 'ease-out'); for (let i = 0; i < 2; i++) await s.a([{ t: .15, z: 162, sx: 1.3, sy: .95 }, { t: .15, z: 148, sx: 1.05, sy: 1.2 }], 220);
      for (let i = 0; i < 2; i++) { const f = s.at('alev', 14, 300, { t0: .3, z0: 180, z1: 34, yay: 0, ara: 34, dag: 60, boy: 66 }); await s.dur(330); s.vur(9); FX.sars(10); await s.dur(220); s.vur(10); await f; if (!i) await s.a([{ t: .4, x: 70, z: 170, yat: 16 }], 300); }
      await s.a([{ t: .2, z: 230, yat: 0, sx: 1.2, sy: 1.2 }], 340, 'ease-out'); await s.a([{ t: .96, z: s.ust, sx: 1.4, sy: 1.3 }], 190, 'ease-in'); FX.sars(20); s.sac('bakir', 26, 240); await s.son('yak', 20);
    },
    async simurg(s) { // dönerek yükselir, tüy yağdırır, ışıktan bir ok gibi iner
      await s.a([{ t: .3, z: 90, don: 360 }, { t: .5, z: 240, don: 1080, sx: 1.2, sy: 1.2 }], 720, 'ease-in-out'); s.A.d.don = 0;
      const f = s.at('tuy', 14, 340, { t0: .5, z0: 250, z1: 20, yay: 0, ara: 45, dag: 80, don: 300, boy: 38 }); await s.dur(380); s.vur(6); await s.dur(200); s.vur(7); await s.dur(180); s.vur(8); await f;
      s.at('isik', 5, 200, { t0: .5, z0: 250, z1: 40, yay: 0, ara: 50, boy: 80 }); await s.dur(260); await s.a([{ t: .6, z: 280, sx: .7, sy: 1.5 }], 220); await s.a([{ t: 1, z: s.ust, sx: .6, sy: 1.6 }], 130, 'ease-in'); FX.sars(18); s.sac('cam', 30, 260);
      const q = orta(s.D.el); FX.parla(q.x, q.y, '#d8f8ff', 3.6, 620); FX.isin(q.x, q.y, '#8ff0ff'); await s.a([{ t: .9, z: 60, sx: 1.3, sy: 1.2 }], 180); await s.son('parcala', 18);
    },
    async erlik(s) { // büyür, gölge gibi belirir, üç kez biçer
      for (let i = 1; i < 4; i++) { await s.a([{ sx: 1 + i * .12, sy: 1 + i * .12, z: i * 6, x: i % 2 ? 4 : -4 }], 170); FX.sars(4 + i * 2); } await s.a([{ t: .1, sx: .05, sy: 1.6 }], 160);
      for (const [x, y] of [[46, -50], [-46, 50]]) { s.A.d = { ...s.A.d, t: .95, x, z: 40 }; await s.a([{ t: .95, x, z: 46, sx: 1.2, sy: 1.2, yat: y }], 130); await s.a([{ t: .95, x: -x, z: 20, sx: 1.2, sy: 1.2, yat: -y }], 130, 'ease-in'); s.vur(11); await s.a([{ t: .95, x: -x, z: 20, sx: .05, sy: 1.5 }], 130); }
      s.A.d = { ...s.A.d, t: .7, x: 0, z: 120 }; await s.a([{ t: .7, z: 130, sx: 1.5, sy: 1.5, yat: -70 }], 320, 'ease-out'); await s.dur(160); await s.a([{ t: .92, z: 10, sx: 1.5, sy: 1.5, yat: 60 }], 140, 'ease-in'); FX.sars(20); await s.son('ikiye', 18);
    },
    async sahmeran(s) { // kıvrılarak yaklaşır, zehir tükürür, dolanıp yutar
      await s.a([{ t: .2, x: 40, yat: 14 }, { t: .4, x: -40, yat: -14 }, { t: .56, x: 34, yat: 12 }, { t: .62, x: 0 }], 760); await s.a([{ t: .55, z: 50, sy: 1.35, sx: .9 }], 240, 'ease-out');
      const f = s.at('yaprak', 8, 300, { t0: .6, z0: 90, z1: 40, yay: 30, ara: 50, dag: 34, don: 200, boy: 32 }); await s.dur(320); s.vur(7); await s.dur(200); s.vur(7); await f;
      await s.a([{ t: 1.25, x: 56, z: 20 }, { t: 1.25, x: -56, z: 34 }, { t: .75, x: -50, z: 48 }, { t: .75, x: 50, z: 60 }, { t: 1, x: 0, z: 90, sx: 1.3, sy: 1.3 }], 720, 'linear'); await s.a([{ t: .96, z: 10, sx: 1.35, sy: 1.1 }], 130, 'ease-in'); s.sac('toprak', 22, 200); await s.son('yut', 17);
    },
    async tepegoz(s) { // yeri sarsarak gelir, gözünden ışın atar, yumruğuyla ezer
      for (let i = 1; i < 4; i++) { await s.a([{ t: i * .13 - .04, z: 30, yat: i % 2 ? 8 : -8 }, { t: i * .13, sy: .9, sx: 1.08 }], 260); FX.sars(8 + i * 3); } await s.a([{ t: .38, z: 14, sx: 1.2, sy: 1.2 }], 220);
      const p = orta(s.A.el), q = orta(s.D.el), l = document.createElement('div'); l.className = 'lazer yesil'; l.style.width = Math.hypot(q.x - p.x, q.y - p.y) + 'px'; document.getElementById('fx').append(l);
      const T = (a, b) => `translate3d(${p.x}px,${p.y - 7}px,0) rotate(${Math.atan2(q.y - p.y, q.x - p.x)}rad) scale(${a},${b})`;
      await oyn(l, [{ transform: T(0, .4) }, { transform: T(1, 2) }], 130); oyn(l, [{ transform: T(1, 2) }, { transform: T(1, 4) }, { transform: T(1, 2.4) }, { transform: T(1, 4.4) }, { transform: T(1, 0) }], 760).then(() => l.remove()); for (let i = 0; i < 3; i++) { s.vur(8 + i * 2); await s.dur(220); }
      await s.a([{ t: .7, z: 220, sx: 1.4, sy: 1.4 }], 420, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1.3 }], 150, 'ease-in'); FX.sars(22); s.sac('toprak', 28, 240); await s.son('ez', 22);
    },
    // Bakır
    async cezve(s) { // sapıyla savurur, kırıyorsa üstüne çöker
      await s.a([{ yat: -30, sy: .85 }, { t: .55, z: 60, yat: -60 }, { t: .78, z: 26, yat: 55 }], 520); await s.vur();
      await s.at('kahve', 3, 240, { z0: 80, t0: .75, ara: 40 });
      await s.a([{ t: .9, z: 170, yat: 180 }, { t: 1, z: 190, yat: 360 }], 380, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 360, sy: .85 }], 150, 'ease-in'); await s.son('ez');
    },
    async tepsi(s) { // frizbi gibi gider, arkadan döner
      await s.a([{ don: 200, sy: .9 }], 200); await s.a([{ t: 1, z: 34, don: 900 }, { t: 1.7, x: 60, z: 60, don: 1400 }], 520); s.vur();
      await s.a([{ t: 1.5, x: -50, z: 50, don: 1800 }, { t: 1, z: 30, don: 2300 }], 360, 'ease-in'); s.A.d.don = 0; await s.son('firlat');
    },
    async havan(s) { // tokmak gibi üç kez döver
      await s.a([{ t: .7, z: 130 }, { t: 1, z: 130 }], 380);
      for (const z of [110, 150]) { await s.a([{ t: 1, z: s.D.h * .75, sy: .85 }], 120, 'ease-in'); s.vur(8); await s.a([{ t: 1, z, yat: z === 110 ? 10 : -10 }], 180, 'ease-out'); }
      await s.a([{ t: 1, z: s.ust, sy: .8 }], 130, 'ease-in'); await s.son('ez', 14);
    },
    async ibrik(s) { // kuş gibi süzülüp su döker, gagayla dalar
      await s.a([{ t: .3, z: 110, x: -50, yat: -14 }, { t: .8, z: 130, x: 30, yat: 12 }, { t: .85, z: 130, yat: 50 }], 720);
      await s.at('su', 5, 220, { t0: .85, z0: 140, z1: 40, yay: 0, ara: 60 }); s.vur();
      await s.a([{ t: .6, z: 170, yat: -20 }, { t: .95, z: 30, yat: 70 }], 380, 'ease-in'); await s.son('sel');
    },
    async mangal(s) { // közlerini fırlatır
      await s.a([{ sy: .75, sx: 1.2 }, { sy: 1.2, sx: .9, z: 20 }, {}], 420); await s.at('alev', 7, 420, { yay: 90, ara: 80, dag: 50, boy: 40 }); s.vur(8);
      await s.a([{ sy: .7, sx: 1.25 }, { z: 40, sy: 1.3 }], 300); await s.at('alev', 1, 380, { boy: 92, yay: 70 }); await s.son('yak', 13);
    },
    async semaver(s) { // yeri titreterek yürür, buhar püskürtür, dev adımıyla çöker
      for (let i = 1; i < 4; i++) { await s.a([{ t: i * .16 - .05, z: 34, yat: i % 2 ? 9 : -9 }, { t: i * .16, sy: .92 }], 230); FX.sars(9); }
      s.at('buhar', 4, 320, { t0: .5, boy: 60, yay: 10 }); await s.dur(300); s.vur();
      await s.a([{ t: .8, z: 210, sx: 1.15, sy: 1.15 }, { t: 1, z: 230, sx: 1.3, sy: 1.3 }], 460, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 160, 'ease-in'); await s.son('ez', 18);
    },
    async cingirak(s) { // ses dalgalarıyla sarsar
      for (let i = 0; i < 3; i++) { await s.a([{ yat: 26, z: 14 }, { yat: -26, z: 14 }, {}], 260); const q = orta(s.A.el); FX.halka(q.x, q.y, '#ffd9a8', 1.6, 360); s.at('dalgaSes', 1, 260, { boy: 44 + i * 18, yay: 0 }).then(() => s.vur(4 + i)); }
      await s.dur(260); await s.at('dalgaSes', 1, 240, { boy: 110, yay: 0 }); await s.son('parcala');
    },
    async tava(s) { // iki yandan şaplak atar
      await s.a([{ t: .7, z: 20, yat: -70 }, { t: .8, z: 20, yat: 40 }], 360, 'ease-in'); s.vur(8); await s.a([{ t: .8, z: 26, yat: 80 }], 120); await s.a([{ t: .84, z: 20, yat: -40 }], 150, 'ease-in'); s.vur(8);
      await s.a([{ t: .7, z: 70, yat: -110 }], 260, 'ease-out'); await s.a([{ t: .86, z: 24, yat: 60 }], 130, 'ease-in'); await s.son('firlat', 14);
    },
    async kazan(s) { // fokurdar, kaynar suyunu boca eder
      for (let i = 0; i < 4; i++) { await s.a([{ sx: 1.12, sy: .9, z: 6 }, { sx: .94, sy: 1.1 }], 120); FX.sars(3); }
      await s.a([{ t: .5, z: 130 }, { t: .78, z: 130, yat: 80 }], 420); s.at('alev', 8, 260, { t0: .86, z0: 140, z1: 20, yay: 0, ara: 50, dag: 46, boy: 44 }); await s.dur(260); s.vur(7); await s.dur(330); await s.son('yak', 13);
    },
    // Cam
    async gozluk(s) { // büyüteç gibi ışığı odaklayıp yakar
      await s.a([{ t: .35, z: 80 }], 320); for (let i = 0; i < 3; i++) { await s.at('isik', 1, 150, { t0: .4, z0: 100, z1: 50, yay: 0, boy: 70 - i * 18 }); s.vur(3 + i * 2); }
      const q = orta(s.D.el); FX.parla(q.x, q.y, '#fff8c9', 2, 500); await s.dur(160); await s.son('yak');
    },
    async kumsaati(s) { // ters döner, kum fırtınası zamanı hızlandırır
      await s.a([{ z: 50 }, { z: 54, yat: 180 }], 480, 'ease-in-out'); const f = s.at('kum', 18, 360, { z0: 60, z1: 44, yay: 20, ara: 40, dag: 70, boy: 26 }); await s.dur(420); s.d([{ don: 720 }, { don: 1440 }], 620); await f; s.D.d.don = 0; s.A.d.yat = 180; await s.a([{ z: 0, yat: 360 }], 220); s.A.d.yat = 0; await s.son('sar');
    },
    async kavanoz(s) { // kapağını açıp içine hapseder
      await s.a([{ sy: .8 }, { t: .5, z: 150, yat: 90 }, { t: 1, z: 170, yat: 180, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: 2, yat: 180, sx: 1.4, sy: 1.4 }], 190, 'ease-in'); s.vur(7);
      for (const y of [172, 188, 170, 186]) await s.a([{ t: 1, z: 4, yat: y, sx: 1.4, sy: 1.4 }], 90); await s.son('yut', 14); await s.a([{ t: 1, z: 70, yat: 360 }], 240); s.A.d.yat = 0;
    },
    async boncuk(s) { // gözünden ışın çıkar
      await s.a([{ z: 46, sx: 1.15, sy: 1.15 }, { z: 50, don: 360 }], 480); s.A.d.don = 0;
      const p = orta(s.A.el), q = orta(s.D.el), u = Math.hypot(q.x - p.x, q.y - p.y), l = document.createElement('div'); l.className = 'lazer'; l.style.width = u + 'px';
      document.getElementById('fx').append(l); const T = (a, b) => `translate3d(${p.x}px,${p.y - 7}px,0) rotate(${Math.atan2(q.y - p.y, q.x - p.x)}rad) scale(${a},${b})`;
      await oyn(l, [{ transform: T(0, .3) }, { transform: T(1, 1) }], 130); s.vur(); oyn(l, [{ transform: T(1, 1) }, { transform: T(1, 2.2) }, { transform: T(1, 1.2) }, { transform: T(1, 2.6) }, { transform: T(1, 0) }], 620).then(() => l.remove());
      await s.dur(420); await s.son('parcala');
    },
    async bardak(s) { // topaç gibi dönerek çarpar
      await s.a([{ don: 720, z: 8 }, { t: .5, x: -60, don: 1600 }, { t: 1, x: -10, don: 2500 }], 760, 'ease-in'); s.vur();
      await s.a([{ t: 1.4, x: 60, don: 3200 }, { t: .7, x: 60, don: 3900 }, { t: .95, don: 4680 }], 560); s.A.d.don = 0; await s.son('firlat');
    },
    async sise(s) { // çalkalanır, mantarını patlatır
      await s.a([{ yat: 14 }, { yat: -16 }, { yat: 20 }, { yat: -24 }, { yat: 28 }, { yat: -10, sy: .8 }], 560); s.a([{ sy: 1.25, t: -.15 }, { t: -.1, yat: 60 }], 200);
      s.at('su', 6, 360, { ara: 30, dag: 60 }); await s.at('mantar', 1, 200, { boy: 46, yay: 6, don: 720 }); await s.son('firlat');
    },
    async ayna(s) { // ışığı toplar, kör eden parıltıyla vurur
      for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y, '#fff8c9', 1.6 - i * .3, 260); await s.a([{ don: 120 * (i + 1), z: 12 * (i + 1) }], 150); }
      s.A.d.don = 0; const p = orta(s.A.el); FX.isin(p.x, p.y, '#fff8c9'); FX.parla(p.x, p.y, '#fff', 4, 620); await s.at('isik', 1, 220, { boy: 80, yay: 0 }); s.vur();
      await s.a([{ t: .5, z: 20 }, { t: .86, yat: 12 }], 240, 'ease-in'); await s.son('parcala');
    },
    async fener(s) { // ateşböcekleri etrafını sarıp üstüne kapanır
      await s.a([{ z: 40 }], 260); const b = Array.from({ length: 6 }, () => s.nesne('isik', 30, { t: 0, z: 70 }));
      await Promise.all(b.map(async (c, i) => { const y = k => { const a = i * Math.PI / 3 + k * 1.3; return { t: 1 + Math.sin(a) * .3, x: Math.cos(a) * 62, z: 30 + i * 9 }; }; await s.git(c, [y(0), y(1), y(2), y(3)], 900, 'linear'); await s.git(c, [{ t: 1, z: 45 }], 170, 'ease-in'); c.el.remove(); }));
      await s.son('yak');
    },
    async avize(s) { // tavana çıkar, zincirinden kopup düşer
      await s.a([{ z: 120, t: .4 }, { t: 1, z: 260 }], 560, 'ease-out'); await s.a([{ t: 1, z: 256, yat: 14 }, { t: 1, z: 260, yat: -14 }, { t: 1, z: 264, yat: 8 }], 420);
      await s.a([{ t: 1, z: s.ust, sy: .9 }], 190, 'cubic-bezier(.7,0,1,.6)'); s.sac('cam', 18, 170); await s.son('ez', 16);
    },
    // İplik
    async makara(s) { // etrafında dönüp ipe dolar
      await s.a([{ t: .6, x: 50, yat: 200 }], 260, 'ease-in'); const ip = [];
      for (let i = 0; i < 2; i++) { s.a([{ t: 1.4, x: 55, yat: 560 }, { t: 1.4, x: -55, yat: 920 }, { t: .6, x: -55, yat: 1280 }, { t: .6, x: 50, yat: 1640 }], 480, 'linear'); await s.dur(480); ip.push(s.nesne('ip', s.D.w * .9, { t: .97, z: 14 + i * 22 })); s.vur(4); }
      s.A.d.yat = 0; await s.a([{ t: .3, yat: -20 }], 200); s.son('sar'); await s.dur(620); ip.forEach(c => c.el.remove());
    },
    async yumak(s) { // ezmez, üstünde zıp zıp zıplar
      const b = s.D.h * .78; await s.a([{ sy: .7, sx: 1.2 }, { t: .5, z: 120, sy: 1.15 }, { t: 1, z: b, sy: .7, sx: 1.2 }], 480, 'ease-in'); s.vur();
      for (const z of [110, 140, 175]) { await s.a([{ t: 1, z: b + z * .6, yat: z * 2, sy: 1.1 }], 190, 'ease-out'); s.A.d.yat = 0; await s.a([{ t: 1, z: b * (s.olur ? 1 - z / 260 : 1), sy: .65, sx: 1.25 }], 150, 'ease-in'); if (z < 175) s.vur(7); }
      await s.son('yassi');
    },
    async corap(s) { // ağzını açıp yutar
      await s.a([{ t: .3, z: 20, yat: -12 }, { t: .62, sx: 1.35, sy: 1.35, yat: 10 }], 420); await s.a([{ t: .8, sx: 1.5, sy: 1.3, yat: 24 }, { t: .74, sx: 1.2, sy: 1.1, yat: -8 }], 260); await s.son('yut');
      if (s.olur) { await s.a([{ t: .74, sx: 1.6, sy: .8 }, { t: .74, sx: .9, sy: 1.2 }, { t: .74, sx: 1.3, sy: .95 }, { t: .74 }], 480); await s.at('buhar', 1, 260, { t0: .74, t1: 1.1, boy: 40, yay: 30 }); }
    },
    async kilim(s) { // havada takla atıp biçer gibi geçer
      await s.a([{ t: -.2, z: 70, yat: -20 }, { t: .5, z: 160, yat: 30 }, { t: 1, z: 40, yat: 20 }, { t: 1.8, z: 90, x: 40, yat: -20 }], 760); s.vur();
      await s.a([{ t: 1.7, z: 190, yat: -180 }, { t: 1.2, z: 150, yat: -330 }, { t: 1, z: 34, yat: -360 }], 460, 'ease-in'); s.A.d.yat = 0; await s.son('firlat');
    },
    async yastik(s) { // göbek atlaması, tüyler uçuşur
      await s.a([{ sy: .7, sx: 1.3 }, { t: .5, z: 170, yat: 180 }, { t: 1, z: 190, yat: 360, sx: 1.3, sy: 1.2 }], 560, 'ease-out'); s.A.d.yat = 0;
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: .6 }], 170, 'ease-in'); s.at('tuy', 8, 620, { t0: 1, t1: 1.3, z0: 40, z1: 10, yay: 110, dag: 190, ara: 15, don: 300 }); await s.son('yassi', 13);
    },
    async hali(s) { // dalga gibi serilip altına alır
      await s.a([{ sy: 1.2 }, { t: .3, z: 60, sx: 1.2, yat: 10 }, { t: .6, z: 10, sx: 1.3, yat: -10 }, { t: .8, z: 110, sx: 1.4, sy: 1.2 }], 620); s.vur();
      await s.a([{ t: 1, z: 120, sx: 1.6, sy: 1.1 }], 200); await s.a([{ t: 1, z: 2, sx: 2, sy: .25 }], 180, 'ease-in'); await s.son('yassi', 14);
    },
    async eldiven(s) { // yumruk yağmuru, sonra aparkat
      for (const x of [26, -26, 22, -18]) { await s.a([{ t: .86, x, z: 26, yat: x / 2 }], 110, 'ease-in'); s.vur(5); await s.a([{ t: .58, x: -x / 2, z: 14 }], 100); }
      await s.a([{ t: .55, z: 0, sy: .7 }], 200); await s.a([{ t: .95, z: 70, sy: 1.3, yat: -20 }], 130, 'ease-in'); await s.son('firlat', 14);
    },
    async semsiye(s) { // pervane gibi dönüp açılır, uçurur
      await s.a([{ z: 30, don: 360 }, { t: .3, z: 160, don: 1080 }, { t: .9, z: 150, don: 1800 }], 760); s.A.d.don = 0; await s.a([{ t: .9, z: 60, yat: 90 }], 170, 'ease-in'); s.vur(7);
      await s.a([{ t: .7, z: 40, yat: 80, sx: .5 }], 200); await s.a([{ t: .86, z: 34, yat: 70, sx: 1.5, sy: 1.2 }], 120, 'ease-in'); await s.son('firlat');
    },
    async perde(s) { // üstüne kapanır, açılınca rakip yoktur
      await s.a([{ t: .5, z: 60, sx: 1.4, sy: 1.2 }, { t: .86, z: 4, sx: .2, sy: 1.5 }], 480); await s.a([{ t: .86, z: 2, sx: 1.6, sy: 1.5 }], 200); s.vur(6); await s.dur(160); s.vur(8);
      await s.a([{ t: .86, z: 2, sx: 1.7, sy: 1.4 }, { t: .86, z: 2, sx: 1.5, sy: 1.6 }], 300); await s.son('yut', 14); await s.a([{ t: .86, z: 2, sx: .15, sy: 1.5 }], 260);
    },
    // Toprak
    async tugla(s) { // boğa gibi eşelenip kafa atar
      for (let i = 0; i < 2; i++) { await s.a([{ t: -.12, yat: -8 }, { t: -.04, yat: 6 }], 180); s.A.d.t < 0 && FX.sars(3); } await s.a([{ t: -.25, yat: -16, sx: .9 }], 200); await s.a([{ t: .86, yat: 16, sx: 1.15 }], 170, 'ease-in'); s.vur(10);
      await s.a([{ t: .35, yat: -10 }], 220); await s.a([{ t: .9, yat: 22, sx: 1.2 }], 130, 'ease-in'); await s.son('parcala', 15);
    },
    async kumbara(s) { // para yağdırır, tos vurur
      await s.a([{ yat: 14, z: 10 }, { yat: -14, z: 20 }, { yat: 10, z: 10 }], 300); const f = s.at('para', 10, 420, { yay: 120, ara: 55, dag: 60, don: 720, boy: 34 }); await s.dur(430); s.vur(5); await s.dur(230); s.vur(6); await f;
      await s.a([{ t: .4, z: 80 }, { t: .95, z: s.ust * .5, yat: 14 }], 300, 'ease-in'); await s.son('yassi');
    },
    async heykel(s) { // ağır ağır canlanır, yeri yarar, tek yumrukla bitirir
      for (let i = 0; i < 3; i++) { await s.a([{ x: 3, sy: 1 + i * .06 }, { x: -3, sy: 1.04 + i * .08, sx: 1 + i * .06 }], 150); FX.sars(4 + i * 2); } await s.a([{ t: .5, z: 40, sx: 1.2, sy: 1.2 }, { t: .6, sx: 1.25, sy: 1.15 }], 380, 'ease-in'); FX.sars(13); s.at('kiremit', 5, 340, { t0: .6, z0: 0, z1: 10, yay: 60, ara: 20, dag: 90 }); await s.dur(340); s.vur(8);
      await s.a([{ t: .7, z: 120, sx: 1.3, sy: 1.4, yat: -30 }], 420, 'ease-out'); await s.a([{ t: .95, z: s.ust, sx: 1.4, sy: 1.1, yat: 20 }], 150, 'ease-in'); await s.son('ez', 18);
    },
    async saksi(s) { // kökleri yerin altından fışkırır
      await s.a([{ sy: .7 }, { sy: 1.15, z: 20 }, { sy: .9 }], 380); FX.sars(5);
      const k = []; for (const [t, x] of [[.35, 0], [.6, 14], [.85, -10], [1, 34], [1, -34]]) { const c = s.nesne('yaprak', 64, { t, x, sy: 0 }); k.push(c); s.git(c, [{ t, x, sy: 1.3 }, { t, x }], 220); await s.dur(95); if (t === 1) s.vur(4); }
      await s.dur(160); k.slice(3).forEach(c => s.git(c, [{ t: 1, x: 0, sy: 1.5, yat: 10 }], 200)); await s.dur(180); await s.son('sar'); k.forEach(c => c.el.remove());
    },
    async testi(s) { // devrilip dalga salar
      await s.a([{ z: 24 }, { yat: 70, z: 10 }], 360); const d = s.nesne('dalga', 60, { t: .2 }); await s.git(d, [{ t: .55, sx: 1.5, sy: 1.5 }, { t: .98, sx: 2.1, sy: 2 }], 480, 'ease-in'); s.vur();
      s.git(d, [{ t: 1.6, sx: 2.4, sy: 1.2 }, { t: 2.2, sx: 2.6, sy: 0 }], 520).then(() => d.el.remove()); await s.son('sel');
    },
    async kiremit(s) { // çatıdan kiremit yağdırır
      await s.a([{ t: .15, yat: -14 }, { t: .15, yat: 14 }, { t: .2, sy: .8 }, { t: .2, z: 30 }], 440);
      for (let i = 0; i < 4; i++) { const c = s.nesne('kiremit', 54 + i * 8, { t: 1, x: (i % 2 ? 14 : -14), z: 260 }); s.git(c, [{ t: 1, x: 0, z: s.D.h * .7, yat: i * 40 }], 190, 'ease-in').then(() => { if (i < 3) s.vur(6); s.git(c, [{ t: 1.3, x: i % 2 ? 80 : -80, z: 40, yat: 260 }, { t: 1.4, x: i % 2 ? 100 : -100, sx: 0, sy: 0 }], 380).then(() => c.el.remove()); }); await s.dur(i < 3 ? 230 : 195); }
      await s.son('ez');
    },
    async cini(s) { // ok gibi geçip ikiye böler
      await s.a([{ t: -.35, z: 60, yat: -20 }], 300); const p = orta(s.A.el); FX.halka(p.x, p.y, '#8fe0ea', 1.4); await s.dur(140);
      await s.a([{ t: 1.9, z: 36, yat: 90, sx: 1.2, sy: .7 }], 190, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); await s.dur(140); await s.son('ikiye');
    },
    async kup(s) { // fıçı gibi yuvarlanıp üstünden geçer
      await s.a([{ yat: -20, t: -.1 }, { t: .5, yat: 270 }, { t: .92, yat: 540, z: 4 }], 620, 'ease-in'); s.vur(8);
      if (s.olur) { await s.a([{ t: 1, z: 30, yat: 640 }, { t: 1.12, z: 4, yat: 720 }], 240); s.A.d.yat = 0; await s.son('yassi'); }
      else { await s.a([{ t: .55, yat: 420 }], 220); await s.a([{ t: .92, yat: 720 }], 200, 'ease-in'); s.A.d.yat = 0; await s.son('yassi'); }
    },
    async firin(s) { // ağzından uzun bir alev üfler
      await s.a([{ sx: 1.25, sy: 1.15, t: -.1 }, { sx: 1.35, sy: 1.2, t: -.12 }], 420); s.a([{ sx: .95, sy: 1.1, t: .12 }], 160);
      const f = s.at('alev', 16, 330, { z0: 24, z1: 34, yay: 4, ara: 45, dag: 44, boy: 58 }); await s.dur(380); s.vur(5); await s.dur(220); s.vur(6); await s.dur(220); s.vur(7); await f; await s.son('yak', 13);
    },
    // ---------- ikinci dalga ----------
    async mizrak(s) { // gerilir, ok gibi saplanır, çekilip bir daha saplanır
      await s.a([{ t: -.2, yat: -20, z: 20 }], 260, 'ease-out'); await s.a([{ t: .94, yat: 40, z: 24, sx: .8, sy: 1.2 }], 140, 'ease-in'); s.vur(9); await s.a([{ t: .4, z: 120, yat: 70 }], 300, 'ease-out'); await s.a([{ t: 1, z: s.ust * .6, yat: 130, sy: 1.3 }], 140, 'ease-in'); await s.son('yak', 13);
    },
    async migfer(s) { // görünmez olur, arkadan belirip kafa atar
      await s.a([{ z: 20, sx: 1.1 }, { z: 26, sx: 0, sy: 1.3 }], 300); const q = orta(s.D.el); FX.halka(q.x, q.y, '#b060ff', 1.6); s.A.d = { ...s.A.d, t: 1.5, z: 50 }; await s.dur(180); await s.a([{ t: 1.5, z: 60, sx: 1.2, sy: 1.2 }], 200); await s.a([{ t: 1.06, z: 30, yat: -20 }], 130, 'ease-in'); s.vur(8);
      await s.a([{ t: 1.4, z: 90 }], 200); await s.a([{ t: 1.02, z: s.ust * .7, yat: 20 }], 130, 'ease-in'); await s.son('firlat');
    },
    async pusula(s) { // ibresi çılgınca döner, topaç gibi çevresini dolanır
      await s.a([{ yat: 360, z: 30 }, { yat: 1080, z: 50 }], 480, 'ease-in'); s.A.d.yat = 0; for (let i = 0; i < 2; i++) { await s.a([{ t: 1, x: 70, yat: 180 }, { t: 1.4, x: 0, yat: 360 }, { t: 1, x: -70, yat: 540 }, { t: .7, x: 0, yat: 720 }], 420, 'linear'); s.A.d.yat = 0; s.vur(5); }
      await s.a([{ t: .96, z: 40, don: 720 }], 240, 'ease-in'); s.A.d.don = 0; await s.son('sar');
    },
    async davul(s) { // üç gümbürtü dalgası
      for (let i = 0; i < 3; i++) { await s.a([{ sy: .7, sx: 1.25 }, { sy: 1.2, sx: .92, z: 16 }], 170); SES.cal('agir', .6); FX.sars(6 + i * 3); const q = orta(s.A.el); FX.halka(q.x, q.y, '#ffb638', 2 + i * .6, 380); s.at('dalgaSes', 1, 240, { boy: 60 + i * 24, yay: 0 }).then(() => s.vur(5 + i * 2)); await s.dur(170); }
      await s.dur(220); await s.a([{ t: .9, z: 100, sx: 1.2 }, { t: 1, z: s.ust, sx: 1.4, sy: .8 }], 320, 'ease-in'); await s.son('yassi', 15);
    },
    async top(s) { // nişan alır, gülle atar, geri teper
      await s.a([{ yat: -12 }, { yat: -22, sx: .9 }], 320); for (let i = 0; i < 2; i++) { SES.cal('agir', .8); FX.sars(10); s.a([{ t: -.22, yat: -30 }, { t: 0, yat: -14 }], 340); await s.at('alev', 1, 260, { boy: 60 + i * 34, yay: 60 }); if (!i) { s.vur(10); await s.dur(320); } } s.at('buhar', 3, 400, { boy: 50, t1: .4, ara: 40 }); await s.son('yak', 18);
    },
    async boga(s) { // eşelenir, boynuzlar, havaya atıp karşılar
      for (let i = 0; i < 3; i++) { await s.a([{ t: -.1, yat: -6, sy: .94 }, { t: -.06, yat: 5 }], 190); FX.sars(4); } s.at('buhar', 2, 300, { boy: 34, t1: .2 }); await s.a([{ t: -.3, yat: -12, sx: .9 }], 220); await s.a([{ t: .9, yat: 14, sx: 1.25, sy: .95 }], 170, 'ease-in'); s.vur(14);
      await s.d([{ t: 1.05, z: 130, yat: 180 }, { t: 1, z: 0, yat: 360 }], 460); s.D.d.yat = 0; await s.a([{ t: .4 }], 180); await s.a([{ t: .95, z: 20, yat: -30, sx: 1.3 }], 130, 'ease-in'); await s.son('firlat', 18);
    },
    async kelebek(s) { // süzülür, kanat tozuyla boğar
      await s.a([{ t: .3, x: 50, z: 90, don: 40 }, { t: .6, x: -50, z: 120, don: -40 }, { t: .95, x: 20, z: 130, don: 40 }, { t: 1, x: 0, z: 130 }], 760); s.at('isik', 8, 320, { t0: 1, z0: 150, z1: 20, yay: 0, ara: 45, dag: 80, boy: 22 }); for (let i = 0; i < 4; i++) { await s.a([{ t: 1, z: 124, sx: .4 }, { t: 1, z: 134, sx: 1.1 }], 130); s.vur(3 + i); }
      await s.a([{ t: 1, z: s.ust, sx: .7 }], 150, 'ease-in'); await s.son('parcala');
    },
    async kristal(s) { // içindeki ruh büyür, rakibi hipnotize edip ezer
      await s.a([{ z: 50, sx: 1.2, sy: 1.2 }], 360); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, '#b060ff', 2.2 - i * .5, 340); s.d([{ yat: i % 2 ? 14 : -14 }, {}], 260); await s.a([{ z: 54, don: 360 }], 260, 'linear'); s.A.d.don = 0; }
      s.vur(6); await s.a([{ t: .8, z: 150, sx: 1.4, sy: 1.4 }], 260, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: 1.2 }], 150, 'ease-in'); await s.son('ez');
    },
    async hancer(s) { // üç yandan çizer, son darbede ikiye böler
      for (const [x, y] of [[50, 120], [-50, -120], [40, 150]]) { await s.a([{ t: .9, x, z: 60, yat: y / 2 }], 130, 'ease-out'); await s.a([{ t: 1, x: -x, z: 16, yat: y }], 110, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(5); }
      await s.a([{ t: .9, x: 0, z: 170, yat: 180 }], 260, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 180, sy: 1.2 }], 120, 'ease-in'); await s.son('ikiye', 13); s.A.d.yat = 0;
    },
    async medusa(s) { // kollarıyla sarıp dibe çeker
      await s.a([{ t: .3, z: 80, sy: .8, sx: 1.15 }, { t: .5, z: 110, sy: 1.2, sx: .9 }, { t: .8, z: 120, sy: .8, sx: 1.2 }, { t: 1, z: 120, sy: 1.15 }], 760); await s.a([{ t: 1, z: 40, sx: 1.3, sy: 1.3 }], 220, 'ease-in'); for (let i = 0; i < 3; i++) { s.sac('cam', 8, 90); s.vur(5 + i); await s.a([{ t: 1, z: 34, sx: 1.4, sy: 1.15 }, { t: 1, z: 40, sx: 1.2, sy: 1.35 }], 180); } await s.son('yut');
    },
    async yildiz(s) { // göğe çıkar, kuyruklu yıldız gibi düşer
      await s.a([{ z: 60, yat: 180 }, { t: -.2, z: 300, yat: 540, sx: .6, sy: .6 }], 520, 'ease-in'); s.A.d.yat = 0; await s.dur(140); s.at('isik', 6, 220, { t0: 0, z0: 300, z1: 50, yay: 0, ara: 26, boy: 50 }); await s.dur(120); await s.a([{ t: 1, z: s.ust, yat: 360, sx: 1.3, sy: 1.3 }], 190, 'ease-in'); s.A.d.yat = 0;
      const q = orta(s.D.el); FX.parla(q.x, q.y, '#d8f8ff', 3.4, 560); FX.isin(q.x, q.y, '#8ff0ff'); s.sac('cam', 24, 230); await s.son('parcala', 18);
    },
    async kurt(s) { // ulur, sıçrar, kapıp silkeler
      await s.a([{ yat: -24, sy: 1.1 }, { yat: -28, sy: 1.18 }], 420); SES.cal('simurg', .4, .6); const p = orta(s.A.el); FX.halka(p.x, p.y, '#8ff0ff', 2.6, 520); await s.dur(260); await s.a([{ t: .1, sy: .75, sx: 1.2 }], 160); await s.a([{ t: .55, z: 110, yat: -14 }, { t: .95, z: 24, yat: 16, sx: 1.2 }], 320, 'ease-in'); s.vur(11);
      for (let i = 0; i < 4; i++) { s.d([{ yat: i % 2 ? 26 : -26, z: 16 }], 110); await s.a([{ t: .93, z: 18, yat: i % 2 ? 18 : -18, sx: 1.2 }], 110); s.sac('cam', 5, 80); } s.D.d.yat = 0; await s.son('ikiye', 16);
    },
    async maske(s) { // rakibin yüzüne yapışır, ruhunu emer
      await s.a([{ z: 40, don: 360 }, { t: .5, z: 70, don: 540 }, { t: .95, z: 20, don: 720 }], 560, 'ease-in'); s.A.d.don = 0; for (let i = 0; i < 3; i++) { s.vur(4 + i); await s.a([{ t: .95, z: 22, sx: 1.15, sy: 1.15 }, { t: .95, z: 20 }], 180); const a = orta(s.D.el), b = orta(s.A.el); FX.mermi(a, { x: b.x, y: b.y - 60 }, '#ff3a6a', 300, 1.4); } await s.a([{ t: .6, z: 60 }], 180); await s.son('yut');
    },
    async kukla(s) { // ipleri kopar, kollarını savura savura saldırır
      await s.a([{ yat: 12, z: 18 }, { yat: -12, z: 22 }, { yat: 8, z: 18 }, { yat: 0, sy: .7, sx: 1.2 }], 520); for (const x of [40, -36, 26]) { await s.a([{ t: .55, x, z: 50, yat: x * 3 }, { t: .92, x: -x / 3, z: 20, yat: -x }], 260, 'ease-in'); s.vur(6); } await s.a([{ t: .7, z: 140, yat: 360 }], 280, 'ease-out'); s.A.d.yat = 0; await s.a([{ t: 1, z: s.ust, sx: 1.2, sy: .8 }], 140, 'ease-in'); await s.son('sar');
    },
    async orumcek(s) { // ağ atar, kozaya sarar, ısırır
      await s.a([{ z: 110 }, { z: 100, yat: 6 }, { z: 106, yat: -6 }], 460); const ip = []; for (let i = 0; i < 3; i++) { const c = s.nesne('ip', s.D.w * .95, { t: 0, z: 110 }); ip.push(c); await s.git(c, [{ t: .97, z: 10 + i * 20, yat: i * 30 - 30 }], 190, 'ease-in'); s.vur(4); }
      await s.a([{ t: 1, z: 180 }], 340); await s.a([{ t: 1, z: s.ust, sx: 1.25 }], 170, 'ease-in'); s.sac('kalp', 14, 120); ip.forEach(c => c.el.remove()); await s.son('sar', 13);
    },
    async yarasa(s) { // karanlıktan dalar, kan emer
      await s.a([{ t: .2, x: -60, z: 120, sx: .6 }, { t: .5, x: 60, z: 150 }, { t: .8, x: -50, z: 130, sx: .6 }, { t: 1.3, x: 40, z: 110 }], 680); await s.a([{ t: 1, x: 0, z: 30, sx: 1.2 }], 160, 'ease-in'); s.vur(8); for (let i = 0; i < 4; i++) { await s.a([{ t: 1, z: 34, sx: .6 }, { t: 1, z: 30, sx: 1.25 }], 120); s.sac('kalp', 6, 70); const a = orta(s.D.el); FX.mermi(a, orta(s.A.el), '#ff2a4a', 200, 1.6); } await s.son('yut', 13);
    },
    async sancak(s) { // dalgalanır, arkasından hayalet ordu geçer
      await s.a([{ z: 30, yat: -16 }, { z: 36, yat: 16 }, { z: 20 }], 460); SES.cal('kazan', .35, 1.2); const f = s.at('isik', 9, 420, { z0: 30, z1: 36, yay: 20, ara: 60, dag: 110, boy: 46 }); await s.dur(420); for (let i = 0; i < 4; i++) { s.vur(5 + i); await s.dur(130); } await f; await s.a([{ t: .6, z: 110, yat: -40 }], 260, 'ease-out'); await s.a([{ t: .96, z: 10, yat: 40, sy: 1.2 }], 140, 'ease-in'); await s.son('firlat', 14);
    },
    async cellat(s) { // ağır adımlarla yürür, baltayı kaldırır, tek hüküm
      for (let i = 1; i < 4; i++) { await s.a([{ t: i * .2 - .06, z: 12, yat: i % 2 ? 5 : -5 }, { t: i * .2 }], 280); FX.sars(5 + i * 2); } await s.a([{ t: .66, z: 70, yat: -50, sx: 1.25, sy: 1.25 }], 460, 'ease-out'); await s.dur(260); await s.a([{ t: .92, z: 10, yat: 50, sx: 1.3, sy: 1.3 }], 110, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#ff2a4a', 2.6, 420); await s.son('ikiye', 19);
    },
    async mantar(s) { // şişer, zehirli spor bulutu saçar
      for (let i = 1; i < 4; i++) await s.a([{ sx: 1 + i * .14, sy: 1 + i * .1 }, { sx: 1 + i * .08, sy: 1 + i * .06 }], 170); s.a([{ sy: .6, sx: 1.3 }, {}], 260); const f = s.at('spor', 10, 420, { ara: 40, dag: 90, yay: 40, boy: 48 }); await s.dur(430); for (let i = 0; i < 3; i++) { s.vur(4 + i); s.sac('toprak', 6, 90); await s.dur(150); } await f; await s.son('yut');
    },
    async akrep(s) { // kıskaçla tutar, kuyruğuyla sokar
      await s.a([{ t: .3, x: 30 }, { t: .55, x: -30 }, { t: .78, x: 0 }], 440, 'linear'); await s.a([{ t: .86, sx: 1.25, sy: .9 }], 120, 'ease-in'); s.vur(7); for (let i = 0; i < 2; i++) { await s.a([{ t: .82, z: 16, yat: -20 }], 150, 'ease-out'); await s.a([{ t: .88, z: 30, yat: 34, sy: 1.2 }], 90, 'ease-in'); s.sac('toprak', 8, 90); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9be83a', 1.5); s.vur(7); } await s.a([{ t: .8, z: 20, yat: -30 }], 200); await s.a([{ t: .9, z: 40, yat: 44, sy: 1.3 }], 90, 'ease-in'); await s.son('yassi');
    },
    async totem(s) { // üç başı sırayla uyanır, atalar ateşi üfler
      for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y + 20 - i * 20, '#9be83a', 1.3, 320); SES.cal('ofke', .5, .7 + i * .2); await s.a([{ x: i % 2 ? 5 : -5, sy: 1.08 }, {}], 210); s.at('alev', 2, 320, { z0: 14 + i * 26, z1: 40, yay: 10, ara: 60, boy: 40 + i * 8 }).then(() => s.vur(5 + i * 2)); }
      await s.dur(330); await s.a([{ t: .5, z: 170 }, { t: 1, z: 200 }], 380, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: .9, sx: 1.1 }], 140, 'ease-in'); await s.son('ez', 15);
    },
    async kaplumbaga(s) { // kabuğuna çekilir, dönerek biçer, üstüne oturur
      await s.a([{ sy: .7, sx: 1.15 }], 240); await s.a([{ t: .4, x: -50, don: 720, sy: .7, sx: 1.15 }, { t: .96, x: 0, don: 1600, sy: .7, sx: 1.15 }], 620, 'ease-in'); s.A.d.don = 0; s.vur(10); await s.a([{ t: .6, z: 190, sx: 1.2, sy: 1.1 }, { t: 1, z: 210, sx: 1.3, sy: 1.2 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.5, sy: .9 }], 150, 'ease-in'); await s.son('ez', 19);
    },
    async mumya(s) { // sargıları uzanıp dolanır, kendine çeker, yumruklar
      await s.a([{ x: 4, yat: 4 }, { x: -4, yat: -4 }, {}], 420); const ip = []; for (let i = 0; i < 3; i++) { const c = s.nesne('ip', s.D.w * .9, { t: .1, z: 40 }); ip.push(c); s.git(c, [{ t: .97, z: 8 + i * 24 }], 230, 'ease-in').then(() => s.vur(4)); await s.dur(150); } await s.dur(200); ip.forEach(c => s.git(c, [{ ...c.d, t: .62 }], 320)); await s.d([{ t: .64 }], 320, 'ease-in'); ip.forEach(c => c.el.remove());
      for (const y of [-30, 30]) { await s.a([{ t: .3, yat: y, z: 14 }], 120); await s.a([{ t: .5, yat: -y, sx: 1.2 }], 100, 'ease-in'); s.vur(8); } await s.son('sar', 15);
    },
    async ejder(s) { // yeri yarar, kaya yağdırır, kuyruğuyla süpürür
      await s.a([{ sy: .8, sx: 1.2 }, { t: .1, z: 140, sy: 1.1 }], 420, 'ease-out'); await s.a([{ t: .3, z: 0, sx: 1.3, sy: .85 }], 180, 'ease-in'); FX.sars(16); s.sac('toprak', 16, 150); const f = s.at('kaya', 8, 330, { t0: .35, z0: 10, z1: 20, yay: 130, ara: 45, dag: 80, don: 400, boy: 44 }); await s.dur(340); for (let i = 0; i < 3; i++) { s.vur(7 + i); await s.dur(110); } await f;
      await s.a([{ t: .7, x: -50, z: 30, don: 180 }, { t: .95, x: 20, z: 20, don: 360, sx: 1.4 }], 320, 'ease-in'); s.A.d.don = 0; await s.son('firlat', 19);
    },
    // ---------- Türk ----------
    async ok(s) { // ıslık çalarak üç kez delip geçer
      for (const x of [30, -30]) { await s.a([{ t: -.25, x, z: 50, yat: 40, sx: .9 }], 190, 'ease-out'); SES.cal('firlat', .7, 1.6); await s.a([{ t: 1.6, x: -x, z: 30, yat: 45, sx: 1.2, sy: .8 }], 150, 'ease-in'); s.vur(6); s.A.d = { ...s.A.d, t: -.4 }; } await s.a([{ t: -.2, x: 0, z: 120, yat: 60 }], 220, 'ease-out'); await s.a([{ t: 1, z: s.ust * .5, yat: 80, sy: .8, sx: 1.2 }], 140, 'ease-in'); await s.son('firlat');
    },
    async bork(s) { // dörtnala gelir, baş aşağı dalar
      for (let i = 0; i < 4; i++) await s.a([{ t: i * .16 + .06, z: 30, yat: 8 }, { t: i * .16 + .12, yat: -4 }], 150); await s.a([{ t: .86, yat: 26, sx: 1.2 }], 120, 'ease-in'); s.vur(8); await s.a([{ t: .6, z: 130, yat: 180 }], 260, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 360, sx: 1.2 }], 180, 'ease-in'); s.A.d.yat = 0; await s.son('ez');
    },
    async kopuz(s) { // tellerinden ezgi dalgaları çıkar
      for (const [i, f] of [1, 1.2, 1.5, 1.8].entries()) { SES.cal('ac1', .9, f); s.at('dalgaSes', 1, 260, { boy: 40 + i * 14, yay: 0 }).then(() => s.vur(3 + i * 2)); await s.a([{ yat: i % 2 ? 14 : -14, z: 14 }, { z: 4 }], 220); } await s.dur(200); await s.a([{ t: .7, z: 60, yat: -70 }], 220, 'ease-out'); await s.a([{ t: .94, z: 20, yat: 60 }], 120, 'ease-in'); await s.son('parcala');
    },
    async kilic(s) { // çapraz iki kesik, sonra dönerek biçer
      for (const y of [1, -1]) { await s.a([{ t: .75, x: 44 * y, z: 80, yat: -50 * y }], 170, 'ease-out'); await s.a([{ t: .95, x: -30 * y, z: 14, yat: 60 * y }], 100, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(7); } await s.a([{ t: .8, x: 0, z: 90, yat: 360, sx: 1.2, sy: 1.2 }], 300, 'ease-in'); s.A.d.yat = 0; await s.a([{ t: 1.5, z: 30, yat: 100, sx: 1.2 }], 130, 'ease-in'); await s.son('ikiye', 13);
    },
    async akalkan(s) { // hilal gibi parlayıp iter, üstüne kapanır
      const p = orta(s.A.el); FX.isin(p.x, p.y, '#fff8ee'); FX.parla(p.x, p.y, '#ff5a6a', 2, 500); await s.a([{ z: 30, don: 360, sx: 1.15, sy: 1.15 }], 360); s.A.d.don = 0; for (let i = 0; i < 2; i++) { await s.a([{ t: .45 }], 140); await s.a([{ t: .88, sx: 1.25, sy: 1.1 }], 110, 'ease-in'); SES.cal('savus', .6); s.vur(8); } await s.a([{ t: .8, z: 170, don: 540 }], 300, 'ease-out'); s.A.d.don = 0; await s.a([{ t: 1, z: s.ust, sx: 1.4 }], 140, 'ease-in'); await s.son('yassi', 14);
    },
    async yay(s) { // gerilir, ok yağmuru indirir
      for (let i = 0; i < 2; i++) { await s.a([{ t: -.1, sx: .75, sy: 1.15 }], 220, 'ease-out'); SES.cal('firlat', .8, 1.4); s.a([{ sx: 1.2, sy: .9 }, {}], 160); await s.at('ok', 1, 170, { boy: 56, z0: 40, z1: 40, yay: 6 }); s.vur(7); } await s.a([{ yat: -50, sx: .75 }], 240); s.a([{ yat: -50, sx: 1.15 }, {}], 200); const f = s.at('ok', 12, 420, { boy: 48, z0: 50, z1: 10, yay: 170, ara: 34, dag: 80, don: 100 }); await s.dur(430); for (let i = 0; i < 3; i++) { s.vur(5 + i); await s.dur(110); } await f; await s.son('parcala', 13);
    },
    async deve(s) { // ağır adımla gelir, tükürür, çöker
      for (let i = 1; i < 4; i++) await s.a([{ t: i * .15 - .05, z: 14, yat: i % 2 ? 7 : -7 }, { t: i * .15 }], 230); await s.a([{ t: .4, yat: -18 }], 200); s.a([{ t: .48, yat: 14 }], 110, 'ease-in'); await s.at('su', 4, 220, { t0: .55, z0: 80, ara: 28, boy: 30 }); s.vur(6); await s.dur(160); await s.a([{ t: .8, z: 130 }, { t: 1, z: 150, sx: 1.2 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.35, sy: .85 }], 150, 'ease-in'); await s.son('ez', 14);
    },
    async kartal(s) { // gökte döner, pençesiyle kapıp yükseltir, bırakır
      await s.a([{ t: .2, x: -70, z: 170, yat: -20 }, { t: .7, x: 60, z: 240, yat: 18 }, { t: 1.2, x: -30, z: 250, yat: -10 }], 720); await s.a([{ t: 1, x: 0, z: 60, sx: 1.1 }], 170, 'ease-in'); s.vur(8); await Promise.all([s.a([{ t: 1, z: 190 }], 380, 'ease-out'), s.d([{ t: 1, z: 120, yat: 12 }], 380, 'ease-out')]); await s.d([{ t: 1, z: 0, yat: 180 }], 220, 'ease-in'); s.D.d.yat = 0; FX.sars(12); s.sac('turk', 14, 140); s.vur(9); await s.a([{ t: 1, z: s.ust, sx: 1.2 }], 160, 'ease-in'); await s.son('ez');
    },
    async yeniceri(s) { // düzenli adım, kalkan vuruşu, mızrak dürtüşü
      for (let i = 1; i < 4; i++) { await s.a([{ t: i * .17 - .05, z: 10 }, { t: i * .17 }], 210); SES.cal('carp', .5); FX.sars(5); } await s.a([{ t: .82, sx: 1.2 }], 110, 'ease-in'); s.vur(7); for (const z of [30, 60]) { await s.a([{ t: .45, z, yat: 20 }], 170, 'ease-out'); await s.a([{ t: .9, z: 24, yat: 62, sy: 1.15 }], 100, 'ease-in'); s.vur(7); } await s.a([{ t: .4, z: 80, yat: -30 }], 260, 'ease-out'); await s.a([{ t: .95, z: 16, yat: 80, sy: 1.25 }], 110, 'ease-in'); await s.son('firlat', 14);
    },
    async yazit(s) { // yazıları ışıldar, gökten taş gibi iner
      for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y, '#7df5e8', 1.4 + i * .5, 360); SES.cal('kure', .4, 1 + i * .2); s.at('isik', 1, 280, { boy: 30 + i * 14 }).then(() => s.vur(4 + i)); await s.a([{ z: 10 + i * 8, sx: 1.05, sy: 1.05 }, { z: 8 + i * 8 }], 220); } await s.a([{ t: .6, z: 230 }, { t: 1, z: 270 }], 420, 'ease-out'); await s.dur(120); await s.a([{ t: 1, z: s.ust, sx: 1.1 }], 150, 'ease-in'); s.sac('toprak', 16, 160); await s.son('ez', 17);
    },
    async tulpar(s) { // kanatlanır, dörtnala çiğneyip geçer, geri döner
      await s.a([{ yat: -24, z: 30 }, { t: .2, z: 120, yat: -10 }], 420); await s.a([{ t: .95, z: 20, yat: 20, sx: 1.2 }], 180, 'ease-in'); s.vur(9); await s.a([{ t: 1.9, z: 60, yat: -10 }], 200); s.A.d = { ...s.A.d, yat: 0 }; await s.a([{ t: 1.8, z: 150, don: 180 }], 260); await s.a([{ t: 1, z: 60, don: 180 }], 170, 'ease-in'); s.vur(10); s.A.d.don = 0; for (const z of [90, 130]) { await s.a([{ t: 1, z }], 160, 'ease-out'); await s.a([{ t: 1, z: s.D.h * .7, sy: .85 }], 110, 'ease-in'); s.vur(8); } await s.son('yassi', 15);
    },
    async otag(s) { // kapısından akıncılar çıkar
      await s.a([{ sy: .85, sx: 1.15 }, { sy: 1.1, sx: 1 }], 340); const f = s.at('ok', 9, 380, { z0: 20, z1: 36, yay: 24, ara: 70, dag: 110, boy: 46 }); await s.dur(380); for (let i = 0; i < 4; i++) { s.vur(4 + i); await s.dur(130); } await f; await s.a([{ t: .7, z: 170, sx: 1.3, sy: 1.2 }], 340, 'ease-out'); await s.a([{ t: 1, z: 4, sx: 1.6, sy: 1.5 }], 160, 'ease-in'); await s.son('yut', 14);
    },
    async kos(s) { // mehter vuruşu: iki ağır, üç hızlı
      for (const [i, ms] of [320, 320, 170, 170, 260].entries()) { s.a([{ sy: .78, sx: 1.2 }, { sy: 1.1, z: 10 }, {}], ms); SES.cal('agir', .6 + i * .08, 1 + (i > 1) * .25); const q = orta(s.A.el); FX.halka(q.x, q.y, i % 2 ? '#ff5a6a' : '#5fe6dc', 1.8 + i * .3, 380); FX.sars(5 + i * 2); s.at('dalgaSes', 1, 230, { boy: 50 + i * 16, yay: 0 }).then(() => s.vur(4 + i)); await s.dur(ms); } await s.dur(160); await s.at('dalgaSes', 1, 220, { boy: 130, yay: 0 }); await s.son('parcala', 17);
    },
    async asena(s) { // aya ulur, gölge gibi koşar, boğazına atılır
      const p = orta(s.A.el); FX.parla(p.x, p.y - 30, '#f6f0d8', 3, 800); await s.a([{ yat: -18, z: 10 }, { yat: -24, sy: 1.15 }], 420); SES.cal('simurg', .45, .55); FX.halka(p.x, p.y, '#5fe6dc', 3, 620); await s.dur(260); for (const [t, x] of [[.3, 60], [.6, -60], [1.3, 50]]) { await s.a([{ t, x, z: 30, sx: .5 }], 110); await s.a([{ t, x, z: 12 }], 80); } s.vur(6); await s.a([{ t: .97, x: 0, z: 40, yat: 20, sx: 1.25 }], 150, 'ease-in'); s.vur(12); for (let i = 0; i < 3; i++) { s.d([{ yat: i % 2 ? 22 : -22 }], 110); await s.a([{ t: .95, z: 22, yat: i % 2 ? 14 : -14, sx: 1.2 }], 110); s.sac('kalp', 5, 80); } s.D.d.yat = 0; await s.son('ikiye', 17);
    },
    async dedekorkut(s) { // asasını vurur, sözü fırtına olur
      for (let i = 0; i < 2; i++) { await s.a([{ z: 26 }], 190, 'ease-out'); await s.a([{ z: 0, sy: .94 }], 90, 'ease-in'); SES.cal('carp', .7); FX.sars(8); const p = orta(s.A.el); FX.halka(p.x, p.y + 40, '#5fe6dc', 2.2 + i, 480); } const f = s.at('yaprak', 14, 520, { z0: 60, z1: 40, yay: 60, ara: 40, dag: 130, don: 600, boy: 26 }); await s.dur(380); s.d([{ don: 540, z: 40 }, { don: 1080, z: 70 }], 760); for (let i = 0; i < 4; i++) { s.sac('turk', 8, 110); await s.dur(170); } await f; s.D.d.don = 0; await s.d([{ z: 0 }], 160, 'ease-in'); s.vur(10); await s.son('sar', 15);
    },
    async alp(s) { // iki kılıçla iner, son darbe gökten
      await s.a([{ t: .3, z: 10 }, { t: .5, z: 60, sx: 1.2, sy: 1.2 }], 380); for (const y of [1, -1, 1]) { await s.a([{ t: .78, x: 34 * y, z: 60, yat: -36 * y, sx: 1.2, sy: 1.2 }], 130, 'ease-out'); await s.a([{ t: .92, x: -20 * y, z: 14, yat: 40 * y, sx: 1.25, sy: 1.25 }], 90, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(9); } await s.a([{ t: .6, x: 0, z: 240, sx: 1.2, sy: 1.2, yat: 0 }], 420, 'ease-out'); await s.dur(140); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.3 }], 140, 'ease-in'); FX.sars(18); s.sac('turk', 22, 210); await s.son('ikiye', 19);
    },
    async umay(s) { // güneş gibi doğar, ışık kanatlarıyla örter
      await s.a([{ z: 110, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.isin(p.x, p.y, i % 2 ? '#5fe6dc' : '#ffe2a0'); FX.halka(p.x, p.y, '#ffe2a0', 2 + i * .6, 460); s.at('isik', 3, 300, { z0: 120, z1: 40, ara: 40, dag: 60, boy: 44 }).then(() => s.vur(6 + i)); await s.a([{ z: 116, sx: 1.3, sy: 1.25 }, { z: 110, sx: 1.2, sy: 1.2 }], 260); } await s.dur(200); await s.a([{ t: .9, z: 150, sx: 1.5, sy: 1.4 }], 340, 'ease-out'); await s.a([{ t: 1, z: 20, sx: 1.8, sy: 1.5 }], 180, 'ease-in'); const q = orta(s.D.el); FX.parla(q.x, q.y, '#fff8e0', 3.6, 620); await s.son('yak', 17);
    },
    // ---------- Buz ----------
    async karfare(s) { // seke seke koşar, dişler
      await s.a([{ t: .3, z: 20 }, { t: .6, z: 4 }, { t: .85, z: 18 }], 420, 'linear'); s.vur(2); s.sac('buz', 6, 90); await s.a([{ t: 1, z: s.ust }], 160, 'ease-in'); await s.son('sar');
    },
    async buztirtil(s) { // kıvrılıp yuvarlanır
      await s.a([{ t: .5, z: 6, yat: 180 }], 360, 'linear'); await s.a([{ t: 1, z: s.ust, yat: 360 }], 220, 'ease-in'); s.A.d.yat = 0; s.sac('buz', 8, 100); await s.son('ez');
    },
    async sarkitcin(s) { // tavana çıkar, sarkıt gibi düşer
      await s.a([{ t: .9, z: 150 }], 420, 'ease-out'); await s.dur(120); await s.a([{ t: 1, z: s.ust, sy: 1.3 }], 180, 'ease-in'); FX.sars(10); s.sac('buz', 12, 120); await s.son('parcala');
    },
    async ayazbaykus(s) { // süzülür, buz tüyleri savurur
      await s.a([{ t: .3, z: 90 }], 400, 'ease-out'); s.at('buz', 4, 300, { z0: 90, z1: 40, ara: 70, boy: 20, dag: 30 }); await s.dur(340); for (let i = 0; i < 2; i++) { s.vur(2); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sar');
    },
    async kiragikirpi(s) { // dikenlerini kabartıp çarpar
      await s.a([{ sx: 1.25, sy: 1.25 }], 260); s.at('buz', 6, 260, { z0: 30, z1: 30, ara: 30, boy: 14, dag: 40 }); await s.dur(300); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); s.vur(3); await s.son('parcala');
    },
    async donbocek(s) { // vızıldar, dondurucu tozunu serper
      await s.a([{ t: .5, z: 70, x: -20 }, { t: .7, z: 60, x: 20 }, { t: .85, z: 50, x: 0 }], 520); s.sac('buz', 14, 140); s.vur(3); await s.a([{ t: 1, z: s.ust }], 180, 'ease-in'); await s.son('sar');
    },
    async buzbalik(s) { // buzu kırıp sıçrar
      await s.a([{ z: -10 }], 160); s.sac('buz', 8, 100); await s.a([{ t: .5, z: 100, yat: -30 }], 300, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 20 }], 220, 'ease-in'); s.A.d.yat = 0; s.vur(4); await s.son('yut');
    },
    async kartopu(s) { // kendini kartopu gibi fırlatır, öfkeyle büyür
      await s.a([{ t: -.1, z: 10, sx: .8, sy: .8 }], 200); await s.a([{ t: .5, z: 80, sx: 1.2, sy: 1.2 }], 260, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.4 }], 200, 'ease-in'); s.sac('buz', 16, 150); FX.sars(10); s.vur(4); await s.son('ez');
    },
    async buzulayi(s) { // kükreyip pençesini indirir
      await s.a([{ z: 30, sx: 1.2, sy: 1.25 }], 380, 'ease-out'); FX.sars(8); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: 1.1 }], 220, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.sac('buz', 10, 120); s.vur(6); await s.son('ez', 13);
    },
    async tipikurt(s) { // tipiyle birlikte dalar
      s.at('kar', 6, 360, { t0: 0, t1: 1.1, z0: 30, z1: 30, ara: 40, boy: 16, dag: 40 }); await s.a([{ t: .2, z: 20 }], 200); await s.a([{ t: 1.15, z: 30 }], 260, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(8); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('ikiye');
    },
    async heykeltras(s) { // keskisiyle buzdan bir heykel yontar ve fırlatır
      for (let i = 0; i < 3; i++) { await s.a([{ yat: -14 }, { yat: 0 }], 160); s.sac('buz', 4, 60); } s.at('buz', 3, 320, { z0: 50, z1: 40, ara: 80, boy: 26, dag: 20 }); await s.dur(360); s.vur(6); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('parcala');
    },
    async ayaztilki(s) { // kuyruğuyla buz tozu savurur, can emer
      await s.a([{ t: .5, z: 20, yat: 30 }], 300); s.sac('buz', 12, 130); await s.a([{ t: 1, z: s.ust, yat: -20 }], 220, 'ease-in'); s.A.d.yat = 0; s.vur(6); const p = orta(s.D.el); FX.mermi(p, orta(s.A.el), '#9ae4ff', 300, 1.4); await s.son('sar');
    },
    async kristalgeyik(s) { // boynuzlarından kristal ışık yollar
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 380, 'ease-out'); s.at('isik', 5, 340, { z0: 50, z1: 40, ara: 60, boy: 18, dag: 30 }); await s.dur(380); s.vur(5); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar');
    },
    async donsovalye(s) { // kılıcını kaldırıp buz yarığı açar
      await s.a([{ z: 40, yat: -20 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 25 }], 200, 'ease-in'); s.A.d.yat = 0; const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#9ae4ff', 2, 320); s.vur(10); await s.son('ikiye', 13);
    },
    async buzorumcek(s) { // buz ağı fırlatır
      await s.a([{ z: 40 }], 260); s.at('kar', 5, 340, { z0: 50, z1: 40, ara: 50, boy: 22, dag: 20 }); await s.dur(380); s.sac('buz', 10, 120); s.vur(6); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sar');
    },
    async kargolem(s) { // iki yumrukla döver
      await s.a([{ t: .7, z: 10 }], 420, 'linear'); for (let i = 0; i < 2; i++) { await s.a([{ t: .95, z: 14, sx: 1.2 }], 140); FX.sars(8); s.vur(4); s.sac('buz', 6, 80); await s.a([{ t: .75, z: 10, sx: 1 }], 160); } await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('ez');
    },
    async buzuldev(s) { // yeri yarıp buz sütunları çıkarır
      await s.a([{ z: 50, sx: 1.25, sy: 1.25 }], 460, 'ease-out'); await s.a([{ z: 0, sx: 1.3, sy: 1 }], 200, 'ease-in'); FX.sars(18); s.at('buz', 6, 340, { t0: .5, z0: -10, z1: 40, ara: 40, boy: 30, dag: 50 }); await s.dur(380); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); await s.dur(120); }
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    async kuzeyisigi(s) { // gökyüzünü boyar, ışık perdesini indirir
      await s.a([{ z: 120, sx: 1.4, sy: 1.2 }], 520, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#5fe6c8', 3, 600); await s.dur(200); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, i % 2 ? '#9a7aff' : '#5fe6c8'); s.vur(5 + i * 2); await s.dur(180); }
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async ayazatli(s) { // dörtnala buz izi bırakarak geçer
      await s.a([{ t: -.1, z: 20 }], 240); s.at('kar', 6, 300, { t0: 0, t1: 1.2, z0: 10, z1: 10, ara: 30, dag: 20, boy: 20 }); await s.a([{ t: 1.3, z: 30, sx: 1.2 }], 300, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#9ae4ff', 1.8, 300); s.vur(11); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in');
      await s.son('ikiye', 15);
    },
    async sarkitejder(s) { // havalanır, sarkıt yağmuru indirir
      await s.a([{ z: 130, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); s.at('buz', 10, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 26 }); await s.dur(440); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(140); }
      await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.3 }], 240, 'ease-in'); await s.son('parcala', 18);
    },
    async donmusdag(s) { // sarsılır, çığ yollar
      for (let i = 0; i < 3; i++) { await s.a([{ sx: 1.05, sy: .96 }, { sx: 1, sy: 1 }], 160); FX.sars(4 + i * 3); } s.at('kar', 8, 420, { z0: 140, z1: 20, ara: 30, dag: 80, boy: 22 }); s.at('kaya', 4, 420, { z0: 140, z1: 20, ara: 60, dag: 70, boy: 20 }); await s.dur(460); FX.sars(20); s.vur(13);
      await s.son('ez', 20);
    },
    async tipiruhu(s) { // tipiye dönüşüp sarar
      await s.a([{ sx: .2, sy: .2, z: 40 }], 300); s.at('kar', 10, 360, { t0: .2, t1: 1, z0: 40, z1: 40, ara: 25, boy: 14, dag: 50 }); await s.dur(400); s.vur(8); await s.a([{ t: 1.1, z: 30, sx: 1, sy: 1 }], 220); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async karanasi(s) { // eteklerinden kar yağdırır
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 400, 'ease-out'); s.at('kar', 6, 340, { t0: 1, z0: 150, z1: 20, yay: 0, ara: 50, dag: 50, boy: 20 }); await s.dur(380); s.vur(7);
      await s.son('sar');
    },
    async buzkralice(s) { // tacını parlatır, buz kristali hapsine alır
      await s.a([{ z: 80, sx: 1.3, sy: 1.3 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#9ae4ff', 3, 600); await s.dur(200); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, '#bfefff', 1.6 + i * .4, 380); s.sac('buz', 8, 120); s.vur(5 + i * 2); await s.dur(180); } FX.mermi(orta(s.D.el), orta(s.A.el), '#9ae4ff', 300, 1.8);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 18);
    },
    // ---------- Demir ----------
    async civatabocek(s) { // vidalanır gibi dönerek dalar
      await s.a([{ t: .5, z: 20, yat: 360 }], 380, 'linear'); await s.a([{ t: 1, z: s.ust, yat: 720 }], 200, 'ease-in'); s.A.d.yat = 0; s.sac('demir', 6, 90); s.vur(2); await s.son('parcala');
    },
    async yaysican(s) { // yay gibi sıçrar
      await s.a([{ sy: .6, sx: 1.2 }], 160); await s.a([{ t: .6, z: 120, sy: 1.3, sx: .9 }], 320, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1, sx: 1 }], 200, 'ease-in'); s.vur(2); await s.son('sar');
    },
    async disliboc(s) { // dişlisini döndürüp çarpar
      await s.a([{ t: .7, z: 10, yat: 270 }], 420, 'linear'); await s.a([{ t: 1, z: s.ust, yat: 360 }], 160, 'ease-in'); s.A.d.yat = 0; s.sac('demir', 8, 100); s.vur(3); await s.son('ez');
    },
    async pasfare(s) { // pas tozu saçar
      await s.a([{ t: .6, z: 14 }], 320); s.sac('kum', 10, 120); s.vur(2); await s.a([{ t: 1, z: s.ust }], 180, 'ease-in'); await s.son('sar');
    },
    async buharkus(s) { // buhar püskürterek pike yapar
      await s.a([{ t: .3, z: 100 }], 380, 'ease-out'); s.at('buhar', 4, 320, { z0: 100, z1: 40, ara: 60, boy: 26 }); await s.a([{ t: 1, z: s.ust }], 260, 'ease-in'); s.vur(2); await s.son('sar');
    },
    async ocakgolem(s) { // göğsündeki ocaktan kor fırlatır
      await s.a([{ z: 20, sx: 1.15, sy: 1.15 }], 340); s.at('alev', 4, 320, { z0: 30, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(4); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('yak');
    },
    async tencerecin(s) { // kapağını fırlatır
      await s.a([{ z: 30 }], 260); s.at('kaya', 1, 340, { z0: 50, z1: 40, boy: 30, don: 720 }); await s.dur(360); FX.sars(6); s.vur(3); await s.son('ez');
    },
    async zemberek(s) { // kurulur kurulur, boşalınca fırlar
      for (let i = 0; i < 3; i++) await s.a([{ yat: -40 * (i + 1) }], 140); await s.a([{ t: 1, z: s.ust, yat: 360 }], 220, 'ease-in'); s.A.d.yat = 0; s.sac('demir', 10, 120); s.vur(3); await s.son('parcala');
    },
    async orsdev(s) { // çekicini örse vurur, kıvılcımlar yağar
      await s.a([{ z: 50, sx: 1.2, sy: 1.2 }], 400, 'ease-out'); await s.a([{ z: 0, sy: .9 }], 160, 'ease-in'); FX.sars(14); s.at('alev', 6, 320, { z0: 10, z1: 30, ara: 30, dag: 50, boy: 16 }); await s.dur(340); s.vur(6); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('ez', 13);
    },
    async buharejder(s) { // kıvrılarak buhar bulutu içinden sokar
      s.at('buhar', 6, 360, { t0: 0, t1: 1, z0: 20, z1: 20, ara: 40, boy: 26 }); await s.a([{ t: .4, x: -30, z: 20 }, { t: .8, x: 30, z: 20 }], 420); await s.a([{ t: 1, x: 0, z: s.ust }], 160, 'ease-in'); s.vur(8); await s.son('yut');
    },
    async saatkurmaci(s) { // saati durdurur, zamanı geri sarar
      await s.a([{ z: 40 }], 300); const p = orta(s.A.el); FX.halka(p.x, p.y, '#d8a060', 2.4, 600); await s.dur(300); s.at('disli', 3, 320, { z0: 50, z1: 40, ara: 80, boy: 24, don: 360 }); await s.dur(360); s.vur(5); await s.son('sar');
    },
    async paskurt(s) { // pas dişleriyle ısırır, gücü emer
      await s.a([{ t: .3, z: 20 }], 220); await s.a([{ t: 1.1, z: 30 }], 240, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(6); FX.mermi(q, orta(s.A.el), '#c8743a', 300, 1.4); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async makinekaplan(s) { // pistonlarıyla atılır
      await s.a([{ sx: .8, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.2, sy: .9 }], 220, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#ffb040', 1.8, 300); s.vur(10); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async mancinik(s) { // dev taş fırlatır
      await s.a([{ yat: -30 }], 300); await s.a([{ yat: 20 }], 120); s.A.d.yat = 0; s.at('kaya', 1, 520, { z0: 80, z1: 40, yay: 140, boy: 44, don: 360 }); await s.dur(540); FX.sars(14); s.vur(9); await s.son('ez', 14);
    },
    async kazanana(s) { // kaynayan kazanından buhar savurur
      await s.a([{ z: 30, sx: 1.1, sy: 1.1 }], 380); s.at('buhar', 5, 340, { z0: 50, z1: 40, ara: 60, boy: 26 }); await s.dur(380); s.vur(5); await s.son('sar');
    },
    async demirkaplumba(s) { // kabuğuna çekilip top gibi çarpar
      await s.a([{ sx: .7, sy: .7 }], 200); await s.a([{ t: 1, z: s.ust, yat: 540, sx: .8, sy: .8 }], 400, 'ease-in'); s.A.d.yat = 0; FX.sars(10); s.vur(6); await s.a([{ sx: 1, sy: 1 }], 160); await s.son('ez');
    },
    async buharkale(s) { // bacalarından buhar, kapısından gülleler
      await s.a([{ z: 30, sx: 1.2, sy: 1.2 }], 420, 'ease-out'); s.at('buhar', 6, 360, { z0: 120, z1: 120, ara: 40, dag: 60, boy: 30 }); s.at('kaya', 3, 380, { z0: 40, z1: 40, ara: 120, boy: 26 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); FX.sars(8); await s.dur(130); }
      await s.a([{ sx: 1, sy: 1 }], 200); await s.son('parcala', 15);
    },
    async celikkartal(s) { // çelik tüylerini yağdırır
      await s.a([{ z: 130, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('tuy', 10, 360, { t0: .95, z0: 150, z1: 20, yay: 0, ara: 30, dag: 60, boy: 22 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); await s.dur(130); }
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('ikiye', 15);
    },
    async demirsovalye(s) { // kalkanıyla iter, kılıcıyla keser
      await s.a([{ t: .8, z: 10 }], 360); FX.sars(6); await s.a([{ t: .95, z: 40, yat: -20 }], 180); await s.a([{ t: 1, z: s.ust, yat: 25 }], 160, 'ease-in'); s.A.d.yat = 0; const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#ffb040', 2, 320); s.vur(11); await s.son('ikiye', 15);
    },
    async devcark(s) { // yerden yuvarlanıp ezer
      await s.a([{ t: -.1, z: 10 }], 240); await s.a([{ t: 1, z: s.ust, yat: 720, sx: 1.3, sy: 1.3 }], 520, 'ease-in'); s.A.d.yat = 0; FX.sars(20); s.sac('demir', 18, 160); s.vur(13); await s.a([{ sx: 1, sy: 1 }], 200);
      await s.son('ez', 20);
    },
    async buhartren(s) { // düdük çalar, raylardan gelir
      SES.cal('isik', .8); await s.a([{ t: -.2, z: 10 }], 300); s.at('buhar', 6, 420, { t0: 0, t1: 1.1, z0: 60, z1: 60, ara: 40, boy: 30 }); await s.a([{ t: 1.25, z: 20, sx: 1.3 }], 320, 'ease-in'); FX.sars(18); s.vur(12); await s.a([{ t: 1, z: s.ust, sx: 1 }], 220, 'ease-in');
      await s.son('firlat', 16);
    },
    async otomaton(s) { // göğsündeki çark açılır, ışın yollar
      await s.a([{ z: 50, sx: 1.15, sy: 1.15 }], 420, 'ease-out'); const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffc84a', 2, 500); await s.dur(260); const q = orta(s.D.el); FX.isin(q.x, q.y, '#ffc84a'); s.vur(8); s.at('disli', 2, 320, { z0: 50, z1: 40, ara: 90, boy: 22, don: 360 }); await s.dur(340);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala');
    },
    async demircibaba(s) { // çekicini savurup kıvılcım fırtınası çıkarır
      await s.a([{ z: 40, yat: -30 }], 340); await s.a([{ yat: 30 }], 160); s.A.d.yat = 0; s.at('alev', 8, 300, { z0: 40, z1: 40, ara: 25, dag: 40, boy: 16 }); await s.dur(320); s.vur(7); await s.son('ez');
    },
    async demirhan(s) { // tacını kaldırır, dev çarklar yağdırır
      await s.a([{ z: 80, sx: 1.3, sy: 1.3 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffc84a', 3, 600); await s.dur(200); s.at('disli', 6, 420, { t0: 1, z0: 170, z1: 20, yay: 0, ara: 60, dag: 60, boy: 30, don: 720 }); await s.dur(460); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); FX.sars(8); await s.dur(150); } FX.mermi(orta(s.D.el), orta(s.A.el), '#ffc84a', 300, 1.8);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('ez', 18);
    },
    // ---------- Rüya ve Orman ----------
    async uykukedi(s) { // mırlayarak pençe atar
      await s.a([{ t: .3, z: 16 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); s.sac('ruya', 8, 100); s.vur(2); await s.son('sar');
    },
    async yastikcin(s) { // kabarıp üstüne çöker
      await s.a([{ t: .5, z: 110 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1.2 }], 220, 'ease-in'); FX.sars(8); s.sac('ruya', 10, 110); s.vur(3); await s.son('ez');
    },
    async dusbalon(s) { // patlar, pırıltı saçar
      await s.a([{ t: .5, z: 110 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1.2 }], 220, 'ease-in'); FX.sars(8); s.sac('ruya', 10, 110); s.vur(2); await s.son('ez');
    },
    async yildiztoz(s) { // yıldız tozu savurur
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yildiz', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(2); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async horlayanayi(s) { // horlayarak devrilir
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('ruya', 16, 150); s.vur(4); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async gecelamba(s) { // ışığını yakar
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#d888f0', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#d888f0'); s.vur(2 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async dusbocek(s) { // uyku tozu serper
      await s.a([{ t: .6, z: 20 }], 300); s.at('yildiz', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(2); const q = orta(s.D.el); FX.halka(q.x, q.y, '#d888f0', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async sayankoyun(s) { // çitin üstünden atlar
      await s.a([{ t: .5, z: 110 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1.2 }], 220, 'ease-in'); FX.sars(8); s.sac('ruya', 10, 110); s.vur(2); await s.son('ez');
    },
    async kabusat(s) { // kâbus gibi dalar
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#d888f0', 1.8, 300); s.vur(8); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async aynauyku(s) { // aynasında düş gösterir
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#d888f0', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#d888f0'); s.vur(3 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async uykuperisi(s) { // asasından yıldız yollar
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yildiz', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(4); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async rengarenkbalik(s) { // renk saçarak süzülür
      await s.a([{ t: .3, z: 16 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); s.sac('ruya', 8, 100); s.vur(5); await s.son('sar');
    },
    async masalci(s) { // masal kitabını açar
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yildiz', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(5); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async hayaletyorgan(s) { // üstüne kapanır
      await s.a([{ t: .6, z: 20 }], 300); s.at('yildiz', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(5); const q = orta(s.D.el); FX.halka(q.x, q.y, '#d888f0', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async saatsiz(s) { // zamanı eritir
      await s.a([{ t: .6, z: 20 }], 300); s.at('yildiz', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(5); const q = orta(s.D.el); FX.halka(q.x, q.y, '#d888f0', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async zamansizcocuk(s) { // zamanı atlar
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#d888f0', 1.8, 300); s.vur(9); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async dusdev(s) { // düş bulutuyla ezer
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('ruya', 16, 150); s.vur(12); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async kabuskral(s) { // kâbus ışını yollar
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#d888f0', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#d888f0'); s.vur(5 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async yildizkus(s) { // yıldız yağdırır
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('yildiz', 9, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 24 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); await s.dur(130); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    async uykudevi(s) { // esneyerek devrilir
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('ruya', 16, 150); s.vur(13); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async aysen(s) { // ay ışığı indirir
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#d888f0', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#d888f0'); s.vur(4 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async dusdokumaci(s) { // düş ipliğiyle sarar
      await s.a([{ t: .6, z: 20 }], 300); s.at('yildiz', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(7); const q = orta(s.D.el); FX.halka(q.x, q.y, '#d888f0', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async gokkusagiyilan(s) { // gökkuşağı gibi sokar
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#d888f0', 1.8, 300); s.vur(10); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async ruyakral(s) { // rüya yağmuru indirir
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('yildiz', 9, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 24 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(130); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    async mantarcik(s) { // zıplayarak tos vurur
      await s.a([{ t: .3, z: 16 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); s.sac('orman', 8, 100); s.vur(2); await s.son('sar');
    },
    async yaprakbocek(s) { // yaprağını kapatır
      await s.a([{ t: .5, z: 110 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1.2 }], 220, 'ease-in'); FX.sars(8); s.sac('orman', 10, 110); s.vur(3); await s.son('ez');
    },
    async sincapcin(s) { // fındık fırlatır
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yaprak', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(2); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async kurbagaprens(s) { // zıplayıp dili ile çarpar
      await s.a([{ t: .5, z: 110 }], 340, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: 1.2 }], 220, 'ease-in'); FX.sars(8); s.sac('orman', 10, 110); s.vur(3); await s.son('ez');
    },
    async dikendiken(s) { // dikenleriyle yuvarlanır
      await s.a([{ t: .3, z: 16 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); s.sac('orman', 8, 100); s.vur(3); await s.son('sar');
    },
    async agackakan(s) { // gagasıyla oyar
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#9ae070', 1.8, 300); s.vur(3); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async yosuntas(s) { // yuvarlanıp ezer
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('orman', 16, 150); s.vur(4); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async atesbocegi(s) { // ışığını parlatır
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#9ae070', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#9ae070'); s.vur(2 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async yaslimese(s) { // dallarını indirir
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('orman', 16, 150); s.vur(6); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async geyikruhu(s) { // boynuzlarından ışık saçar
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#9ae070', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#9ae070'); s.vur(3 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async sarmasik(s) { // dolanıp sıkar
      await s.a([{ t: .6, z: 20 }], 300); s.at('yaprak', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(5); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9ae070', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async balayi(s) { // bal kovanıyla vurur
      await s.a([{ t: .3, z: 16 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); s.sac('orman', 8, 100); s.vur(7); await s.son('sar');
    },
    async mantarkral(s) { // spor bulutu yollar
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yaprak', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(5); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async kokcin(s) { // köklerle bağlar
      await s.a([{ t: .6, z: 20 }], 300); s.at('yaprak', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(4); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9ae070', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async cicekana(s) { // çiçek yaprakları savurur
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 320); s.at('yaprak', 4, 320, { z0: 50, z1: 40, ara: 60, boy: 22 }); await s.dur(360); s.vur(4); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('sar');
    },
    async kurtpatisi(s) { // ağaçların arasından dalar
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#9ae070', 1.8, 300); s.vur(10); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async ormanbekcisi(s) { // baltasını savurur
      await s.a([{ sx: .85, sy: 1.1 }], 200); await s.a([{ t: 1.15, z: 30, sx: 1.15, sy: .9 }], 230, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#9ae070', 1.8, 300); s.vur(11); await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 200, 'ease-in'); await s.son('ikiye', 13);
    },
    async devagac(s) { // kökleriyle yeri yarar
      await s.a([{ z: 60, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.1 }], 240, 'ease-in'); FX.sars(20); s.sac('orman', 16, 150); s.vur(13); await s.a([{ sx: 1, sy: 1 }], 200); await s.son('ez', 20);
    },
    async ormanruhu(s) { // ormanın ışığını çağırır
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#9ae070', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#9ae070'); s.vur(4 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async yesilejder(s) { // yaprak nefesi püskürtür
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('yaprak', 9, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 24 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(130); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    async karaorman(s) { // karanlığıyla yutar
      await s.a([{ t: .6, z: 20 }], 300); s.at('yaprak', 6, 340, { t0: .6, t1: 1, z0: 30, z1: 30, ara: 30, boy: 18, dag: 40 }); await s.dur(380); s.vur(8); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9ae070', 1.8, 400); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async yaprakfirtina(s) { // yaprak fırtınası koparır
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('yaprak', 9, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 24 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); await s.dur(130); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    async ormanana(s) { // ormanı uyandırır
      await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 440, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#9ae070', 2.6, 500); await s.dur(220); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#9ae070'); s.vur(4 + i * 2); await s.dur(170); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('sar', 15);
    },
    async yesilhan(s) { // ormanın tacını parlatır
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); s.at('yaprak', 9, 380, { t0: .95, z0: 160, z1: 20, yay: 0, ara: 30, dag: 60, boy: 24 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(130); } await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('parcala', 15);
    },
    // ---------- konuşan karakterler ----------
    async ozan(s) { // sazını çalar, notalar düşmana uçar
      await s.konus(s.A, '♪ Vur da sazım dile gelsin! ♪', 1200); await s.a([{ t: .2, z: 30, yat: -8 }, { t: .2, z: 30, yat: 8 }, { t: .25, z: 34, yat: 0 }], 520);
      s.at('isik', 7, 320, { z0: 40, z1: 40, ara: 60, boy: 16, dag: 30 }); await s.dur(380); for (let i = 0; i < 3; i++) { s.vur(2); await s.dur(120); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sar');
    },
    async huysuz(s) { // söylene söylene yürür, iki tokat atar
      await s.konus(s.A, 'Of... bunu da ben mi yapacağım?', 1300); await s.a([{ t: .3, z: 6, yat: -6 }, { t: .55, z: 2, yat: 6 }, { t: .8, z: 6, yat: -4 }], 900, 'linear');
      for (let i = 0; i < 2; i++) { await s.a([{ t: .92, z: 10, yat: i ? 18 : -18 }], 120); s.vur(3); await s.a([{ t: .8, z: 6, yat: 0 }], 140); }
      await s.konus(s.A, 'İşte, oldu mu? Mutlu musunuz?', 1000); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async falci(s) { // fincanı çevirir, kehaneti ışın olur
      await s.konus(s.A, 'Bunu görmüştüm!', 1000); await s.a([{ z: 50, sx: 1.1, sy: 1.1 }], 400, 'ease-out');
      s.at('isik', 5, 380, { z0: 50, z1: 45, ara: 80, boy: 22, dag: 20 }); await s.dur(440); for (let i = 0; i < 2; i++) { s.vur(3); await s.dur(140); }
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 240, 'ease-in'); await s.son('sar');
    },
    async kuzgun(s) { // şakayla dikkat dağıtır, arkadan dalar
      await s.konus(s.A, 'Arkana bak! ... Gak, kandırdım!', 1300); await s.a([{ t: .1, z: 90, yat: -20 }], 360, 'ease-out');
      await s.a([{ t: 1, z: s.ust, yat: 30 }], 200, 'ease-in'); s.vur(4); await s.dur(100); await s.son('sar');
    },
    // ---------- Bay Kare ----------
    async baykare(s) { // telefonla birini arar; arkadan silahlı ajanlar gelir ve ateş eder; sonra dikkatlice geri çekilir
      const { A } = s, hy = A.h;
      SES.sahne('baykaresal'); // havalı ajan müziği, masanın müziğinin yerine geçer
      await s.sinema(true);
      await s.a([{ z: 4, yat: -4 }], 260);
      const tel = s.nesne('telefon', 24, { t: -.01, x: 26, z: hy * .62, sx: 0, sy: 0 });
      await s.git(tel, [{ t: -.01, x: 24, z: hy * .66, sx: 1, sy: 1, yat: -14 }], 280, 'ease-out');
      for (let i = 0; i < 2; i++) { SES.cal('zil', .7); s.git(tel, [{ ...tel.d, x: 22, yat: -24 }, { ...tel.d, x: 26, yat: -4 }, { ...tel.d, x: 24, yat: -14 }], 300); await s.dur(420); }
      await s.konus(A, 'Alo... Çocuklar, iş var.', 1400);
      // ajanlar arkadan (aşağıdan) yürüyerek gelir, yanına dizilir
      const yer = [[70, .05], [70, .22], [150, .1], [150, .28]], aj = yer.map(([x, t]) => s.nesne('ajan', 70, { t, x: x + 260, z: 0, sx: .8, sy: .8 }, .7));
      await Promise.all(aj.map(async (c, i) => {
        await s.dur(i * 120); const [x, t] = yer[i];
        for (let k = 1; k <= 4; k++) { SES.cal('tik', .3); await s.git(c, [{ t, x: x + 260 - (k - .5) * 65, z: 7, sx: .8 + k * .05, sy: .8 + k * .05 }, { t, x: x + 260 - k * 65, z: 0, sx: .8 + k * .05, sy: .8 + k * .05 }], 250); }
      }));
      await s.a([{ yat: 0, z: 0 }], 160);
      await s.konus(A, 'Şimdi!', 650);
      const ates = (hd, ms = 210) => Promise.all(aj.map(async (c, i) => { // bütün ajanlar bir yaylım ateşi açar
        await s.dur(i * 50); const p = orta(c.el); SES.cal('ates', .7); FX.parla(p.x, p.y - c.h * .2, '#ffe066', .9, 150);
        s.git(c, [{ ...c.d, yat: -7, z: 3 }, { ...c.d, yat: 0, z: 0 }], 150);
        const b = s.nesne('kursun', 16, { t: c.d.t + .04, x: c.d.x, z: c.h * .62 }); await s.git(b, [hd()], ms, 'linear'); b.el.remove();
      }));
      s.kareKalkan = async (K, n) => { // tepsi araya girerse: "Demek iki kişisiniz ha?" der, daha çok adam çağırır
        await s.dur(250); await s.konus(A, 'Demek iki kişisiniz ha?', 1500);
        SES.cal('zil', .7); await s.git(tel, [{ ...tel.d, x: 22, yat: -24 }, { ...tel.d, x: 24, yat: -14 }], 300);
        await s.konus(A, 'Çocuklar, daha çok adam lazım!', 1300);
        const yer2 = [[110, -.04], [190, .02], [190, .2]], yeni = yer2.map(([x, t]) => s.nesne('ajan', 70, { t, x: x + 260, z: 0, sx: .8, sy: .8 }, .7));
        await Promise.all(yeni.map(async (c, i) => { await s.dur(i * 110); const [x, t] = yer2[i]; for (let k = 1; k <= 4; k++) { SES.cal('tik', .3); await s.git(c, [{ t, x: x + 260 - (k - .5) * 65, z: 7, sx: .8 + k * .05, sy: .8 + k * .05 }, { t, x: x + 260 - k * 65, z: 0, sx: .8 + k * .05, sy: .8 + k * .05 }], 230); } }));
        aj.push(...yeni); await s.konus(A, 'Önce şu tepsi.', 800);
        for (let r = 0; r < 2; r++) { await ates(() => ({ t: K.d.t, x: K.d.x + (Math.random() - .5) * 30, z: 30 + Math.random() * 30 }), 200); const q = orta(K.el); FX.parla(q.x, q.y, '#fff', 1.2, 200); s.git(K, [{ ...K.d, yat: r ? 12 : -12 }, { ...K.d }], 180); await s.dur(120); }
        const q = orta(K.el); SES.cal('kir', .9); FX.sars(14); FX.sac(q.x, q.y, 'cam', 26, 190); FX.parla(q.x, q.y, '#fff', 1.8, 320); FX.sayi(q.x, q.y - 34, -n);
        await s.git(K, [{ ...K.d, sx: 1.3, sy: 1.3 }, { ...K.d, sx: 0, sy: 0 }], 260); K.el.remove();
        await s.konus(A, 'Şimdi asıl hedef!', 800); await ates(() => ({ t: .97, x: (Math.random() - .5) * 24, z: s.ust * .5 })); s.vur(10);
      };
      for (let r = 0; r < 3; r++) { // üç yaylım ateşi
        await Promise.all(aj.map(async (c, i) => {
          await s.dur(i * 60); const p = orta(c.el); SES.cal('ates', .7); FX.parla(p.x, p.y - c.h * .2, '#ffe066', .9, 150);
          s.git(c, [{ ...c.d, yat: -7, z: 3 }, { ...c.d, yat: 0, z: 0 }], 150);
          const b = s.nesne('kursun', 16, { t: c.d.t + .04, x: c.d.x, z: c.h * .62 }); await s.git(b, [{ t: .97, x: (Math.random() - .5) * 24, z: s.ust * .5 }], 210, 'linear'); b.el.remove();
        }));
        s.vur(4 + r * 2); await s.dur(170);
      }
      await s.son('parcala', 13);
      // telefonu kapatır, ajanlar çekilir, kendisi parmak uçlarında geri gider
      s.git(tel, [{ ...tel.d, sx: 0, sy: 0 }], 220).then(() => tel.el.remove());
      s.konus(A, 'Teşekkürler beyler.', 1200);
      aj.forEach((c, i) => s.dur(i * 90).then(() => s.git(c, [{ ...c.d, x: c.d.x + 120, z: 6 }, { ...c.d, x: c.d.x + 260, z: 0, sx: .7, sy: .7 }, { ...c.d, x: c.d.x + 360, sx: 0, sy: 0 }], 900)).then(() => c.el.remove()));
      for (let k = 0; k < 3; k++) { SES.cal('tik', .25); await s.a([{ t: -.035 * (k + .5), z: 5, yat: k % 2 ? 7 : -7 }, { t: -.035 * (k + 1), z: 0, yat: 0 }], 340); await s.dur(140); }
      await s.dur(300); await s.sinema(false); SES.sahne(null);
    },
    // ---------- Ateş ----------
    async korkedi(s) { // kor gibi parlayan patilerle tırmalar
      await s.a([{ t: .9, z: 40, sy: .8 }], 300); for (const y of [1, -1, 1]) { await s.a([{ t: .95, x: 14 * y, z: 20, yat: 20 * y }], 110); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.sac('ates', 5, 70); s.vur(3); } s.A.d.yat = 0;
      await s.son('yak');
    },
    async kivilcimbocek(s) { // kıvılcım saçarak vızıldar
      await s.a([{ t: .3, x: 30, z: 60 }, { t: .5, x: -30, z: 70 }, { t: .6, x: 0, z: 60 }], 480); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.mermi(orta(s.A.el), q, '#ffb040', 180, 1.4); await s.dur(110); s.vur(3 + i); }
      await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('yak');
    },
    async lavkaplumba(s) { // kabuğuna çekilip lav gibi kayar
      await s.a([{ sy: .6, sx: 1.2 }], 300); await s.a([{ t: .96, z: 0, sy: .6, sx: 1.2, don: 360 }], 520, 'ease-in'); s.A.d.don = 0; s.vur(8); s.sac('ates', 12, 120);
      await s.son('ez');
    },
    async dumanyilan(s) { // dumanla sarar, zehirli soluk verir
      await s.a([{ t: .3, x: 40, z: 40, yat: 20 }, { t: .6, x: -30, z: 40, yat: -20 }], 520); s.at('buhar', 6, 340, { z0: 50, z1: 30, ara: 50, dag: 50, boy: 30 }); await s.dur(380); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9be83a', 1.8, 400); s.vur(7);
      await s.son('sar');
    },
    async magmabalik(s) { // lavdan sıçrayıp ısırır
      await s.a([{ z: -30, sy: .5 }], 260); s.sac('ates', 14, 140); await s.a([{ t: .6, z: 160, sy: 1.1, yat: -20 }], 420, 'ease-out'); await s.a([{ t: 1, z: s.ust, yat: 20 }], 200, 'ease-in'); s.vur(9);
      await s.son('sel');
    },
    async atessemender(s) { // alev dilini kamçılar
      await s.a([{ yat: -14 }], 220); for (let i = 0; i < 3; i++) { s.at('alev', 1, 220, { z0: 30, z1: 30, yay: 0, boy: 30 }); await s.dur(170); s.vur(3 + i); } s.A.d.yat = 0;
      await s.son('yak');
    },
    async mangalcin(s) { // közlerini savurur
      await s.a([{ z: 70, sx: 1.2, sy: 1.2 }], 420, 'ease-out'); s.at('alev', 6, 340, { z0: 70, z1: 30, ara: 50, dag: 60, boy: 24 }); await s.dur(380); s.vur(7);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak');
    },
    async kulkuzgun(s) { // kül bulutundan pike yapar
      await s.a([{ t: .4, z: 140 }], 420, 'ease-out'); s.at('buhar', 4, 300, { t0: .4, z0: 140, z1: 60, ara: 40, dag: 40, boy: 30 }); await s.a([{ t: 1, z: s.ust, sx: 1.2 }], 180, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(8);
      await s.son('parcala');
    },
    async volkankurbaga(s) { // sırtındaki kraterden lav fışkırtır
      await s.a([{ sy: .8, sx: 1.2 }], 260); s.at('kaya', 4, 360, { z0: 90, z1: 30, ara: 60, dag: 60, boy: 18 }); s.at('alev', 4, 360, { z0: 90, z1: 30, ara: 60, dag: 60, boy: 22 }); await s.dur(400); await s.a([{ t: .95, z: 30, sy: 1 }], 160, 'ease-in'); s.vur(9);
      await s.son('ez');
    },
    async ocakbekci(s) { // ağzını açar, ocağın alevini üfler
      await s.a([{ sx: 1.15, sy: 1.15 }], 320); s.at('alev', 10, 340, { z0: 40, z1: 30, ara: 30, dag: 40, boy: 30 }); await s.dur(420); for (let i = 0; i < 2; i++) { s.vur(4 + i * 2); await s.dur(140); }
      await s.son('yak');
    },
    async koraslan(s) { // kükreyip alev yelesiyle atılır
      await s.a([{ sx: 1.2, sy: 1.2 }], 260); SES.cal('ofke', .7); const p = orta(s.A.el); FX.halka(p.x, p.y, '#ff7a1a', 2.4, 480); await s.dur(200); await s.a([{ t: .96, z: 40, sx: 1.3 }], 220, 'ease-in'); s.vur(10); s.sac('ates', 16, 150);
      await s.son('firlat', 14);
    },
    async alevcicek(s) { // taç yapraklarından ışık saçar
      await s.a([{ don: 360 }], 520); s.A.d.don = 0; const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffd040', 2.2, 460); s.at('isik', 3, 260, { yay: 0, ara: 70, boy: 50 }); await s.dur(320); s.vur(7);
      await s.son('yak');
    },
    async komurgolem(s) { // yumruğunu yere vurur, kor taşları fırlar
      await s.a([{ t: .3, z: 60, sy: 1.1 }], 360, 'ease-out'); await s.a([{ t: .4, z: 0, sy: .8 }], 140, 'ease-in'); FX.sars(14); s.at('kaya', 6, 320, { t0: .4, z0: 20, z1: 30, ara: 40, dag: 70, boy: 20 }); await s.dur(360); s.vur(9);
      await s.son('parcala');
    },
    async kizginboga(s) { // toynağını yere sürter, boynuzlarıyla deler
      for (let i = 0; i < 2; i++) { await s.a([{ t: -.06, z: 4 }, { t: 0, z: 0 }], 200); s.sac('ates', 4, 60); } await s.a([{ t: 1.2, z: 20, sx: 1.2 }], 280, 'ease-in'); FX.sars(16); s.vur(11); await s.a([{ t: 1, z: s.ust }], 200);
      await s.son('firlat', 16);
    },
    async demircidev(s) { // örsünde döver, kıvılcımlar uçuşur
      for (let i = 0; i < 3; i++) { await s.a([{ yat: -20, z: 10 }, { yat: 10, z: 0 }], 260); SES.cal('carp', .5); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffd040', 1, 160); s.sac('ates', 6, 80); } s.A.d.yat = 0; await s.a([{ t: 1, z: s.ust, sx: 1.3 }], 220, 'ease-in'); s.vur(10);
      await s.son('yassi');
    },
    async kulkralice(s) { // külden tahtını kurar, canını emer
      await s.a([{ z: 60, sx: 1.1, sy: 1.1 }], 420, 'ease-out'); s.at('buhar', 8, 340, { z0: 60, z1: 20, ara: 30, dag: 60, boy: 24 }); await s.dur(380); s.vur(7); FX.mermi(orta(s.D.el), orta(s.A.el), '#ff7a1a', 300, 1.8);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sar');
    },
    async lavdev(s) { // lav kollarını savurur
      await s.a([{ sx: 1.3, sy: 1.3, z: 20 }], 420, 'ease-out'); for (const y of [1, -1]) { await s.a([{ t: .9, x: 20 * y, yat: 20 * y }], 200, 'ease-in'); s.sac('ates', 12, 130); s.vur(6); } s.A.d.yat = 0; await s.a([{ t: 1, x: 0, z: s.ust, sx: 1.5, sy: 1.2 }], 220, 'ease-in'); FX.sars(18);
      await s.son('ez', 16);
    },
    async korkus(s) { // kanatlarını açar, alev yağmuru indirir
      await s.a([{ t: .4, z: 140, sx: 1.3, sy: 1.3 }], 480, 'ease-out'); s.at('alev', 12, 360, { t0: .9, z0: 140, z1: 20, yay: 0, ara: 30, dag: 70, boy: 26 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i * 2); await s.dur(130); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak', 15);
    },
    async alevatli(s) { // dörtnala alev izi bırakarak geçer
      await s.a([{ t: -.1, z: 20 }], 240); s.at('alev', 6, 300, { t0: 0, t1: 1.2, z0: 10, z1: 10, ara: 30, dag: 20, boy: 26 }); await s.a([{ t: 1.3, z: 30, sx: 1.2 }], 300, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#ff7a1a', 1.8, 300); s.vur(11); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in');
      await s.son('ikiye', 15);
    },
    async lavejder(s) { // havalanır, lav nefesi püskürtür
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); s.at('alev', 10, 380, { z0: 110, z1: 20, ara: 30, dag: 50, boy: 36 }); s.at('kaya', 4, 400, { z0: 110, z1: 20, ara: 70, dag: 60, boy: 18 }); await s.dur(440); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(140); }
      await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.3 }], 240, 'ease-in'); await s.son('yak', 18);
    },
    async yanardag(s) { // uyanır, patlar, lav taşları yağdırır
      for (let i = 0; i < 3; i++) { await s.a([{ sx: 1.05, sy: .96 }, { sx: 1, sy: 1 }], 160); FX.sars(4 + i * 3); } const p = orta(s.A.el); FX.parla(p.x, p.y - 30, '#ff7a1a', 3, 500); s.at('kaya', 10, 420, { z0: 160, z1: 20, ara: 30, dag: 80, boy: 22 }); s.at('alev', 8, 420, { z0: 160, z1: 20, ara: 40, dag: 80, boy: 30 }); await s.dur(460); FX.sars(20); s.vur(13);
      await s.son('ez', 20);
    },
    async alevgolge(s) { // gölge gibi kaybolup arkadan yakar
      await s.a([{ sx: .1, sy: .1, z: 0 }], 300); await s.dur(220); await s.a([{ t: 1.15, z: 30, sx: 1, sy: 1 }], 200); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9be83a', 1.8, 400); FX.parla(q.x, q.y, '#ff5a1a', 1.8, 300); s.vur(9); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in');
      await s.son('yak');
    },
    async ocakana(s) { // ocağını harlar, sıcacık közler gönderir
      await s.a([{ z: 40, sx: 1.1, sy: 1.1 }], 400, 'ease-out'); s.at('alev', 5, 320, { z0: 40, z1: 30, ara: 60, dag: 40, boy: 24 }); await s.dur(360); s.vur(7);
      await s.son('yak');
    },
    async atesefendi(s) { // ateş tacını parlatır, alev sütunu indirir
      await s.a([{ z: 80, sx: 1.3, sy: 1.3 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ff7a1a', 3, 600); await s.dur(200); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#ff9a40'); s.at('alev', 3, 260, { t0: 1, z0: 160, z1: 20, yay: 0, ara: 30, dag: 20, boy: 30 }); s.vur(5 + i * 2); await s.dur(180); } FX.mermi(orta(s.D.el), orta(s.A.el), '#ffd040', 300, 1.8);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak', 18);
    },
    async sonsuzel(s) { // yükselir, beş taş tek tek yanar, parmaklarını kenetler ve ışın yollar
      s.sinema(true); await s.a([{ z: 80, sx: 1.3, sy: 1.3 }], 520, 'ease-out'); const p = orta(s.A.el);
      for (const [i, c] of ['#ff2a3a', '#2ad86a', '#b060ff', '#ff8a2a', '#2ab8e8'].entries()) { FX.parla(p.x + (i - 2) * 16, p.y - 10, c, 1.6, 420); FX.halka(p.x, p.y, c, 1.4 + i * .4, 460); SES.cal('isik', .6, 1 + i * .12); await s.dur(170); }
      await s.a([{ sy: 1.1, sx: 1.45 }, { sx: 1.3, sy: 1.3 }], 240); FX.sars(10); const q = orta(s.D.el); FX.isin(q.x, q.y, '#ff4a5a'); FX.mermi(p, q, '#ffe0f0', 320, 3); await s.dur(300); s.vur(10); FX.parla(q.x, q.y, '#fff', 3, 500);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 240, 'ease-in'); s.sinema(false); await s.son('parcala', 20);
    },
    // ---------- Şenlik ----------
    async karperi(s) { // süzülür, kar taneleri savurur
      await s.a([{ t: .4, z: 70 }], 380, 'ease-out'); s.at('isik', 6, 300, { z0: 70, z1: 40, ara: 55, boy: 18, dag: 40 }); await s.dur(320); for (let i = 0; i < 3; i++) { s.vur(3); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sar');
    },
    async camcin(s) { // süs toplarını tek tek fırlatır
      await s.a([{ sy: 1.15, sx: .9 }], 260); s.at('yildiz', 6, 340, { ara: 60, boy: 22, dag: 40 }); await s.dur(420); s.vur(6); await s.dur(160); s.vur(7);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('ez');
    },
    async ayazcin(s) { // kar fırtınası koparır, rakibi buza keser
      s.sinema(true); await s.a([{ z: 70, sx: 1.25, sy: 1.25 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#bfe8ff', 3, 600); s.at('bulut', 4, 420, { z0: 90, z1: 40, ara: 70, dag: 60, boy: 40 }); s.at('isik', 10, 380, { z0: 90, z1: 30, ara: 40, dag: 60, boy: 16 }); await s.dur(520);
      const q = orta(s.D.el); FX.halka(q.x, q.y, '#bfe8ff', 2.6, 600); FX.sars(12); s.vur(10); await s.dur(200); s.sinema(false); await s.son('sar', 16);
    },
    async sekercin(s) { // şeker yağmuru
      await s.a([{ t: .5, z: 60, don: 360 }], 420); s.A.d.don = 0; s.at('para', 5, 300, { z0: 60, z1: 30, ara: 50, boy: 16 }); await s.dur(360); s.vur(3);
      await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('firlat');
    },
    async davulayi(s) { // davulu gümletir, ses dalgaları yollar
      for (let i = 0; i < 3; i++) { await s.a([{ sy: .85, sx: 1.12 }, { sy: 1, sx: 1 }], 160); const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffd84a', 1.6 + i * .5, 420); FX.sars(4 + i * 3); }
      s.at('dalga', 3, 360, { ara: 90, boy: 40, z0: 30, z1: 30, yay: 10 }); await s.dur(440); s.vur(9); await s.son('ez', 15);
    },
    async hilalkus(s) { // hilalin ucundan yıldız saçarak dalar
      await s.a([{ t: .2, z: 110, x: 30 }], 440, 'ease-out'); s.at('yildiz', 5, 320, { t0: .2, z0: 110, z1: 30, ara: 50, boy: 18 }); await s.dur(380); s.vur(5);
      await s.a([{ t: 1, z: s.ust, x: 0, yat: -20 }], 220, 'ease-in'); s.A.d.yat = 0; await s.son('parcala', 15);
    },
    async kinakedi(s) { // kınalı patilerle tırmalar
      await s.a([{ t: .9, z: 40, sy: .8 }], 280); for (const y of [1, -1]) { await s.a([{ t: .95, x: 12 * y, z: 20, yat: 18 * y }], 110); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.sac('senlik', 5, 70); s.vur(3); } s.A.d.yat = 0;
      await s.son('ikiye');
    },
    async lokumgolem(s) { // ağır adımlarla gelip pudra şekeriyle ezer
      for (let i = 0; i < 2; i++) { await s.a([{ t: .3 + i * .3, z: 10 }], 260); FX.sars(5); } await s.a([{ t: .9, z: 70, sy: 1.15 }], 280, 'ease-out'); await s.a([{ t: 1, z: s.ust, sy: .8, sx: 1.2 }], 180, 'ease-in');
      const q = orta(s.D.el); FX.parla(q.x, q.y, '#ffe0f0', 2.6, 500); await s.son('yassi', 15);
    },
    async altinkoc(s) { // geri çekilir, altın boynuzlarıyla toslar
      await s.a([{ t: -.15, z: 10, yat: -10 }], 340, 'ease-out'); await s.dur(120); await s.a([{ t: 1.02, z: 10, yat: 6 }], 220, 'ease-in'); const q = orta(s.D.el); FX.parla(q.x, q.y, '#ffd84a', 3, 500); FX.halka(q.x, q.y, '#ffd84a', 2.4); FX.sars(16); s.A.d.yat = 0;
      await s.son('firlat', 18);
    },
    async atesatlayan(s) { // ateşin üstünden atlayıp yukarıdan iner
      const p = orta(s.A.el); FX.isin(p.x, p.y, '#ff9a40'); await s.a([{ t: .5, z: 120, don: 360 }], 460, 'ease-out'); s.A.d.don = 0; s.at('alev', 3, 260, { t0: .5, z0: 120, z1: 30, ara: 60, boy: 24 });
      await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('yak');
    },
    async bahargeyik(s) { // çiçek açtırır, boynuzlarıyla iter
      s.at('yaprak', 6, 360, { ara: 50, boy: 18, dag: 40 }); await s.dur(300); await s.a([{ t: .95, z: 20, yat: 12 }], 240, 'ease-in'); s.vur(6); s.A.d.yat = 0;
      await s.son('firlat');
    },
    async demirdag(s) { // dağı eritip çıkan kurt, ezerek geçer
      s.sinema(true); for (let i = 0; i < 3; i++) { await s.a([{ sx: 1.05, sy: .96 }, { sx: 1, sy: 1 }], 150); FX.sars(5 + i * 3); } const p = orta(s.A.el); FX.parla(p.x, p.y, '#ff7a1a', 3, 500); s.at('kaya', 6, 400, { z0: 120, z1: 20, ara: 50, dag: 60, boy: 20 });
      await s.dur(300); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: 1.2 }], 260, 'ease-in'); s.sinema(false); await s.son('ez', 20);
    },
    async baloncanavar(s) { // şişer, patlar, konfeti saçar
      await s.a([{ sx: 1.4, sy: 1.4, z: 50, t: .6 }], 460, 'ease-out'); const q = orta(s.D.el); FX.parla(q.x, q.y, '#ff5a6a', 2, 300); s.sac('senlik', 16, 140);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 180, 'ease-in'); await s.son('parcala');
    },
    async ucurtmaejder(s) { // rüzgârla süzülür, kuyruğunu şaklatır
      await s.a([{ t: .3, z: 100, x: -30, yat: -14 }, { t: .6, z: 110, x: 30, yat: 14 }], 600, 'ease-in-out'); s.A.d.yat = 0; await s.a([{ t: 1, z: s.ust, x: 0 }], 220, 'ease-in');
      const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(5); await s.son('ikiye');
    },
    async oyuncakdev(s) { // kurulur, tıkır tıkır yürüyüp yumruk atar
      for (let i = 0; i < 4; i++) { await s.a([{ t: i * .22, z: i % 2 ? 6 : 0, yat: i % 2 ? 6 : -6 }], 180); SES.cal('tik', .6); } s.A.d.yat = 0;
      await s.a([{ t: 1, z: s.ust, sx: 1.2 }], 200, 'ease-in'); const q = orta(s.D.el); FX.halka(q.x, q.y, '#ffd84a', 2.4); FX.sars(14); await s.son('ez', 16);
    },
    async ruzgarkosucu(s) { // rüzgâr gibi koşup çarpar
      await s.a([{ t: -.1, sx: .8 }], 200); await s.a([{ t: 1.02, z: 6, sx: 1.2 }], 200, 'ease-in'); s.at('bulut', 2, 240, { t0: .5, ara: 40, boy: 30, z0: 10, z1: 10, yay: 4 });
      await s.son('firlat');
    },
    async mesalekus(s) { // meşaleden doğar, alev kanatlarıyla dalar
      const p = orta(s.A.el); FX.isin(p.x, p.y, '#ffb040'); await s.a([{ z: 100, sx: 1.2, sy: 1.2 }], 420, 'ease-out'); s.at('alev', 4, 300, { z0: 100, z1: 30, ara: 50, boy: 26 }); await s.dur(300); s.vur(6);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); await s.son('yak');
    },
    async kanatlitay(s) { // kanatlanıp yıldırım hızıyla geçer
      await s.a([{ t: .3, z: 120 }], 420, 'ease-out'); s.at('tuy', 4, 300, { t0: .3, z0: 120, z1: 30, ara: 50, boy: 18 }); await s.dur(220); await s.a([{ t: 1.1, z: 30 }], 200, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.isin(q.x, q.y, '#ffd84a'); s.vur(8);
      await s.a([{ t: 1, z: s.ust }], 160); await s.son('ikiye', 15);
    },
    async kalkankap(s) { // kalkanıyla iter
      await s.a([{ sy: .7, sx: 1.2 }], 260); await s.a([{ t: .96, z: 0, sy: .7, sx: 1.2 }], 380, 'ease-in'); const q = orta(s.D.el); FX.halka(q.x, q.y, '#ffd84a', 2); s.vur(5);
      await s.son('firlat');
    },
    async tuncboga(s) { // toprağı eşeler, boynuzlarıyla savurur
      for (let i = 0; i < 2; i++) { await s.a([{ x: -6 }, { x: 0 }], 160); s.sac('senlik', 3, 40); } await s.a([{ t: 1.02, z: 10, yat: -14 }], 240, 'ease-in'); FX.sars(14); s.A.d.yat = 0;
      await s.son('firlat', 16);
    },
    async sancakkartal(s) { // sancağı dalgalandırıp pençeleriyle dalar
      s.sinema(true); await s.a([{ t: .2, z: 130, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ff4a4a', 2.6, 500); FX.halka(p.x, p.y, '#ffd84a', 2.4); await s.dur(200);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 220, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.kesik(q.x + 10, q.y - 6); s.sinema(false); await s.son('parcala', 18);
    },
    async feneralayi(s) { // fener ışığıyla göz kamaştırır
      await s.a([{ t: .4, z: 50 }], 360); s.at('isik', 3, 280, { z0: 50, z1: 40, ara: 70, boy: 20 }); await s.dur(320); s.vur(3);
      await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('sar');
    },
    async fisekcin(s) { // gökyüzüne fırlar, havai fişek gibi patlar
      await s.a([{ z: 160, sy: 1.3, sx: .8 }], 420, 'ease-in'); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.parla(q.x + (i - 1) * 30, q.y - 40, ['#ff5a6a', '#5fe6dc', '#ffd84a'][i], 2.4, 400); FX.halka(q.x + (i - 1) * 30, q.y - 40, ['#ff5a6a', '#5fe6dc', '#ffd84a'][i], 2); s.sac('senlik', 10, 120); s.vur(4 + i); await s.dur(160); }
      await s.a([{ t: 1, z: s.ust, sy: 1, sx: 1 }], 200, 'ease-in'); await s.son('yak');
    },
    async safakanka(s) { // güneşle doğar, alev kanatlarını açar
      s.sinema(true); await s.a([{ z: 90, sx: 1.35, sy: 1.35 }], 520, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffb040', 4, 700); FX.isin(p.x, p.y, '#ffd84a'); s.at('alev', 8, 380, { z0: 90, z1: 30, ara: 40, dag: 50, boy: 28 }); await s.dur(460); s.vur(8);
      await s.a([{ t: 1, z: s.ust, sx: 1, sy: 1 }], 240, 'ease-in'); s.sinema(false); await s.son('yak', 18);
    },
    // ---------- Kum ----------
    async kumcini(s) { // kum hortumuna dönüşür, savurur
      await s.a([{ don: 720, z: 40 }], 600); s.A.d.don = 0; s.at('kum', 6, 320, { z0: 50, z1: 30, ara: 50, dag: 60, boy: 26 }); await s.dur(340); for (let i = 0; i < 3; i++) { s.d([{ x: 10 }, { x: -10 }, { x: 0 }], 140); s.vur(3 + i); await s.dur(140); }
      await s.son('firlat');
    },
    async kaktuskirpi(s) { // top olup yuvarlanır, dikenleri saplanır
      await s.a([{ sy: .8, sx: 1.1 }], 240); await s.a([{ t: .5, z: 30, don: 360 }, { t: .96, z: 10, don: 720 }], 520, 'ease-in'); s.A.d.don = 0; for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(3 + i); await s.dur(110); }
      await s.son('parcala');
    },
    async serapbalik(s) { // kumda yüzer gibi kaybolur, arkadan belirir
      await s.a([{ t: .3, z: 0, sx: .2, sy: .2 }], 320); await s.dur(200); await s.a([{ t: 1.1, z: 40, sx: 1, sy: 1 }], 200); await s.a([{ t: .96, z: 20, sx: 1.2 }], 140, 'ease-in'); s.vur(7); s.sac('kum', 12, 110);
      await s.son('sel');
    },
    async akrepsaat(s) { // saat kuyruğu tik tak sallanır, iğnesini saplar
      for (let i = 0; i < 3; i++) { SES.cal('tik', .5); await s.a([{ yat: i % 2 ? 10 : -10 }], 220); } await s.a([{ t: .95, z: 20, yat: 0, sx: 1.2 }], 160, 'ease-in'); const q = orta(s.D.el); FX.halka(q.x, q.y, '#9be83a', 1.6, 360); s.vur(7);
      await s.son('sar');
    },
    async tozhortum(s) { // dönerek üstünden geçer
      await s.a([{ don: 360, z: 20 }], 360); await s.a([{ t: 1.2, z: 30, don: 1080 }], 600, 'ease-in'); s.A.d.don = 0; s.sac('kum', 18, 160); s.vur(9); await s.a([{ t: 1, z: s.ust }], 200);
      await s.son('firlat');
    },
    async lambakus(s) { // lambasından alev püskürtür
      await s.a([{ t: .4, z: 80 }], 420, 'ease-out'); s.at('alev', 5, 340, { z0: 80, z1: 30, ara: 60, dag: 40, boy: 26 }); await s.dur(380); s.vur(7);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak');
    },
    async hurmaent(s) { // hurmalarını yağdırır, dallarıyla vurur
      await s.a([{ yat: -20, z: 10 }], 300); s.at('kaya', 5, 340, { z0: 90, z1: 30, ara: 50, dag: 60, boy: 16 }); await s.dur(360); await s.a([{ t: .95, yat: 30, z: 20 }], 160, 'ease-in'); s.A.d.yat = 0; s.vur(9);
      await s.son('ez');
    },
    async kumkurdu(s) { // kuma dalar, altından fırlar
      await s.a([{ z: -40, sy: .3 }], 360); await s.dur(260); s.sac('kum', 14, 130); await s.a([{ t: 1, z: 120, sy: 1.2, sx: 1 }], 260, 'ease-out'); s.vur(9); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in');
      await s.son('ikiye');
    },
    async vaharuhu(s) { // serin su dalgası gönderir
      await s.a([{ z: 60, sx: 1.1, sy: 1.1 }], 380, 'ease-out'); s.at('su', 10, 340, { z0: 50, z1: 20, ara: 40, dag: 60, boy: 20 }); await s.dur(400); for (let i = 0; i < 2; i++) { s.vur(4 + i * 2); await s.dur(150); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sel');
    },
    async halyilan(s) { // halı gibi dalgalanarak süzülür, sarar
      await s.a([{ t: .3, x: 50, z: 80, yat: 20 }, { t: .6, x: -40, z: 70, yat: -20 }, { t: .8, x: 20, z: 50, yat: 10 }], 760); await s.a([{ t: 1, x: 0, z: 20, yat: 0, sx: 1.3 }], 180, 'ease-in'); s.vur(9);
      await s.son('sar');
    },
    async kemikkus(s) { // gökten süzülür, kemik kanatlarıyla keser
      await s.a([{ t: .4, z: 140 }], 420, 'ease-out'); for (const x of [30, -30]) { await s.a([{ t: .96, x, z: 30, yat: x }], 180, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(5); await s.a([{ t: .6, x: -x / 2, z: 90, yat: 0 }], 220); }
      await s.a([{ t: 1, x: 0, z: s.ust }], 200, 'ease-in'); await s.son('parcala');
    },
    async gunkerten(s) { // güneş yelesini açar, ışın gönderir
      await s.a([{ sy: 1.2, sx: 1.2 }], 300); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffd84a', 2.4, 500); s.at('isik', 4, 260, { yay: 0, ara: 60, boy: 60 }); await s.dur(320); s.vur(7); FX.mermi(orta(s.D.el), orta(s.A.el), '#ffd84a', 280, 1.6);
      await s.son('yak');
    },
    async devebulut(s) { // hörgüçlerinden kum yağmuru boşaltır
      await s.a([{ t: .8, z: 120 }], 480, 'ease-out'); s.at('kum', 12, 360, { t0: .9, z0: 110, z1: 20, yay: 0, ara: 30, dag: 70, boy: 22 }); await s.dur(420); s.vur(8);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('ez');
    },
    async kumbekci(s) { // zamanı ters çevirir, kum akar
      await s.a([{ don: 180 }], 400); await s.a([{ don: 360 }], 400); s.A.d.don = 0; const q = orta(s.D.el); FX.halka(q.x, q.y, '#e8c890', 2, 500); s.at('kum', 8, 320, { z0: 60, z1: 20, ara: 30, dag: 30, boy: 18 }); await s.dur(360); s.vur(7);
      await s.son('yassi');
    },
    async altinakrep(s) { // kıskaçlarıyla yakalar, altın iğnesiyle vurur
      await s.a([{ t: .9, z: 20 }], 300); for (const y of [1, -1]) { await s.a([{ t: .95, x: 12 * y, yat: 12 * y }], 120); s.vur(4); } await s.a([{ t: .85, z: 60, x: 0, yat: 0 }], 200); await s.a([{ t: .97, z: 20, sx: 1.2 }], 120, 'ease-in'); const q = orta(s.D.el); FX.isin(q.x, q.y, '#ffd84a'); FX.halka(q.x, q.y, '#9be83a', 1.8, 400); s.vur(10);
      await s.son('sar');
    },
    async kervangolem(s) { // sandıklarını fırlatır, ağır adımlarla ezer
      for (let i = 0; i < 2; i++) { await s.a([{ t: .2 + i * .2, z: 10, sy: .9 }, { t: .3 + i * .2, z: 0, sy: 1 }], 280); FX.sars(6); } s.at('kaya', 3, 300, { z0: 80, z1: 30, ara: 80, dag: 40, boy: 30 }); await s.dur(320); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: .9 }], 200, 'ease-in'); FX.sars(16); s.vur(11);
      await s.son('yassi', 15);
    },
    async kumbalina(s) { // kumdan sıçrar, üstüne çöker
      await s.a([{ z: -30, sy: .5 }], 300); s.sac('kum', 20, 180); await s.a([{ t: .6, z: 220, sx: 1.4, sy: 1.4, yat: -20 }], 520, 'ease-out'); await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1.2, yat: 10 }], 240, 'ease-in'); FX.sars(20); s.sac('kum', 24, 220);
      await s.son('ez', 18);
    },
    async serapsaray(s) { // serap gibi titrer, kapısından ışık saçar
      for (let i = 0; i < 3; i++) { await s.a([{ sx: 1.08, sy: .94 }, { sx: .94, sy: 1.08 }, { sx: 1, sy: 1 }], 220); } const p = orta(s.A.el); FX.parla(p.x, p.y, '#fff0c8', 2.6, 500); for (let i = 0; i < 4; i++) { FX.mermi(orta(s.A.el), orta(s.D.el), '#8ff0ff', 220, 1.8); await s.dur(100); } s.vur(10);
      await s.son('parcala', 14);
    },
    async vahaperi(s) { // kanat çırpar, çiçek ve su saçar
      await s.a([{ t: .5, z: 100 }], 460, 'ease-out'); s.at('yaprak', 6, 320, { z0: 100, z1: 30, ara: 40, dag: 60, boy: 22 }); s.at('su', 6, 340, { z0: 100, z1: 30, ara: 40, dag: 60, boy: 18 }); await s.dur(380); s.vur(8);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sel');
    },
    async colejder(s) { // havalanır, kızgın kum alevi püskürtür
      await s.a([{ z: 120, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); s.at('alev', 8, 360, { z0: 110, z1: 20, ara: 40, dag: 50, boy: 34 }); s.at('kum', 8, 380, { z0: 110, z1: 20, ara: 40, dag: 60, boy: 20 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(5 + i * 2); await s.dur(140); }
      await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.3 }], 240, 'ease-in'); await s.son('yak', 16);
    },
    async kumdev(s) { // kum fırtınası koparır, yumruğuyla vurur
      await s.a([{ sx: 1.3, sy: 1.3, z: 30 }], 420, 'ease-out'); FX.sars(10); s.at('kum', 16, 380, { z0: 80, z1: 30, ara: 25, dag: 90, boy: 24 }); await s.dur(420); await s.a([{ t: 1, z: s.ust, sx: 1.5, sy: 1.2 }], 220, 'ease-in'); FX.sars(18); s.vur(12);
      await s.son('firlat', 16);
    },
    async sfenks(s) { // gözleri parlar, taş bakışıyla dondurur
      await s.dur(200); const p = orta(s.A.el); FX.parla(p.x, p.y - 20, '#8ff0ff', 1.6, 400); FX.isin(orta(s.D.el).x, orta(s.D.el).y, '#d8f8ff'); await s.dur(300); s.sac('cam', 14, 120); s.vur(8); await s.a([{ t: .9, z: 40, sx: 1.2 }], 260); await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1 }], 200, 'ease-in');
      await s.son('parcala', 15);
    },
    async gunesgoz(s) { // tek gözünü açar, güneş ışını yakar
      await s.a([{ z: 80, sx: 1.3, sy: 1.3 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#ffd84a', 3.4, 600); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.isin(q.x, q.y, '#fff06a'); s.vur(5 + i * 2); await s.dur(180); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak', 18);
    },
    async colsultan(s) { // pelerinini savurur, kılıcıyla iki kez keser
      await s.a([{ don: 360, z: 30 }], 460); s.A.d.don = 0; s.sac('kum', 16, 150); for (const y of [1, -1]) { await s.a([{ t: .95, x: 20 * y, z: 30, yat: 30 * y }], 160, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.parla(q.x, q.y, '#fff', 1.4, 240); s.vur(8); await s.a([{ t: .7, x: 0, z: 60, yat: 0 }], 200); }
      await s.a([{ t: 1, z: s.ust, sx: 1.3 }], 200, 'ease-in'); await s.son('ikiye', 16);
    },
    // ---------- Gök ----------
    async ruzgarcin(s) { // hortum gibi döner, rüzgârla savurur
      await s.a([{ don: 720, z: 40 }], 600); s.A.d.don = 0; s.at('bulut', 4, 320, { z0: 50, z1: 30, ara: 60, dag: 60, boy: 30 }); await s.dur(340); for (let i = 0; i < 3; i++) { s.d([{ x: 10 }, { x: -10 }, { x: 0 }], 140); s.vur(3 + i); await s.dur(140); }
      await s.son('firlat');
    },
    async bulutkuzu(s) { // yumuşacık zıplar, tos vurur
      for (let i = 0; i < 2; i++) await s.a([{ t: .3 + i * .2, z: 60 }, { t: .4 + i * .2, z: 10, sy: .8 }], 260); await s.a([{ t: .95, z: 20, sy: 1, sx: 1.2 }], 160, 'ease-in'); s.vur(6); s.sac('gok', 10, 100);
      await s.son('ez');
    },
    async simsektilki(s) { // kuyruğundan şimşek çakar
      await s.a([{ yat: -14, z: 20 }], 260); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); SES.cal('carp', .6); FX.isin(q.x, q.y, '#fff06a'); FX.parla(q.x, q.y, '#fff06a', 1.6, 220); s.vur(3 + i); await s.dur(170); }
      await s.a([{ t: 1, z: s.ust, yat: 0 }], 160, 'ease-in'); await s.son('yak');
    },
    async gunesarisi(s) { // vızıldayarak döner, iğnesini saplar
      await s.a([{ t: .3, x: 40, z: 70 }, { t: .5, x: -40, z: 80 }, { t: .6, x: 0, z: 70 }], 520); await s.a([{ t: .95, z: 20, sx: 1.2 }], 140, 'ease-in'); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, '#ffd84a', 1 + i * .3, 300); s.vur(3 + i); await s.dur(110); }
      await s.son('sar');
    },
    async yagmurruhu(s) { // üstüne yağmur yağdırır
      await s.a([{ t: .8, z: 120 }], 460, 'ease-out'); s.at('su', 10, 340, { t0: .9, z0: 110, z1: 20, yay: 0, ara: 40, dag: 70, boy: 20 }); await s.dur(400); s.vur(6);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('sel');
    },
    async ucurtma(s) { // ipinden kurtulup süzülür, sivri ucuyla dalar
      await s.a([{ t: .3, x: 50, z: 120, yat: 20 }, { t: .6, x: -40, z: 110, yat: -20 }], 640); await s.a([{ t: 1, x: 0, z: s.ust, yat: 0, sx: 1.2 }], 200, 'ease-in'); s.vur(8);
      await s.son('ikiye');
    },
    async karcicek(s) { // kar taneleri savurur, dondurur
      await s.a([{ don: 360, z: 40 }], 500); s.A.d.don = 0; s.at('yildiz', 8, 320, { z0: 50, z1: 30, ara: 40, dag: 70, boy: 18 }).then(() => s.sac('cam', 12, 110)); await s.dur(360); const q = orta(s.D.el); FX.parla(q.x, q.y, '#d8f8ff', 2, 400); s.vur(6);
      await s.son('parcala');
    },
    async ruzgargulu(s) { // kanatlarını döndürür, rüzgârla iter
      await s.a([{ don: 1080 }], 700); s.A.d.don = 0; for (let i = 0; i < 3; i++) { s.at('bulut', 1, 260, { z0: 30, z1: 30, yay: 0, boy: 40 }); await s.dur(160); s.vur(3 + i); s.d([{ t: 1.05 }, {}], 140); }
      await s.son('firlat');
    },
    async kanatlifener(s) { // uçup tepesinde parlar, ışığıyla yakar
      await s.a([{ t: .7, z: 110 }], 460, 'ease-out'); const p = orta(s.A.el); FX.parla(p.x, p.y, '#fff06a', 3, 500); for (let i = 0; i < 4; i++) { FX.mermi(orta(s.A.el), orta(s.D.el), '#ffe66a', 200, 1.8); await s.dur(110); } s.vur(8);
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak');
    },
    async yildizkedi(s) { // patisiyle tırmalar, yıldız tozu emer
      await s.a([{ t: .9, z: 40, sy: .8 }], 300); for (const y of [1, -1, 1]) { await s.a([{ t: .95, x: 14 * y, z: 20, yat: 20 * y }], 110); const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(3); } s.A.d.yat = 0; FX.mermi(orta(s.D.el), orta(s.A.el), '#fff3a0', 260, 1.6);
      await s.son('sar');
    },
    async firtinaati(s) { // şimşek yelesiyle dörtnala geçer
      await s.a([{ t: -.1, z: 20 }], 240); SES.cal('carp', .6); await s.a([{ t: 1.3, z: 30, sx: 1.2 }], 260, 'ease-in'); const q = orta(s.D.el); FX.isin(q.x, q.y, '#fff06a'); s.vur(10); s.sac('gok', 14, 140); await s.a([{ t: 1.6, z: 90 }], 220); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in');
      await s.son('firlat', 14);
    },
    async tankusu(s) { // şafak gibi doğar, alev tüyleri yağdırır
      await s.a([{ z: 100, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); s.at('alev', 5, 360, { z0: 100, z1: 30, ara: 60, dag: 60, boy: 30 }); await s.dur(400); for (let i = 0; i < 3; i++) { s.vur(4 + i); await s.dur(130); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('yak');
    },
    async gokkusagi(s) { // gökkuşağı gibi kavis çizip sarar
      await s.a([{ t: .3, x: -60, z: 100 }, { t: .7, x: 60, z: 100 }], 560); const q = orta(s.D.el); ['#ff4a4a', '#ffe14a', '#5ee06a', '#4ab0ff', '#9a6aff'].forEach((c, i) => FX.halka(q.x, q.y, c, 1 + i * .3, 420, i * 60)); await s.a([{ t: .95, x: 0, z: 20 }], 200, 'ease-in'); s.vur(8);
      await s.son('sar');
    },
    async aytavsani(s) { // aya zıplar, aydan iner
      await s.a([{ t: .4, z: 160, sx: .8, sy: .8 }], 420, 'ease-out'); FX.parla(orta(s.A.el).x, orta(s.A.el).y, '#fff3c0', 2.4, 500); await s.dur(200); await s.a([{ t: 1, z: s.ust, sx: 1.2, sy: 1.2 }], 220, 'ease-in'); s.vur(8); s.sac('gok', 10, 110);
      await s.son('ez');
    },
    async dolugolem(s) { // buz parçaları fırlatır
      await s.a([{ sy: 1.15, sx: 1.1 }], 300); s.at('kaya', 6, 340, { z0: 60, z1: 30, ara: 60, dag: 60, boy: 24 }).then(() => s.sac('cam', 14, 120)); await s.dur(360); for (let i = 0; i < 3; i++) { s.vur(3 + i); await s.dur(120); }
      await s.a([{ t: .9, z: s.ust }], 220, 'ease-in'); await s.son('parcala');
    },
    async yildirimkus(s) { // kanat çırpar, yıldırım gibi pike yapar
      await s.a([{ z: 130, sx: 1.2, sy: 1.2 }], 420, 'ease-out'); SES.cal('carp', .8); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: 1.1 }], 160, 'ease-in'); const q = orta(s.D.el); FX.isin(q.x, q.y, '#fff06a'); FX.sars(14); s.vur(11);
      await s.son('ikiye', 14);
    },
    async gokkale(s) { // kale toplarından gök taşları atar
      await s.a([{ z: 60, sy: 1.1 }], 360); for (let i = 0; i < 3; i++) { s.at('kaya', 2, 340, { z0: 70, z1: 30, ara: 80, dag: 40, boy: 26 }); await s.dur(240); s.vur(4 + i); FX.sars(7); }
      await s.a([{ t: .9, z: s.ust }], 220, 'ease-in'); await s.son('ez', 13);
    },
    async ruzgarejder(s) { // kıvrılarak yükselir, fırtına nefesi üfler
      await s.a([{ t: .3, x: 40, z: 80, yat: 20 }, { t: .5, x: -40, z: 110, yat: -20 }, { t: .6, x: 0, z: 100, yat: 0 }], 640); s.at('bulut', 6, 360, { z0: 100, z1: 30, ara: 50, dag: 70, boy: 34 }); s.at('simsek', 3, 360, { z0: 100, z1: 30, ara: 90, dag: 40, boy: 30 }); await s.dur(420); for (let i = 0; i < 4; i++) { s.vur(4 + i); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust, sx: 1.3 }], 240, 'ease-in'); await s.son('firlat', 15);
    },
    async safakperi(s) { // kanat çırpar, sabah ışığı saçar
      await s.a([{ z: 90, sx: 1.2, sy: 1.2 }], 460, 'ease-out'); for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffd84a', 1.8 + i * .5, 420); s.at('isik', 3, 300, { z0: 90, z1: 30, ara: 40, dag: 60, boy: 28 }).then(() => s.vur(4 + i)); await s.dur(260); }
      await s.dur(200); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('parcala');
    },
    async firtinadev(s) { // gök gürler, yumruğunu indirir
      await s.a([{ z: 120, sx: 1.4, sy: 1.3 }], 500, 'ease-out'); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); SES.cal('carp', .7); FX.isin(q.x, q.y, '#fff06a'); FX.sars(8 + i * 2); s.vur(4 + i); await s.dur(180); }
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1 }], 240, 'ease-in'); FX.sars(16); await s.son('yassi', 16);
    },
    async gunessaati(s) { // gölgesi döner, güneş ışınlarıyla yakar
      const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffd84a', 3, 700); await s.a([{ don: 360, z: 30 }], 600); s.A.d.don = 0; for (let i = 0; i < 5; i++) { FX.mermi(orta(s.A.el), orta(s.D.el), '#ffe66a', 180, 2); await s.dur(90); } s.vur(8);
      await s.son('yak');
    },
    async gokkapi(s) { // kapıyı açar, gök rüzgârıyla dondurur
      await s.a([{ sx: 1.3, sy: 1.2, z: 30 }], 420); const p = orta(s.A.el); FX.parla(p.x, p.y, '#d8f8ff', 3, 600); s.at('bulut', 6, 360, { z0: 40, z1: 30, ara: 40, dag: 60, boy: 34 }); await s.dur(380); await s.a([{ t: .4, z: 70 }], 220); await s.a([{ t: .94, z: 20, sx: 1.3 }], 180, 'ease-in'); s.vur(10);
      await s.son('parcala', 15);
    },
    async kuyruklu(s) { // gökten kuyruğuyla düşer
      await s.a([{ t: -.3, x: -80, z: 200, sx: .8, sy: .8 }], 420); await s.a([{ t: 1, x: 0, z: s.ust, sx: 1.4, sy: 1.4 }], 280, 'ease-in'); const q = orta(s.D.el); FX.parla(q.x, q.y, '#fff06a', 3, 500); FX.halka(q.x, q.y, '#ffd84a', 3, 600); FX.sars(16); s.vur(11); s.sac('gok', 20, 180);
      await s.son('yak', 16);
    },
    async firtinaefendi(s) { // gökleri yarar, şimşek yağmuru indirir
      const p = orta(s.A.el); FX.parla(p.x, p.y, '#fff06a', 5, 900); FX.halka(p.x, p.y, '#ffd84a', 4, 900); await s.a([{ z: 130, sx: 1.4, sy: 1.4 }], 760, 'ease-out'); s.at('simsek', 8, 360, { z0: 140, z1: 20, ara: 50, dag: 110, boy: 34 }); await s.dur(420); for (let i = 0; i < 5; i++) { SES.cal('carp', .6); FX.sars(8); s.vur(5 + i); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1.5 }], 280, 'ease-in'); FX.sars(20); await s.son('yak', 18);
    },
    // ---------- Derin ----------
    async kabarcik(s) { // kabarcıklar üfler, patlatarak vurur
      await s.a([{ z: 50, sy: 1.15 }], 300); s.at('kabarcik', 7, 420, { z0: 60, z1: 40, yay: 30, ara: 60, dag: 60, boy: 22 }); await s.dur(440); for (let i = 0; i < 4; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, '#a0ffe0', 1 + i * .3, 300); s.vur(3 + i); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust }], 170, 'ease-in'); await s.son('parcala');
    },
    async fenerkuyruk(s) { // fenerini yakıp göz kamaştırır, ısırır
      const p = orta(s.A.el); FX.parla(p.x + 20, p.y - 30, '#a0ffe0', 2.4, 600); await s.a([{ z: 30, yat: -10 }], 360); await s.a([{ t: .94, z: 20, yat: 0, sx: 1.2 }], 200, 'ease-in'); for (let i = 0; i < 3; i++) { await s.a([{ t: .97, sy: .85 }, { t: .94, sy: 1 }], 100); s.vur(4 + i); }
      await s.son('yut');
    },
    async incigoz(s) { // kabuğunu açar, inci ışını yakar
      await s.a([{ sy: .7 }, { sy: 1.25, z: 20 }], 400); for (let i = 0; i < 4; i++) { const a = orta(s.A.el), b = orta(s.D.el); FX.mermi(a, b, i % 2 ? '#ffffff' : '#a0ffe0', 200, 1.8); await s.dur(120); } s.vur(7);
      await s.a([{ t: .9, z: s.ust, sy: .8 }], 220, 'ease-in'); await s.son('ez');
    },
    async murekkep(s) { // mürekkep fışkırtır, karanlıkta sokar
      await s.a([{ sx: 1.3, sy: .8 }], 220); s.at('murekkep', 6, 360, { z0: 40, z1: 30, ara: 50, dag: 50, boy: 34 }); await s.dur(380); const q = orta(s.D.el); FX.parla(q.x, q.y, '#120a22', 3, 600); for (let i = 0; i < 3; i++) { s.vur(4 + i); await s.dur(130); }
      await s.son('sel');
    },
    async capayengec(s) { // yan yan gelir, çapa kıskacıyla çakar
      for (const x of [40, -40, 40]) await s.a([{ t: .3, x, z: 10 }], 140); await s.a([{ t: .6, x: 0, z: 80, yat: -30 }], 260, 'ease-out'); await s.a([{ t: .95, z: 10, yat: 20, sx: 1.2 }], 160, 'ease-in'); FX.sars(12); s.vur(9); s.sac('derin', 12, 120);
      await s.a([{ yat: 0 }], 100); await s.son('ez', 13);
    },
    async dalgatay(s) { // dalganın tepesinde dörtnala gelir
      s.at('dalga', 3, 420, { z0: 20, z1: 20, yay: 20, ara: 90, dag: 30, boy: 60 }); await s.a([{ t: .4, z: 50, yat: -10 }, { t: .8, z: 70, yat: 10 }], 380); await s.a([{ t: 1, z: s.ust, yat: 0, sx: 1.2 }], 160, 'ease-in'); s.vur(8);
      await s.son('sel');
    },
    async tuzkurdu(s) { // kıvrılıp tuz kristali tükürür, dondurur
      for (const y of [12, -12, 12]) await s.a([{ t: .2, yat: y, sx: 1.2, sy: .85 }], 140); s.A.d.yat = 0; s.at('kum', 9, 360, { z0: 30, z1: 30, ara: 30, dag: 50, boy: 16 }).then(() => s.sac('cam', 10, 110)); await s.dur(380); s.vur(6);
      await s.a([{ t: .95, z: 20, sx: 1.2 }], 180, 'ease-in'); await s.son('parcala');
    },
    async mercankale(s) { // mercan dikenlerini filizlendirir
      await s.a([{ sy: 1.3, sx: .9 }], 320); for (let i = 0; i < 4; i++) { const q = orta(s.D.el); FX.kesik(q.x + (i - 1.5) * 16, q.y); s.vur(3 + i); s.d([{ z: 10 }, { z: 0 }], 120); await s.dur(140); }
      await s.a([{ t: .9, z: s.ust }], 220, 'ease-in'); await s.son('ikiye', 13);
    },
    async batikcan(s) { // derinden çalar, ses dalgalarıyla sarsar
      await s.a([{ z: 60 }], 300); for (let i = 0; i < 3; i++) { SES.cal('savus', .5); const p = orta(s.A.el); FX.halka(p.x, p.y, '#a0ffe0', 2 + i * .6, 520); s.at('dalgaSes', 1, 300, { z0: 60, z1: 30, yay: 0, boy: 40 }); await s.a([{ z: 60, yat: 12 }, { z: 60, yat: -12 }, { z: 60, yat: 0 }], 300); FX.sars(6 + i * 2); s.vur(4 + i); }
      await s.a([{ t: 1, z: s.ust }], 220, 'ease-in'); await s.son('ez');
    },
    async kopukruhu(s) { // köpüğe dönüşüp rakibi sarar, özünü emer
      await s.a([{ sx: 1.4, sy: 1.4, z: 30 }], 400); s.at('kabarcik', 8, 380, { z0: 40, z1: 20, ara: 40, dag: 70, boy: 20 }); await s.dur(380); for (let i = 0; i < 4; i++) { FX.mermi(orta(s.D.el), orta(s.A.el), '#e8fff8', 220, 1.4); await s.dur(110); } s.vur(8);
      await s.son('yut');
    },
    async kilcikat(s) { // kılçık gövdesiyle mızrak gibi saplanır
      await s.a([{ t: -.1, z: 30, yat: -12 }], 260); await s.a([{ t: 1.3, z: 30, yat: 8, sx: 1.25 }], 260, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.isin(q.x, q.y, '#a0ffe0'); s.vur(11); await s.a([{ t: 1.6, z: 110, yat: 0 }], 240, 'ease-out'); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in');
      await s.son('ikiye', 14);
    },
    async girdap(s) { // döner, rakibi girdabına çeker
      await s.a([{ don: 720, z: 30 }], 700); s.A.d.don = 0; await s.d([{ t: 1.2, don: 360, sx: .8, sy: .8 }], 520); s.D.d.don = 0; s.vur(8);
      await s.son('sar');
    },
    async yosunnine(s) { // yosun asasıyla sarar, sularla döver
      await s.a([{ z: 40, yat: -14 }], 320); const f = s.at('yaprak', 6, 360, { z0: 50, z1: 30, ara: 50, dag: 50, boy: 30 }); await s.dur(380); for (let i = 0; i < 3; i++) { s.d([{ sx: .88 }, {}], 120); s.vur(4 + i); await s.dur(140); } await f;
      await s.a([{ t: .9, z: s.ust, yat: 0 }], 220, 'ease-in'); await s.son('sel');
    },
    async kaptan(s) { // hayalet olur, içinden geçip kılıçla keser
      await s.a([{ sx: .6, sy: 1.2, z: 40 }], 300); await s.a([{ t: 1.3, z: 30, sx: 1 }], 300, 'ease-in'); for (let i = 0; i < 3; i++) { const q = orta(s.D.el); FX.kesik(q.x, q.y); s.vur(4 + i); await s.dur(120); } await s.a([{ t: 1, z: 80 }], 300); await s.a([{ t: 1, z: s.ust }], 200, 'ease-in');
      await s.son('ikiye');
    },
    async zipkin(s) { // ok gibi fırlar, sivri burnuyla deler
      await s.a([{ t: -.2, z: 20 }], 260); await s.a([{ t: 1.1, z: 20, sx: 1.3, sy: .8 }], 180, 'ease-in'); FX.isin(orta(s.D.el).x, orta(s.D.el).y, '#ffffff'); s.vur(10);
      await s.son('firlat');
    },
    async hazine(s) { // kapağı açılır, altın ve inci yağdırır
      await s.a([{ sy: 1.2, z: 30 }], 320); s.at('para', 8, 400, { z0: 60, z1: 30, ara: 50, dag: 60, boy: 22, don: 360 }); await s.dur(420); for (let i = 0; i < 3; i++) { s.vur(4 + i); await s.dur(120); }
      await s.a([{ t: 1, z: s.ust }], 200, 'ease-in'); await s.son('ez');
    },
    async denizcadisi(s) { // dokunaçlarıyla sarar, zehirli büyü okur
      const p = orta(s.A.el); FX.parla(p.x, p.y, '#2cf0b0', 3, 600); await s.a([{ z: 50, sx: 1.2, sy: 1.2 }], 420); s.at('murekkep', 4, 380, { z0: 60, z1: 30, ara: 70, dag: 40, boy: 30 }); await s.dur(400); for (let i = 0; i < 4; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, i % 2 ? '#a0ff6a' : '#2cf0b0', 1.2 + i * .3, 360); s.vur(3 + i); await s.dur(120); }
      await s.son('sar');
    },
    async kabukdev(s) { // kabuğuna çekilir, dev gibi yuvarlanıp ezer
      await s.a([{ sy: .7, sx: 1.2 }], 260); await s.a([{ t: .5, z: 60, yat: 360 }, { t: 1, z: s.ust, yat: 720, sx: 1.4, sy: 1.1 }], 620, 'ease-in'); s.A.d.yat = 0; FX.sars(16); s.vur(11); s.sac('derin', 16, 140);
      await s.son('yassi', 16);
    },
    async incikralice(s) { // incilerini dizer, ışık yağmuru indirir
      await s.a([{ z: 80, sx: 1.2, sy: 1.2 }], 480, 'ease-out'); for (let i = 0; i < 3; i++) { const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffffff', 1.8 + i * .5, 420); s.at('isik', 3, 320, { z0: 90, z1: 30, ara: 50, dag: 60, boy: 30 }).then(() => s.vur(5 + i)); await s.dur(260); }
      await s.dur(200); await s.a([{ t: 1, z: s.ust, sx: 1.3, sy: 1.2 }], 240, 'ease-in'); await s.son('parcala');
    },
    async ucurum(s) { // tek gözüyle mühürler, mızrağını saplar
      await s.a([{ z: 30, sy: 1.1 }], 300); for (let i = 0; i < 3; i++) { const a = orta(s.A.el), b = orta(s.D.el); FX.mermi(a, b, '#a0ffe0', 200, 2.2); await s.dur(120); } s.vur(6); await s.a([{ t: .4, z: 70, yat: 12 }], 240); await s.a([{ t: .94, z: 20, yat: 0, sx: 1.2 }], 180, 'ease-in'); s.vur(9);
      await s.son('ikiye', 14);
    },
    async mercanejder(s) { // ağzından kaynar köpük püskürtür
      await s.a([{ z: 60, sx: 1.2, sy: 1.2, yat: -10 }], 420); for (let i = 0; i < 3; i++) { s.at('kabarcik', 4, 300, { z0: 60, z1: 30, ara: 30, dag: 50, boy: 26 }); s.at('alev', 2, 300, { z0: 60, z1: 30, ara: 60, dag: 40, boy: 30 }); await s.dur(260); s.vur(5 + i); FX.sars(8); }
      await s.a([{ t: 1, z: s.ust, sx: 1.4, sy: 1.3, yat: 0 }], 240, 'ease-in'); await s.son('yak', 16);
    },
    async gemiyiyen(s) { // denizden yükselir, koca ağzıyla yutar
      await s.a([{ z: -30, sy: .6 }], 300); await s.a([{ t: .8, z: 110, sx: 1.5, sy: 1.5 }], 420, 'ease-out'); FX.sars(10); await s.a([{ t: 1, z: 60, sx: 1.8, sy: 1.6 }], 260, 'ease-in'); s.vur(10); s.at('su', 8, 340, { t0: 1, z0: 50, z1: 120, ara: 30, dag: 100, boy: 22 });
      await s.son('yut', 16);
    },
    async karagirdap(s) { // denizi karartır, dev girdapla emer
      const p = orta(s.A.el); FX.parla(p.x, p.y, '#020a14', 5, 800); FX.halka(p.x, p.y, '#2cf0b0', 3.4, 800); await s.a([{ z: 40, don: 1080, sx: 1.4, sy: 1.4 }], 900); s.A.d.don = 0; for (let i = 0; i < 6; i++) { FX.mermi(orta(s.D.el), orta(s.A.el), '#a0ffe0', 200, 1.4); await s.dur(80); } s.vur(10);
      await s.d([{ t: .9, don: 720, sx: 0, sy: 0 }], 520); await s.son('yut', 16);
    },
    async derinana(s) { // dokunaçlarını göğe açar, derinliğin bütün ağırlığıyla iner
      const p = orta(s.A.el); FX.parla(p.x, p.y, '#2cf0b0', 5, 900); for (let i = 0; i < 3; i++) FX.halka(p.x, p.y, '#a0ffe0', 2 + i, 700, i * 160); await s.a([{ z: 120, sx: 1.4, sy: 1.4 }], 760, 'ease-out'); s.at('dalga', 6, 420, { z0: 120, z1: 20, ara: 60, dag: 120, boy: 50 }); await s.dur(440); for (let i = 0; i < 4; i++) { s.vur(6 + i); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1.5 }], 280, 'ease-in'); FX.sars(20); await s.son('sel', 18);
    },
    // ---------- Öte Âlem ----------
    async dusbocek(s) { // kanat çırparak yıldız tozu saçar
      await s.a([{ t: .3, x: 40, z: 80, don: 30 }, { t: .6, x: -40, z: 100, don: -30 }, { t: .8, x: 0, z: 90 }], 560); s.at('yildiz', 6, 300, { t0: .8, z0: 100, z1: 30, yay: 10, ara: 50, dag: 70, boy: 20 }); for (let i = 0; i < 3; i++) { await s.a([{ t: .85, z: 84, sx: .5 }, { t: .9, z: 90, sx: 1.1 }], 120); s.vur(3 + i); }
      await s.a([{ t: 1, z: s.ust, sx: 1.1 }], 150, 'ease-in'); await s.son('parcala');
    },
    async mumcin(s) { // alevini tükürür, mor ateşe boğar
      const p = orta(s.A.el); FX.parla(p.x, p.y - 30, '#e9a6ff', 2, 500); await s.a([{ sy: 1.3, sx: .85 }, { sy: .9, sx: 1.15 }], 320); s.at('ruh', 5, 340, { z0: 70, z1: 40, ara: 60, dag: 40, boy: 34 }); await s.dur(360); for (let i = 0; i < 3; i++) { s.vur(4 + i); s.sac('ote', 6, 80); await s.dur(130); }
      await s.son('yak');
    },
    async fanus(s) { // camı açılır, ruh süzülüp içinden geçer
      await s.a([{ z: 40, sy: 1.15 }], 300); const r = s.nesne('ruh', 40, { t: 0, z: 60 }); await s.git(r, [{ t: .5, x: 40, z: 120 }, { t: 1, x: 0, z: 40 }], 520, 'ease-in'); s.vur(6); await s.git(r, [{ t: .4, z: 90, sx: 1.4, sy: 1.4 }, { t: 0, z: 60, sx: 0, sy: 0 }], 420); r.el.remove();
      await s.a([{ t: .9, z: s.ust }], 220, 'ease-in'); await s.son('sel');
    },
    async saatkurdu(s) { // dişlileri döner, ısırarak zamanı keser
      await s.a([{ don: 360, sy: 1.1 }, { don: 720 }], 520); s.A.d.don = 0; await s.a([{ t: .9, z: 30, sx: 1.2 }], 220, 'ease-in'); for (let i = 0; i < 4; i++) { await s.a([{ t: .94, yat: i % 2 ? 14 : -14, sy: .9 }, { t: .9, yat: 0 }], 110); s.vur(4 + i); }
      await s.son('ikiye', 13);
    },
    async anahtar(s) { // kilide girer gibi saplanır, çevirir
      await s.a([{ yat: -90, z: 60 }], 300); await s.a([{ t: .9, z: 40, yat: -90 }], 220, 'ease-in'); s.vur(7); for (let i = 1; i < 3; i++) { await s.a([{ t: .9, z: 40, yat: -90 + i * 90 }], 200); s.sac('ote', 6, 90); s.vur(5 + i); } s.A.d.yat = 0;
      await s.son('sar');
    },
    async yuzgec(s) { // havada yüzer, buz gibi yıldızlarla vurur
      await s.a([{ t: .2, x: -50, z: 70, yat: 10 }, { t: .5, x: 50, z: 100, yat: -10 }, { t: .7, x: 0, z: 80 }], 640); s.at('yildiz', 8, 300, { t0: .7, z0: 80, z1: 30, ara: 40, dag: 60, boy: 18 }).then(() => s.sac('cam', 10, 120)); await s.dur(320); s.vur(6);
      await s.a([{ t: 1, z: s.ust, sx: 1.2 }], 170, 'ease-in'); await s.son('parcala');
    },
    async sisyiyen(s) { // ağzını açar, rakibin özünü emer
      await s.a([{ t: .4, z: 30, sx: 1.3, sy: 1.3 }], 420); for (let i = 0; i < 5; i++) { const a = orta(s.D.el); FX.mermi(a, orta(s.A.el), '#e9a6ff', 220, 1.4); s.d([{ sx: .92, sy: .92 }, {}], 120); await s.dur(110); } s.vur(8);
      await s.son('yut', 13);
    },
    async dikenkabuk(s) { // top gibi kıvrılır, dikenleriyle yuvarlanır
      await s.a([{ sy: .7, sx: 1.2 }], 200); await s.a([{ t: .5, z: 20, don: 0, yat: 360 }, { t: .94, z: 10, yat: 900 }], 560, 'ease-in'); s.vur(9); await s.a([{ t: .85, z: 40, yat: 1080 }, { t: .94, z: 10, yat: 1260 }], 300); s.A.d.yat = 0; s.sac('ote', 12, 120);
      await s.son('ez');
    },
    async aynacin(s) { // ikiye bölünür, iki yüzüyle aynı anda vurur
      const y = s.nesne('ruh', 70, { t: 0, x: 0, z: 40 }); await Promise.all([s.a([{ x: -50, z: 50 }], 300), s.git(y, [{ x: 50, z: 50 }], 300)]); await Promise.all([s.a([{ t: .92, x: -20, z: 30 }], 240, 'ease-in'), s.git(y, [{ t: .92, x: 20, z: 30 }], 240, 'ease-in')]); s.vur(8); s.sac('cam', 10, 100);
      await s.git(y, [{ t: .5, x: 0, z: 60, sx: 0, sy: 0 }], 260); y.el.remove(); await s.a([{ t: 1, x: 0, z: s.ust }], 180, 'ease-in'); await s.son('parcala');
    },
    async tasgozcu(s) { // tek gözünden ışın yakar
      await s.a([{ z: 30, sy: 1.1 }], 380); for (let i = 0; i < 5; i++) { const a = orta(s.A.el), b = orta(s.D.el); FX.mermi(a, b, i % 2 ? '#f0b0ff' : '#ffffff', 180, 2); FX.parla(b.x, b.y, '#e9a6ff', 1, 240); await s.dur(110); } s.vur(9);
      await s.a([{ t: .92, z: s.ust, sy: .9 }], 240, 'ease-in'); await s.son('ez');
    },
    async kabus(s) { // kararır, gözleri çoğalır, gölgesiyle sarar
      FX.parla(orta(s.A.el).x, orta(s.A.el).y, '#2a1450', 4, 700); await s.a([{ sx: 1.4, sy: 1.4, z: 30 }], 500); await s.a([{ t: .9, z: 20, sx: 1.6, sy: 1.3 }], 260, 'ease-in'); for (let i = 0; i < 3; i++) { s.d([{ yat: i % 2 ? 10 : -10 }], 120); s.vur(4 + i); await s.dur(140); } s.D.d.yat = 0;
      await s.son('yut');
    },
    async sisatli(s) { // sisten dörtnala çıkar, içinden geçer
      await s.a([{ sx: 0, sy: 1, z: 20 }], 260); await s.a([{ t: .7, x: 60, z: 30, sx: 1 }], 260); await s.a([{ t: 1.4, x: -40, z: 20, sx: 1.2 }], 260, 'ease-in'); s.vur(9); s.sac('ote', 10, 120); await s.a([{ t: 1.6, x: -60, sx: 0 }], 160); await s.a([{ t: .2, x: 0, z: 40, sx: 1 }], 1);
      await s.a([{ t: .95, z: 30, sx: 1.2 }], 220, 'ease-in'); await s.son('firlat');
    },
    async gozagac(s) { // gözlerini fırlatır, kökleriyle yakalar
      await s.a([{ sy: 1.2, sx: 1.1 }], 340); const f = s.at('ruh', 7, 380, { z0: 110, z1: 40, ara: 60, dag: 80, boy: 24 }); await s.dur(380); for (let i = 0; i < 3; i++) { s.vur(4 + i); await s.dur(140); } await f;
      await s.d([{ z: 30 }, { z: 0, sy: .7 }], 300); await s.son('ez');
    },
    async golgeatli(s) { // mor alevli mızrağıyla saplanarak geçer
      await s.a([{ t: -.1, z: 20, yat: -10 }], 260); await s.a([{ t: 1.3, z: 30, yat: 10, sx: 1.2 }], 300, 'ease-in'); const q = orta(s.D.el); FX.kesik(q.x, q.y); FX.isin(q.x, q.y, '#e9a6ff'); s.vur(12); await s.a([{ t: 1.6, z: 120, yat: 0 }], 260, 'ease-out'); await s.a([{ t: 1, z: s.ust }], 220, 'ease-in');
      await s.son('ikiye', 15);
    },
    async yildizyilan(s) { // kıvrılarak sokar, zehri yıldız gibi parlar
      for (const x of [40, -40, 30]) await s.a([{ t: .35, x, z: 20, yat: x / 2 }], 150); await s.a([{ t: .92, x: 0, z: 30, yat: 0, sx: 1.2 }], 160, 'ease-in'); s.vur(8); for (let i = 0; i < 4; i++) { const q = orta(s.D.el); FX.halka(q.x, q.y, i % 2 ? '#a0ff6a' : '#e9a6ff', 1.2 + i * .3, 360); await s.dur(120); }
      await s.son('sar');
    },
    async ucanada(s) { // yükselir, üstüne düşer
      await s.a([{ z: 150, sx: 1.2, sy: 1.2 }], 520, 'ease-out'); await s.a([{ t: 1, z: 160 }], 320); s.at('kaya', 5, 360, { t0: 1, z0: 150, z1: 20, yay: 0, ara: 70, dag: 60, boy: 30 }); await s.dur(420); s.vur(7);
      await s.a([{ t: 1, z: s.ust, sy: .9 }], 220, 'ease-in'); await s.son('yassi');
    },
    async dusdokuyan(s) { // düş iplikleri örer, sarıp sıkar
      await s.a([{ z: 60, don: 360 }], 520); s.A.d.don = 0; const f = s.at('ip', 6, 360, { z0: 70, z1: 30, ara: 60, dag: 30, boy: 60 }); await s.dur(380); for (let i = 0; i < 3; i++) { s.d([{ sx: .85, sy: 1.05 }, {}], 140); s.vur(4 + i); await s.dur(150); } await f;
      await s.son('sar');
    },
    async gokbalina(s) { // şarkı söyler, dev gövdesiyle göğe kalkıp iner
      SES.cal('simurg', .4, .35); const p = orta(s.A.el); for (let i = 0; i < 3; i++) FX.halka(p.x, p.y, '#c7b6ff', 2 + i, 600, i * 160); await s.a([{ z: 120, sx: 1.3, sy: 1.3 }], 640, 'ease-out'); await s.a([{ t: 1, z: 140, sx: 1.3, sy: 1.3 }], 360);
      await s.a([{ t: 1, z: s.ust, sx: 1.5, sy: 1.1 }], 260, 'ease-in'); FX.sars(16); await s.son('yassi', 16);
    },
    async billurboynuz(s) { // boynuzunda ışık toplar, ışın atar, toynakla bitirir
      await s.a([{ yat: -16, z: 20 }], 300); for (let i = 0; i < 3; i++) { const a = orta(s.A.el); FX.parla(a.x, a.y - 40, '#b5efff', 1.4 + i * .4, 260); await s.dur(160); } const a = orta(s.A.el), b = orta(s.D.el); FX.mermi(a, b, '#b5efff', 260, 3); FX.isin(b.x, b.y, '#d8f8ff'); s.vur(9);
      await s.a([{ t: .9, z: 60, yat: 0 }, { t: 1, z: s.ust }], 340, 'ease-in'); await s.son('parcala');
    },
    async aybekci(s) { // hilal kalkanını fırlatır, mızrağıyla saplar
      await s.a([{ yat: -20 }], 220); s.at('yildiz', 1, 380, { z0: 50, z1: 40, yay: 30, boy: 44, don: 720 }).then(() => s.vur(7)); await s.dur(420); await s.a([{ t: .4, z: 60, yat: 10 }], 240); await s.a([{ t: .93, z: 20, yat: 0, sx: 1.2 }], 180, 'ease-in'); s.vur(9);
      await s.son('ikiye', 14);
    },
    async bulutdev(s) { // gök gürler, şimşek yağdırır, üstüne çöker
      await s.a([{ z: 130, sx: 1.4, sy: 1.3 }], 520, 'ease-out'); for (let i = 0; i < 4; i++) { const q = orta(s.D.el); SES.cal('carp', .7); FX.isin(q.x, q.y, '#fff6b0'); FX.parla(q.x, q.y, '#fff6b0', 2, 260); FX.sars(8 + i * 2); s.vur(5 + i); await s.dur(200); }
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1 }], 260, 'ease-in'); await s.son('yassi', 16);
    },
    async zamanyiyen(s) { // zamanı durdurur, kum saatinden yutar
      const p = orta(s.A.el); FX.halka(p.x, p.y, '#ffc94d', 3.4, 900); await s.a([{ z: 40, don: -360 }], 700); s.A.d.don = 0; s.at('kum', 10, 360, { t0: 1, t1: 0, z0: 40, z1: 60, ara: 40, dag: 60, boy: 20 }); await s.d([{ sx: .8, sy: .8, yat: 20 }], 400); s.vur(8);
      await s.a([{ t: .9, z: 30, sx: 1.3, sy: 1.3 }], 260, 'ease-in'); await s.son('yut', 15);
    },
    async isikyutan(s) { // bütün ışığı söndürür, karanlıkta yutar
      const a = orta(s.A.el); FX.parla(a.x, a.y, '#0e0618', 6, 900); await s.a([{ z: 40, sx: 1.4, sy: 1.4 }], 520); for (let i = 0; i < 6; i++) { const b = orta(s.D.el); FX.mermi(b, orta(s.A.el), '#fff6b0', 200, 1.4); await s.dur(80); } s.vur(10);
      await s.a([{ t: .9, z: 30, sx: 1.7, sy: 1.6 }], 260, 'ease-in'); await s.son('yut', 16);
    },
    async sonsuz(s) { // kara güneş doğar, kendi kuyruğunu çözüp halka gibi sarar
      const p = orta(s.A.el); FX.parla(p.x, p.y, '#a03cff', 5, 900); FX.halka(p.x, p.y, '#e9a6ff', 4, 900); await s.a([{ z: 120, sx: 1.4, sy: 1.4, don: 720 }], 900, 'ease-out'); s.A.d.don = 0; s.at('ruh', 12, 420, { z0: 130, z1: 30, ara: 35, dag: 120, boy: 30 }); await s.dur(440); for (let i = 0; i < 4; i++) { s.vur(6 + i); await s.dur(110); }
      await s.a([{ t: 1, z: s.ust, sx: 1.6, sy: 1.6 }], 280, 'ease-in'); FX.sars(20); await s.son('yak', 18);
    }
  };
  g.SAHNE = { oyna, temizle, HAREKET, BITIR };
})(this);
