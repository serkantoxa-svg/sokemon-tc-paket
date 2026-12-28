// Girişler: PlayStation kumandası (uygulamada Android'den, tarayıcıda Gamepad API'den), dokunma, klavye ve fare.
(function (g) {
  const TEL = g.Telefon || null, tut = {}, once = {}, bas = {}; let lx = 0, ly = 0, bx = 0, by = 0, kumandaVar = false, sonKumanda = -1e9, dokunma = matchMedia('(pointer:coarse)').matches;
  // Eylem -> Android tuş kodu. NORMAL: X=96 O=97 kare=99 ucgen=100 L1/R1=102/103 L2/R2=104/105. GENEL: telefonun kumandayı tanımadığı düzen (DualSense, Android 10).
  const NORMAL = { zip: 96, geri: 97, vur: 97, et: 99, menu: 100, sar: 102, ileri: 103, yavas: 104, dur: 105, kos: 106, egil: 107, ayar: 108, harita: 109, kul: 19, birak: 20, slotS: 21, slotG: 22, l1: 102, r1: 103, alcal: -1, yukari: 19, asagi: 20, sol: 21, sag: 22, bakis: 200 };
  const GENEL = { zip: 97, geri: 98, vur: 98, et: 96, menu: 99, sar: 100, ileri: 101, yavas: 102, dur: 103, kos: 109, egil: 108, ayar: 105, harita: 104, kul: 19, birak: 20, slotS: 21, slotG: 22, l1: 100, r1: 101, alcal: -1, yukari: 19, asagi: 20, sol: 21, sag: 22, bakis: 200 };
  let ozel = null, genel = false, ogren = null; const duzen = () => ozel || (genel ? GENEL : NORMAL);
  const WEB = [96, 97, 99, 100, 102, 103, 104, 105, 109, 108, 106, 107, 19, 20, 21, 22, 0, 200];
  const olu = v => Math.abs(v) < .14 ? 0 : (v - Math.sign(v) * .14) / .86;
  function pad() {
    let e = [0, 0, 0, 0], kod = null, tet = [0, 0], urun = '';
    if (TEL && TEL.kumanda) { const s = TEL.kumanda(); if (s) { const [a, k, u] = s.split('|'), n = a.split(',').map(Number); e = [n[0], n[1], n[2], n[3]]; tet = [n[4], n[5]]; kod = k ? k.split(',').map(Number) : []; if (n[6] < -.5) kod.push(21); if (n[6] > .5) kod.push(22); if (n[7] < -.5) kod.push(19); if (n[7] > .5) kod.push(20); urun = u; } }
    else if (navigator.getGamepads) { const p = [...navigator.getGamepads()].find(q => q && q.connected && q.axes.length >= 4); if (p) { e = [...p.axes].slice(0, 4); kod = []; tet = [p.buttons[6] ? p.buttons[6].value : 0, p.buttons[7] ? p.buttons[7].value : 0]; p.buttons.forEach((b, i) => { if ((b.pressed || b.value > .4) && WEB[i]) kod.push(WEB[i]); }); } }
    if (!kod) { kumandaVar = false; return null; } kumandaVar = true;
    if (!genel && !ozel && (urun === '54c:ce6' || kod.includes(98) || kod.includes(101))) genel = true; // tanınmayan Sony düzeni
    if (!genel && tet[0] > .4) kod.push(104); if (!genel && tet[1] > .4) kod.push(105);
    if (kod.length || e.some(v => Math.abs(v) > .3)) sonKumanda = performance.now(); const D = duzen(); return { e: e.map(olu), kod, tet: [Math.max(tet[0], kod.includes(D.yavas) ? 1 : 0), Math.max(tet[1], kod.includes(D.dur) ? 1 : 0)].map((v, i) => tet[i] > .05 ? tet[i] : v) };
  }
  // ---------- klavye ve fare ----------
  const TUS = { KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', ArrowUp: 'yukari', ArrowDown: 'asagi', ArrowLeft: 'sol', ArrowRight: 'sag', Space: 'zip', Enter: 'zip', KeyE: 'et', KeyF: 'dur', KeyQ: 'yavas', KeyZ: 'sar', KeyC: 'ileri', KeyG: 'birak', KeyX: 'kul', KeyV: 'slotG', KeyH: 'vur', KeyR: 'egil', ShiftLeft: 'kos', Tab: 'menu', KeyM: 'harita', F3: 'bakis', Escape: 'geri' }, kl = {};
  addEventListener('keydown', e => { if (/INPUT/.test(e.target.tagName)) return; if (TUS[e.code]) { kl[TUS[e.code]] = 1; e.preventDefault(); } }); addEventListener('keyup', e => { if (TUS[e.code]) kl[TUS[e.code]] = 0; }); addEventListener('blur', () => { for (const k in kl) kl[k] = 0; for (const k in dk) dk[k] = 0; });
  // ---------- dokunma ----------
  const dk = {}; let fx = null, fy = 0, kenX = 0; let jx = 0, jy = 0, jid = null, bid = null, jo = null, bo = null;
  function kur(tuval) {
    const cub = document.getElementById('cubuk'), top = cub.firstElementChild;
    tuval.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') { if (document.pointerLockElement !== tuval) { try { const p = tuval.requestPointerLock(); if (p && p.catch) p.catch(() => { kilitYok = 1; }); } catch (x) { kilitYok = 1; } } if (document.pointerLockElement === tuval || kilitYok) kl[e.button === 2 ? sur === 'silah' ? 'nis' : sur === 'yaya' ? 'kolR' : 'et' : sur === 'yaya' ? 'kolL' : 'vur'] = 1; return; }
      dokunma = true; tuval.setPointerCapture(e.pointerId);
      if (e.clientX < innerWidth * .42 && (jid === null || !tuval.hasPointerCapture(jid))) { jid = e.pointerId; jo = [e.clientX, e.clientY]; cub.style.cssText = `display:block;left:${jo[0]}px;top:${jo[1]}px`; } else { bid = e.pointerId; bo = [e.clientX, e.clientY]; }
    });
    tuval.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') { if (document.pointerLockElement === tuval) { bx += e.movementX * .0024; by -= e.movementY * .0024; kenX = 0; fx = null; } else { if (fx !== null) { bx += (e.clientX - fx) * .0042; by -= (e.clientY - fy) * .0036; } fx = e.clientX; fy = e.clientY; const u = e.clientX / innerWidth; kenX = u < .07 ? u / .07 - 1 : u > .93 ? (u - .93) / .07 : 0; } return; }
      if (e.pointerId === jid) { let x = (e.clientX - jo[0]) / 52, y = (e.clientY - jo[1]) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } jx = x; jy = y; top.style.transform = `translate(${x * 36}px,${y * 36}px)`; } else if (e.pointerId === bid) { bx += (e.clientX - bo[0]) * .0062; by -= (e.clientY - bo[1]) * .0056; bo = [e.clientX, e.clientY]; }
    });
    tuval.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { fx = null; kenX = 0; } });
    const son = e => { if (e.pointerType === 'mouse') { if (e.button === 2) kl.et = kl.nis = kl.kolR = 0; else kl.vur = kl.kolL = 0; return; } if (e.pointerId === jid) { jid = null; jx = jy = 0; cub.style.display = 'none'; top.style.transform = ''; } if (e.pointerId === bid) bid = null; };
    tuval.addEventListener('pointerup', son); tuval.addEventListener('pointercancel', son); tuval.addEventListener('contextmenu', e => e.preventDefault());
    document.querySelectorAll('[data-t]').forEach(b => { const a = b.dataset.t; 
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (b.dataset.kal) { dk[a] = dk[a] ? 0 : 1; b.classList.toggle('acik', !!dk[a]); } else { dk[a] = 1; b.classList.add('acik'); } });
      let ko = null; b.addEventListener('pointerdown', e => { ko = [e.clientX, e.clientY]; }); b.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || !ko || !b.hasPointerCapture(e.pointerId)) return; const x = e.clientX - ko[0], y = e.clientY - ko[1]; if (!ko[2] && Math.hypot(x, y) < 12) return; bx += x * .0062; by -= y * .0056; ko = [e.clientX, e.clientY, 1]; });
      const k = () => { ko = null; if (!b.dataset.kal) { dk[a] = 0; b.classList.remove('acik'); } }; b.addEventListener('pointerup', k); b.addEventListener('pointercancel', k); b.addEventListener('lostpointercapture', k); });
  }
  const eylemler = Object.keys(NORMAL); let sur = null, yuT = 0, yuK = 0, kilitYok = 0;
  function oku(dt, hassas = 1) {
    const p = pad(), D = duzen(); lx = jx; ly = jy; if (kl.w) ly = -1; if (kl.s) ly = 1; if (kl.a) lx = -1; if (kl.d) lx = 1; bx += ((kl.sag ? 1 : 0) - (kl.sol ? 1 : 0) + kenX) * dt * 2.1; by += ((kl.yukari ? 1 : 0) - (kl.asagi ? 1 : 0)) * dt * 1.4;
    if (p) { if (Math.hypot(p.e[0], p.e[1]) > .01) { lx = p.e[0]; ly = p.e[1]; } bx += p.e[2] * Math.abs(p.e[2]) ** .6 * dt * 3.1 * hassas; by -= p.e[3] * Math.abs(p.e[3]) ** .6 * dt * 2.1 * hassas; if (ogren && p.kod.length && !ogren.bekle) { const k = p.kod[0]; ogren.bekle = 1; ogren.f(k); } if (ogren && !p.kod.length) ogren.bekle = 0; }
    const yu = !!p && p.kod.includes(D.vur); if (!sur || sur === 'heli') { yuT = 0; yuK = yu; } else if (!yu) yuK = 0; const dn = yu && !yuK, yuB = !dn && yuT > 0 && yuT < .26 && sur; yuT = dn ? yuT + dt : 0; // ○: dokun durdur, basılı tut yavaşlat
    for (const a of eylemler) { let pk = p && !ogren && p.kod.includes(D[a]); if (sur && p) { if (a === 'dur') pk = !!yuB; if (a === 'yavas') pk = yuT >= .26; if (a === 'vur') pk = sur === 'silah' && p.kod.includes(D.dur); if (a === 'geri' && sur !== 'heli' && sur !== 'ucak') pk = false; } const v = !!(dk[a] || kl[a] || pk); bas[a] = v && !tut[a]; once[a] = !v && tut[a]; tut[a] = v; }
    const r = { lx, ly, bx, by, bas, tut, birak: once, pad: !!p, kol: sur === 'yaya' ? [Math.max(kl.kolL ? 1 : 0, p ? p.tet[0] : 0), Math.max(kl.kolR ? 1 : 0, p ? p.tet[1] : 0)] : [0, 0], gaz: sur && p ? p.tet[1] : 0, fren: sur && p ? p.tet[0] : 0, nis: sur === 'silah' && !!(kl.nis || dk.nis || (p && p.tet[0] > .3)) }; bx = by = 0; return r;
  }
  const simge = a => performance.now() - sonKumanda < 20000 ? { zip: '✕', geri: '○', et: '□', menu: '△', sar: 'L1', ileri: 'R1', yavas: '○ basılı', dur: '○', vur: 'R2', kul: 'yön ↑', birak: 'yön ↓', harita: 'Create', bakis: 'Create basılı', egil: 'R3' }[a] : dokunma ? '' : { zip: 'Boşluk', geri: 'Esc', et: 'E', menu: 'Tab', sar: 'Z', yavas: 'Q', dur: 'F', ileri: 'C', vur: 'H', kul: 'X', birak: 'G', harita: 'M', bakis: 'F3', egil: 'R' }[a];
  g.KUMANDA = { surus(t) { sur = t; }, kur, oku, simge, get sur() { return sur; }, get var() { return kumandaVar; }, get kumandada() { return performance.now() - sonKumanda < 20000; }, get dokunma() { return dokunma; }, ogren(f) { ogren = f ? { f, bekle: 1 } : null; }, ozel(o) { ozel = o ? { ...NORMAL, ...o } : null; }, kapaTus(a) { dk[a] = 0; } };
})(this);
