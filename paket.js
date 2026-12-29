// Paket açma: paket önüne düşer, üst şeridi parmakla yırtılır, kartlar tek tek çıkıp desteye uçar.
(function (g) {
  const { oyn, orta, poz, bekle } = FX;
  let acik = null;
  const dokun = kok => new Promise(r => { setTimeout(() => { const f = () => { document.removeEventListener('pointerup', f); document.removeEventListener('keydown', f); r(); }; document.addEventListener('pointerup', f); document.addEventListener('keydown', f); }, 180); });
  function yirt(kok, pk, serit, isik) { // parmağın gittiği kadar yırtılır; bırakınca kaldığı yerde durur
    return new Promise(bitti => {
      let p = 0, son = null, yon = 0;
      const ciz = () => { serit.style.transformOrigin = yon < 0 ? '0 100%' : '100% 100%'; serit.style.transform = `translate3d(${-yon * p * 6}px,${-p * 16}px,0) rotate(${yon * p * 24}deg)`; isik.style.transformOrigin = yon < 0 ? '100% 50%' : '0 50%'; isik.style.transform = `scaleX(${p})`; isik.style.opacity = .4 + p * .6; };
      const bit = () => { kok.removeEventListener('pointerdown', bas); kok.removeEventListener('pointermove', oynat); kok.removeEventListener('pointerup', birak); kok.removeEventListener('pointercancel', birak); document.removeEventListener('keydown', tus); p = 1; yon = yon || 1; ciz(); bitti(yon); };
      const bas = e => { son = e.clientX; };
      const oynat = e => {
        if (son === null) return; const d = e.clientX - son; son = e.clientX; if (!yon && Math.abs(d) > 1) yon = Math.sign(d);
        const ilk = p; p = Math.max(p, p + d * yon / 190); ciz();
        if ((p * 14 | 0) > (ilk * 14 | 0)) { const o = orta(pk); SES.cal('cek', .5); FX.sac(yon > 0 ? o.x - o.w / 2 + o.w * p : o.x + o.w / 2 - o.w * p, o.y - o.h / 2 + 34, 'bakir', 3, 50); if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) { } }
        if (p >= .95) bit();
      };
      const birak = () => { son = null; }, tus = e => { if (e.key === 'Enter' || e.key === ' ') bit(); };
      kok.addEventListener('pointerdown', bas); kok.addEventListener('pointermove', oynat); kok.addEventListener('pointerup', birak); kok.addEventListener('pointercancel', birak); document.addEventListener('keydown', tus);
    });
  }
  // kartlar: [{ html, nadir, soy, renk, not, desteye }], say: destedeki ilk kart sayısı
  async function ac(kartlar, say, tur = {}) {
    kapat(); const kok = acik = document.createElement('div'); kok.id = 'pk';
    kok.innerHTML = `<div class="gok"></div><div class="isiklar"></div><div class="paketk"><div class="agiz"></div><div class="govde" style="${tur.renk ? `--pr:${tur.renk}` : ''}">${tur.soy ? `<span class="kapakk" style="background-image:url(r-y-${tur.soy}.webp)">${resim(kapak(tur.soy))}</span>` : resim('semaver', 3)}<b>${tur.ad ? tur.ad.replace(' Paketi', '') : 'Sokemon'}</b><small>5 kart</small></div><div class="yarik"></div><div class="serit"><span></span></div></div><div class="ipuc">Paketi yırtmak için üst kısmını kaydır</div><div class="destem"><span class="sirt"></span><b>Desten <i>${say}</i></b></div>`;
    document.body.append(kok);
    const $k = s => kok.querySelector(s), pk = $k('.paketk'), ip = $k('.ipuc'), var_ = () => acik === kok;
    $k('.gok').style.opacity = 1; oyn(kok, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    await oyn(pk, [{ transform: 'translate3d(0,-620px,0) rotate(-50deg) scale(1.5)' }, { transform: 'translate3d(0,14px,0) rotate(4deg) scale(1)', offset: .7 }, { transform: 'translate3d(0,-10px,0) rotate(-2deg) scale(1)', offset: .85 }, { transform: 'none' }], { duration: 760, easing: 'ease-in', fill: 'none' });
    if (!var_()) return; let o = orta(pk); FX.halka(o.x, o.y, '#ffc94d', 2.6, 560); FX.sac(o.x, o.y, 'kalp', 16, 190); kok.classList.add('bekler');
    const yon = await yirt(kok, pk, $k('.serit'), $k('.yarik')); if (!var_()) return;
    kok.classList.remove('bekler'); ip.textContent = ''; SES.cal('yirt');
    o = orta(pk); const ust = o.y - o.h / 2 + 30;
    FX.parla(o.x, ust, '#fff', 4, 620); FX.isin(o.x, ust, '#ffc94d'); FX.halka(o.x, ust, '#ffc94d', 3, 600); FX.sac(o.x, ust, 'kalp', 14, 220); FX.sac(o.x, ust, 'bakir', 16, 240);
    const st = $k('.serit').style.transform; oyn($k('.serit'), [{ transform: st }, { transform: `translate3d(${yon * 260}px,-240px,0) rotate(${yon * 320}deg)` }], { duration: 560, easing: 'ease-out' });
    await oyn(pk, [{ transform: 'scale(1)' }, { transform: 'scale(1.12,.92)' }, { transform: 'translate3d(0,90px,0) scale(.92)' }], { duration: 420, fill: 'forwards' });
    const cx = innerWidth / 2, cy = innerHeight * .4, S = Math.min(1.4, innerWidth / FX.W * .64), yigin = orta($k('.destem .sirt'));
    for (const [i, k] of kartlar.entries()) {
      if (!var_()) return; const b = orta(pk), agiz = { x: b.x, y: b.y - b.h * .2, s: .7, ry: 180 }, nad = k.nadir;
      if (nad > 3) { FX.sars(8); await HIKAYE.giris(k.id); if (!var_()) return; }
      pk.style.opacity = 1; const d = FX.ucan(k.html, agiz); pk.animate([{ transform: 'translate3d(0,90px,0) scale(.92)' }, { transform: 'translate3d(0,104px,0) scale(.98,.84)' }, { transform: 'translate3d(0,90px,0) scale(.92)' }], { duration: 260 });
      await oyn(d, [{ transform: poz(agiz) }, { transform: poz({ x: cx, y: cy - 60, s: .9, ry: 180, rz: -8 }) }], { duration: 300, easing: 'ease-out' });
      if (nad > 1) { const e = nad > 3 ? 20 : nad > 2 ? 9 : 5; FX.halka(cx, cy, nad > 2 ? '#ffc94d' : '#dfe9ee', 2.6, 520); await oyn(d, Array.from({ length: e }, (_, j) => ({ transform: poz({ x: cx + (j % 2 ? 6 : -6), y: cy - 60, s: .9 + j * .03, ry: 180, rz: j % 2 ? 4 : -4 }) })), { duration: e * 60 }); }
      await oyn(d, [{ transform: poz({ x: cx, y: cy - 60, s: .95, ry: 180 }) }, { transform: poz({ x: cx, y: cy, s: S * 1.12, ry: 380 }), offset: .7 }, { transform: poz({ x: cx, y: cy, s: S, ry: 360 }) }], { duration: 480, easing: 'ease-out' });
      SES.cal(nad > 2 ? 'ac3' : 'ac' + nad); FX.parla(cx, cy, k.renk, 1.8 + nad * .5, 480); FX.sac(cx, cy, k.soy, 6 + nad * 7, 130 + nad * 40); FX.halka(cx, cy, k.renk, 2.6);
      if (nad > 3) [0, 260, 520, 780].forEach(t => setTimeout(() => { if (!var_()) return; FX.sars(13); FX.parla(cx, cy, k.renk, 4, 520); FX.isin(cx, cy, k.renk); FX.sac(cx, cy, k.soy, 20, 260); }, t));
      if (nad > 2) { FX.isin(cx, cy, '#ffc94d'); FX.sars(10); setTimeout(() => { FX.isin(cx, cy, '#fff'); FX.halka(cx, cy, '#ffc94d', 3.6, 700); }, 200); }
      pk.style.opacity = 0; const n = document.createElement('div'); n.className = 'pknot n' + nad; n.innerHTML = `<b>${['', 'Sıradan', 'Ender', 'Nadide!', 'Ultra Mega!'][nad]}</b>${k.not}`; kok.append(n); oyn(n, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 200 });
      ip.textContent = i < kartlar.length - 1 ? `Sonraki kart için dokun (${i + 1}/${kartlar.length})` : 'Bitirmek için dokun';
      await dokun(kok); if (nad > 3) SES.sahne(); SES.cal('cek'); if (!var_()) { d.remove(); return; } n.remove(); ip.textContent = '';
      if (k.desteye) {
        await oyn(d, [{ transform: poz({ x: cx, y: cy, s: S, ry: 360 }) }, { transform: poz({ x: (cx + yigin.x) / 2 + 60, y: (cy + yigin.y) / 2, s: S * .6, ry: 540, rz: 14 }), offset: .5 }, { transform: poz({ x: yigin.x, y: yigin.y, s: yigin.w / FX.W, ry: 720 }) }], { duration: 440, easing: 'ease-in' });
        $k('.destem i').textContent = ++say; FX.halka(yigin.x, yigin.y, '#ffc94d', 1.1); FX.sac(yigin.x, yigin.y, k.soy, 8, 70);
      } else { FX.sac(cx, cy, 'bakir', 14, 130); await oyn(d, [{ transform: poz({ x: cx, y: cy, s: S, ry: 360 }) }, { transform: poz({ x: cx, y: -60, s: .2, ry: 720 }) }], { duration: 380, easing: 'ease-in' }); }
      d.remove();
    }
    await oyn(kok, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }); if (var_()) kapat();
  }
  function kapat() { if (acik) { acik.remove(); SES.sahne(); } acik = null; }
  g.PAKET = { ac, kapat, get acik() { return !!acik; } };
})(this);
