// Ses çalar. Sesler ve besteler oyuna özgüdür; ses-uret/ klasöründe üretilip ses-*.js dosyalarına konur.
(function (g) {
  const AC = g.AudioContext || g.webkitAudioContext, veri = {}, coz = new Map(), son = {};
  let ctx = null, sesG, muzG, ayar = { ses: 1, muz: 1 }, taban = 'menu', ustte = null, calan = null;
  const uygula = () => { if (ctx) { sesG.gain.value = +ayar.ses || 0; muzG.gain.value = (+ayar.muz || 0) * .5; } };
  const yukle = d => new Promise((ok, yok) => { const s = document.createElement('script'); s.src = d; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); yok(); }; document.head.append(s); });
  function tampon(k) { // 'm-evren' gibi; bir kez çözülür
    if (!coz.has(k)) coz.set(k, (async () => {
      if (!veri[k]) await yukle(k[0] === 'm' ? `ses-${k}.js` : 'ses-efekt.js');
      const [sure, b64] = veri[k], h = atob(b64), u = new Uint8Array(h.length); for (let i = 0; i < h.length; i++) u[i] = h.charCodeAt(i);
      if (k[0] === 'm') delete veri[k];
      const b = await new Promise((ok, yok) => ctx.decodeAudioData(u.buffer, ok, yok)); return { b, sure };
    })().catch(() => { coz.delete(k); return null; }));
    return coz.get(k);
  }
  // Çözülmüş müzik çok yer tutar; menü ve düello dışında yalnızca son çalınan durur.
  const ayikla = a => { for (const k of coz.keys()) if (k[0] === 'm' && !['m-menu', 'm-savas', 'm-' + a].includes(k)) coz.delete(k); };
  // Küçük telefon hoparlörü pes sesleri veremez: pesin duyulur üst tınıları eklenir, tizler açılır, sonuç yükseltilip sınırlanır.
  function zincir(c) {
    const n = (t, o) => { const x = c[t](); for (const a in o) if (a === 'type' || a === 'curve') x[a] = o[a]; else x[a].value = o[a]; return x; }, bagla = (...l) => { l.reduce((a, b) => (a.connect(b), b)); };
    const gir = n('createGain', { gain: 1 }), egri = Float32Array.from({ length: 1025 }, (_, i) => { const x = i / 512 - 1; return Math.tanh(x * 5 + .6) - Math.tanh(.6); });
    const raf = n('createBiquadFilter', { type: 'highshelf', frequency: 700, gain: 7 }), sik = n('createDynamicsCompressor', { threshold: -32, knee: 10, ratio: 8, attack: .003, release: .2 });
    const son1 = n('createWaveShaper', { curve: Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.7) * .97) });
    bagla(gir, n('createBiquadFilter', { type: 'highpass', frequency: 110 }), raf);
    bagla(gir, n('createBiquadFilter', { type: 'lowpass', frequency: 320 }), n('createWaveShaper', { curve: egri }), n('createBiquadFilter', { type: 'bandpass', frequency: 900, Q: .5 }), n('createGain', { gain: .6 }), raf);
    bagla(raf, sik, n('createGain', { gain: 2.6 }), son1, c.destination); return gir; // sıkıştırılan ses telefonda yükseltilir
  }
  function kur() {
    if (ctx || !AC) return; ctx = new AC({ latencyHint: 'interactive' }); const k = zincir(ctx);
    sesG = ctx.createGain(); muzG = ctx.createGain(); sesG.connect(k); muzG.connect(k); uygula(); calistir();
    (async () => { await yukle('ses-efekt.js').catch(() => { }); for (const e of Object.keys(veri).filter(x => x[0] === 'e')) await tampon(e); })();
  }
  const PES = { vur: 2.4, agir: 2, can: 2.6, carp: 2, kir: 1.5, kaybet: 2, kazan: 1.6, erlik: 1.8, tepegoz: 1.8, evrim: 1.5, mega: 1.6 }; // pes efektler müziğin altında kalmasın
  async function cal(a, v = 1, hiz = 1) {
    if (!ctx || !ayar.ses || document.hidden || ctx.state !== 'running') return; const t = performance.now(); if (t - (son[a] || 0) < 55) return; son[a] = t;
    const x = await tampon('e-' + a); if (!x || performance.now() - t > 250) return; // geç kalan ses çalınmaz
    const s = ctx.createBufferSource(), z = ctx.createGain(); s.buffer = x.b; s.playbackRate.value = hiz * (.96 + Math.random() * .08); z.gain.value = v * (PES[a] || 1); s.connect(z); z.connect(sesG); s.start();
  }
  async function calistir() {
    const a = ustte || taban, uygun = () => a === (ustte || taban) && ayar.muz && !(calan && calan.a === a); if (!ctx || !uygun()) return;
    const x = await tampon('m-' + a); if (!x || !uygun()) return;
    sustur(); ayikla(a); const s = ctx.createBufferSource(), z = ctx.createGain(), t = ctx.currentTime; s.buffer = x.b; s.loop = true; s.loopEnd = x.sure;
    z.gain.setValueAtTime(0, t); z.gain.linearRampToValueAtTime(1, t + .4); s.connect(z); z.connect(muzG); s.start(); calan = { a, s, z, t };
  }
  function sustur() { if (!calan) return; const { s, z, t: t0 } = calan, t = ctx.currentTime; z.gain.cancelScheduledValues(0); z.gain.setValueAtTime(Math.min(1, (t - t0) / .4), t); z.gain.linearRampToValueAtTime(0, t + .5); s.stop(t + .55); calan = null; }
  const uyan = () => { kur(); if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => { }); };
  ['pointerdown', 'pointerup', 'keydown'].forEach(t => document.addEventListener(t, uyan, true));
  document.addEventListener('visibilitychange', () => { if (ctx) (document.hidden ? ctx.suspend() : ctx.resume()).catch(() => { }); });
  g.SES = {
    cal, uyan, zincir, veri: v => Object.assign(veri, v), get durum() { return { calan: calan && calan.a, taban, ustte, ctx: ctx && ctx.state, cozulen: [...coz.keys()] }; },
    hazirla: a => { if (ctx && ayar.muz) tampon('m-' + a); },
    muzik(a) { if (taban !== a) { taban = a; calistir(); } }, // ekranın müziği
    sahne(a = null) { if (ustte !== a) { ustte = a; calistir(); } }, // hikâye ve paket sahnelerinde üstüne geçen müzik
    ayarla(y) { ayar = { ...ayar, ...y }; uygula(); if (ctx) ayar.muz ? calistir() : sustur(); }
  };
})(this);
