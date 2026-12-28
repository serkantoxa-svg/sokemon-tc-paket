// Arkadaşlarla aynı şehir: oda koduyla herkese açık bir MQTT aktarıcısı üzerinden konum paylaşılır.
// Giden veri: takma ad, oyun içi konum, kıyafet rengi, hazır sözler ve oyun parası. Gerçek konum ya da kişisel bilgi gitmez.
(function (g) {
  const SUNUCU = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'], HARF = 'ABCDEFGHJKLMNPRSTUVYZ23456789', enc = new TextEncoder(), dec = new TextDecoder();
  const rast = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => HARF[b % HARF.length]).join('');
  // ---- küçük MQTT 3.1.1 istemcisi (yalnızca QoS 0) ----
  const metin = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const paket = (tip, govde) => { const u = []; let n = govde.length; do { let b = n % 128; n = n / 128 | 0; u.push(n ? b | 128 : b); } while (n); const r = new Uint8Array(1 + u.length + govde.length); r[0] = tip; r.set(u, 1); r.set(govde, 1 + u.length); return r; };
  function mqtt(url, konu, gelen, durum) {
    let ws, kapali = false, nabiz, tampon = new Uint8Array(0), bekleme = 800;
    const bag = () => {
      if (kapali) return; tampon = new Uint8Array(0);
      try { ws = new WebSocket(url, 'mqtt'); } catch (e) { setTimeout(bag, 3000); return; }
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => ws.send(paket(0x10, [...metin('MQTT'), 4, 2, 0, 30, ...metin('is' + rast(14))]));
      ws.onmessage = e => {
        const y = new Uint8Array(e.data), t = new Uint8Array(tampon.length + y.length); t.set(tampon); t.set(y, tampon.length); tampon = t;
        for (;;) {
          let n = 0, k = 1, i = 1, b; if (tampon.length < 2) return;
          do { if (i >= tampon.length) return; b = tampon[i++]; n += (b & 127) * k; k *= 128; } while (b & 128 && i < 5);
          if (n > 400000) { ws.close(); return; } if (tampon.length < i + n) return;
          const tip = tampon[0] >> 4, gv = tampon.slice(i, i + n); tampon = tampon.slice(i + n);
          if (tip === 2) { if (gv[1]) { ws.close(); return; } ws.send(paket(0x82, [0, 1, ...metin(konu), 0])); clearInterval(nabiz); nabiz = setInterval(() => ws.readyState === 1 && ws.send(paket(0xC0, [])), 12000); }
          else if (tip === 9) { bekleme = 800; durum(true); }
          else if (tip === 3) { const u = gv[0] << 8 | gv[1]; let v; try { v = JSON.parse(dec.decode(gv.slice(2 + u))); } catch (x) { continue; } if (v && typeof v === 'object') gelen(v); }
        }
      };
      ws.onclose = () => { clearInterval(nabiz); if (kapali) return; durum(false); setTimeout(bag, bekleme); bekleme = Math.min(8000, bekleme * 1.7); };
    };
    bag();
    return { yolla(k, v, kalici) { if (ws && ws.readyState === 1) { const b = metin(k), d = enc.encode(JSON.stringify(v)), t = new Uint8Array(b.length + d.length); t.set(b); t.set(d, b.length); ws.send(paket(kalici ? 0x31 : 0x30, t)); } }, kapat() { kapali = true; clearInterval(nabiz); if (ws) ws.close(); } };
  }
  const sayi = (x, a, b) => { x = +x; return x >= a && x <= b ? x : null; }, temiz = t => String(t || '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  const SOZ = ['Selam!', 'Yanıma gel!', 'Beni takip et!', 'İş var, gel!', 'Bravo!', 'Hahaha!', 'Bekle beni!', 'Görüşürüz!', 'Yarışalım mı?', 'Arabaya atla!', 'Polis geliyor!', 'Neredesin?', 'Çok iyi oynadın!', 'Tamam!', 'Olmaz!', 'Yardım et!'], SINIR = 19;
  let hat = [], oda = '', ben = rast(8), kul = {}, gor = new Set(), son = 0, sira = 0;
  const yay = v => { v.i = ben; v.n = ++sira; hat.forEach(h => h.yolla(`zamansehri/1/${oda}`, v)); };
  function gelen(v) {
    if (typeof v.i !== 'string' || !/^[A-Z0-9]{8}$/.test(v.i) || v.i === ben || !Number.isInteger(v.n)) return; const a = v.i + v.n; if (gor.has(a)) return; gor.add(a); if (gor.size > 2400) gor = new Set([...gor].slice(-900));
    let k = kul[v.i];
    if (v.t === 'k') { const x = sayi(v.x, -160000, 160000), y = sayi(v.y, -20, 400), z = sayi(v.z, -160000, 160000), yon = sayi(v.a, -10, 10); if (x === null || y === null || z === null || yon === null) return;
      if (!k) { if (Object.keys(kul).length >= SINIR) return; k = kul[v.i] = { id: v.i, x, y, z, yon, faz: 0, adim: 0 }; g.AG.olay('girdi', temiz(v.ad) || 'Oyuncu'); }
      if (v.n < (k.n || 0)) return; k.n = v.n; if (Math.hypot(x - k.x, z - k.z) > 14 || k.hx === undefined) { k.x = x; k.y = y; k.z = z; } k.hx = x; k.hy = y; k.hz = z; k.hyon = yon; k.ad = temiz(v.ad) || 'Oyuncu'; k.r = sayi(v.r, 0, 11) | 0; k.p = sayi(v.p, 0, 7) | 0; k.g = typeof v.g === 'string' && /^[0-9.]{7,30}$/.test(v.g) ? v.g : '0.2.0.0'; k.yol = typeof v.y2 === 'string' && /^[A-Z0-9]{8}$/.test(v.y2) ? v.y2 : ''; k.eg = v.e ? 1 : 0; k.arac = !!v.o; k.tur = ['', 'araba', 'motor', 'tekne', 'heli', 'bisiklet', 'atv', 'spor', 'kamyonet', 'otobus', 'jetski', 'ucak'][v.o | 0]; k.son = Date.now(); return; }
    if (!k) return;
    if (v.t === 's' && SOZ[v.s]) { k.soz = SOZ[v.s]; k.sozt = Date.now(); g.AG.olay('soz', k.ad + ': ' + k.soz, 0, k.id); }
    if (['y', 'yk', 'yb', 'eb', 'ek', 'e', 'm'].includes(v.t)) { if (g.AG.oyun) g.AG.oyun(k, v); return; }
    if (v.h !== ben) return;
    if (v.t === 'p') { const n = sayi(v.p, 1, 500); if (n) g.AG.olay('para', k.ad, Math.floor(n), k.id); }
    if (v.t === 'c') { delete kul[v.i]; }
  }
  g.AG = { SOZ, SINIR, kul, oyun: null, get ben() { return ben; }, yolla(v) { if (oda) yay(v); }, olay() { }, get oda() { return oda; }, get bagli() { return hat.some(h => h.ok); }, yeniKod: () => rast(6), kodMu: k => /^[A-Z0-9]{6}$/.test(k),
    gir(k) { this.cik(); oda = k; ben = rast(8); hat = SUNUCU.map(u => { const h = mqtt(u, `zamansehri/1/${k}`, gelen, d => { h.ok = d; }); return h; }); },
    cik() { hat.forEach(h => h.kapat()); hat = []; oda = ''; for (const k in kul) delete kul[k]; },
    konum(o) { const t = Date.now(); if (!oda || t - son < 180) return; son = t; yay({ t: 'k', ...o }); for (const k in kul) if (t - kul[k].son > 12000) { g.AG.olay('cikti', kul[k].ad); delete kul[k]; } },
    soz(s) { yay({ t: 's', s }); }, para(h, p) { yay({ t: 'p', h, p }); } };
})(this);
