// Online düello: iki telefon, oda koduyla herkese açık bir MQTT aktarıcısı üzerinden konuşur.
// Kişisel bilgi gönderilmez; yalnızca oda kodu, rastgele kimlik, deste ve hamleler gider.
(function (g) {
  const SURUM = 21, SUNUCU = { E: 'wss://broker.emqx.io:8084/mqtt', H: 'wss://broker.hivemq.com:8884/mqtt' }, HARF = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
  const KOPTU = 14000, GITTI = 75000, enc = new TextEncoder(), dec = new TextDecoder();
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
      ws.onopen = () => ws.send(paket(0x10, [...metin('MQTT'), 4, 2, 0, 30, ...metin('td' + rast(14))]));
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
  // ---- gelen veriyi denetle: yalnızca bilinen kartlar ve makul sayılar geçer ----
  const say = (x, a, b) => { x = Math.round(+x); return x >= a && x <= b ? x : a; };
  const kartMi = id => typeof id === 'string' && Object.prototype.hasOwnProperty.call(KART, id);
  const desteMi = d => Array.isArray(d) && d.length >= 12 && d.length <= 20 && d.every(kartMi) && d.every(c => d.filter(x => x === c).length <= kopya(c));
  const temizV = v => v && kartMi(v.id) ? { id: v.id, sv: say(v.sv, 1, 3), guc: say(v.guc, 0, 999), can: say(v.can, 0, 999), kure: say(v.kure || 0, 0, 99), savun: !!v.savun } : null;
  const temizO = (o, kendi) => ({ can: say(o.can, 0, 15), akce: say(o.akce, 0, 40), ust: say(o.ust, 0, 6), kure: say(o.kure || 0, 0, 1), ceket: say(o.ceket || 0, 0, 1), alan: kartMi(o.alan) ? o.alan : 0, deste: Array(say(o.deste, 0, 40)).fill(null), el: kendi && Array.isArray(o.el) ? o.el.filter(kartMi).slice(0, 6) : Array(say(o.el, 0, 6)).fill(null), saha: [0, 1, 2, 3].map(i => temizV(o.saha && o.saha[i])) });
  const OLAY = ['esya', 'can', 'son', 'cek', 'tur', 'kure', 'hasar', 'olum', 'ilerle', 'evrim', 'koy', 'kivilcim', 'cosku', 'degis', 'kureVer', 'savun', 'saldir', 'sifa', 'koru', 'ofke', 'bereket', 'nefes', 'dogus', 'hukum', 'zehir', 'sonnefes', 'dondur', 'tas', 'alan', 'alanetki'];
  const cift = s => [temizO(s[0], true), temizO(s[1], false)];
  function coz(m) { // ev sahibinin iletisi -> misafirin kendi gözünden durum
    const G = { o: cift(m.G.o), sira: m.G.sira ? 1 : 0, biten: m.G.biten === 0 || m.G.biten === 1 ? m.G.biten : null, degisti: !!m.G.degisti, olay: [], iz: true };
    const ol = (Array.isArray(m.ol) ? m.ol : []).slice(0, 80).filter(e => e && OLAY.includes(e.t) && (e.id === undefined || kartMi(e.id))).map(e => ({ t: e.t, p: e.p ? 1 : 0, y: say(e.y || 0, 0, 3), n: say(e.n || 0, -999, 999), ...(e.id ? { id: e.id } : {}), ...(e.mod === 'sik' || e.mod === 'yumruk' ? { mod: e.mod } : {}), sv: say(e.sv || 1, 1, 3), s: cift(e.s) }));
    ol.forEach((e, i) => { if (!(+m.ol[i]?.n)) e.n = 0; });
    return { G, ol };
  }
  // Durumu karşı tarafın gözünden yazar; rakibin eli ve desteler yalnızca sayı olarak gider.
  const cevir = o => [1, 0].map(p => ({ can: o[p].can, akce: o[p].akce, ust: o[p].ust, kure: o[p].kure, ceket: o[p].ceket, alan: o[p].alan || 0, deste: o[p].deste.length, el: p ? o[p].el : o[p].el.length, saha: o[p].saha }));
  const paketle = (G, ol) => ({ G: { o: cevir(G.o), sira: 1 - G.sira, biten: G.biten === null ? null : 1 - G.biten, degisti: G.degisti }, ol: ol.map(({ s, p, ...e }) => ({ ...e, p: 1 - p, s: cevir(s) })) });

  // ---- sıralı ve kayıpsız iletim: onaylanmayan ileti yeniden gönderilir ----
  function oturum(kod, evsahibi, haber) {
    const kok = `tilsimdestesi/v1/${kod}/`, ben = rast(12); let es = null, n = 0, beklenen = 1, son = 0, koptu = false, bitti = false;
    const giden = [], kuyruk = [], ara = new Map(), bek = [];
    const ver = v => { if (bek.length) bek.shift()(v); else kuyruk.push(v); };
    const at = x => ag.yolla(kok + (evsahibi ? 'm' : 'e'), { f: ben, t: es, s: SURUM, a: beklenen - 1, ...x });
    const ag = mqtt(SUNUCU[kod[0]], kok + (evsahibi ? 'e' : 'm'), m => {
      if (bitti || typeof m.f !== 'string' || m.f.length > 20) return;
      if (m.s !== SURUM) { haber('surum'); return; }
      if (!es) { if (evsahibi ? !m.selam : m.t !== ben) return; es = m.f; son = Date.now(); haber('geldi'); if (evsahibi) at({}); }
      if (m.f !== es) { if (evsahibi && m.selam) ag.yolla(kok + 'm', { f: ben, t: m.f, s: SURUM, dolu: 1 }); return; }
      if (m.dolu) { haber('dolu'); return; }
      son = Date.now(); if (koptu) { koptu = false; haber('dondu'); }
      if (Number.isInteger(m.tp) && m.tp >= 0 && m.tp < 8 && api.ontepki) api.ontepki(m.tp);
      while (giden.length && giden[0].n <= m.a) giden.shift();
      if (m.n >= beklenen && m.n < beklenen + 200) { ara.set(m.n, m.v); while (ara.has(beklenen)) { ver(ara.get(beklenen)); ara.delete(beklenen++); } at({}); }
    }, ok => { haber(ok ? 'bagli' : 'agyok'); if (ok && !evsahibi && !es) at({ selam: 1 }); });
    const saat = setInterval(() => {
      if (!es) { if (!evsahibi) at({ selam: 1 }); return; }
      if (giden.length) giden.slice(0, 5).forEach(x => at(x)); else at({});
      const u = Date.now() - son; if (u > GITTI) haber('gitti'); else if (u > KOPTU && !koptu) { koptu = true; haber('koptu'); }
    }, 2500);
    const api = { evsahibi, kod, ontepki: null, tepki(i) { at({ tp: i }); }, yolla(v) { const x = { n: ++n, v }; giden.push(x); at(x); }, al: () => kuyruk.length ? Promise.resolve(kuyruk.shift()) : new Promise(r => bek.push(r)), kapat() { if (bitti) return; bitti = true; clearInterval(saat); ag.kapat(); } };
    return api;
  }
  // Oda kuran, önce hangi aktarıcıya ulaşabiliyorsa onu seçer; kodun ilk harfi aktarıcıyı söyler.
  const dene = k => new Promise((ok, yok) => { const w = new WebSocket(SUNUCU[k], 'mqtt'), z = setTimeout(() => { w.close(); yok(); }, 7000); w.onopen = () => { clearTimeout(z); w.close(); ok(k); }; w.onerror = () => { clearTimeout(z); yok(); }; });
  async function kur(haber) { let k; try { k = await dene('E'); } catch (e) { k = await dene('H'); } return oturum(k + rast(6), true, haber); }
  // ---- profil: arkadaş kodu konusuna kalıcı (retain) ileti olarak yazılır; kodu bilen okuyabilir ----
  const profKonu = k => `tilsimdestesi/v1/profil/${k}`;
  const temizP = v => v && typeof v === 'object' && typeof v.ad === 'string' ? { ad: v.ad.replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu', simge: kartMi(v.simge) ? v.simge : 'yumak', vitrin: Array.isArray(v.vitrin) ? v.vitrin.filter(kartMi).slice(0, 3) : [], kart: say(v.kart, 0, 5000), galip: say(v.galip, 0, 1e6), rozet: say(v.rozet, 0, 500), ser: say(v.ser, 0, 500), altin: say(v.altin, 0, 5000), lig: say(v.lig || 0, 0, 4) } : null;
  function profilYayinla(kod, v) {
    Object.values(SUNUCU).forEach(url => { let h = null; const z = setTimeout(() => h && h.kapat(), 10000); h = mqtt(url, profKonu(kod) + '/yok', () => { }, ok => { if (ok && h) { h.yolla(profKonu(kod), v, true); setTimeout(() => { clearTimeout(z); h.kapat(); }, 1200); } }); });
  }
  const profilAl = kod => new Promise(ok => {
    const hs = []; let bitti = false; const son = v => { if (bitti) return; bitti = true; hs.forEach(h => h.kapat()); ok(v); };
    setTimeout(() => son(null), 9000); Object.values(SUNUCU).forEach(url => hs.push(mqtt(url, profKonu(kod), v => { const p = temizP(v); if (p) son(p); }, () => { })));
  });
  // ---- klan: her üye kendi kaydını klan konusunun altına kalıcı yazar; okuyan hepsini birden alır ----
  const kaliciYaz = (konu, v) => Object.values(SUNUCU).forEach(url => { let h = null; const z = setTimeout(() => h && h.kapat(), 10000); h = mqtt(url, konu + '/yok', () => { }, ok => { if (ok && h) { h.yolla(konu, v, true); setTimeout(() => { clearTimeout(z); h.kapat(); }, 1200); } }); });
  const klanKonu = k => `tilsimdestesi/v1/klan/${k}`, klanKodMu = k => /^K[A-Z2-9]{6}$/.test(k), klanKodUret = () => 'K' + rast(6);
  const temizK = v => v && typeof v === 'object' && /^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(v.kod) && typeof v.ad === 'string' ? { kod: v.kod, ad: v.ad.replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu', kad: typeof v.kad === 'string' ? v.kad.replace(/[<>&"'`]/g, '').slice(0, 18) : '', simge: kartMi(v.simge) ? v.simge : 'yumak', p: say(v.p || 0, 0, 1e5), w: say(v.w || 0, 0, 1e7), z: say(v.z || 0, 0, 9e15), cik: !!v.cik, sv: typeof v.sv === 'string' && /^K[A-Z2-9]{6}$/.test(v.sv) ? v.sv : '' } : null;
  function klanYaz(k, v) { if (klanKodMu(k) && temizK(v)) kaliciYaz(klanKonu(k) + '/' + v.kod, v); }
  const klanOku = (k, ms = 5000) => new Promise(ok => {
    if (!klanKodMu(k)) { ok([]); return; } const u = new Map(), hs = [];
    Object.values(SUNUCU).forEach(url => hs.push(mqtt(url, klanKonu(k) + '/+', v => { const x = temizK(v); if (x && (!u.has(x.kod) || x.z > u.get(x.kod).z)) u.set(x.kod, x); }, () => { })));
    setTimeout(() => { hs.forEach(h => h.kapat()); ok([...u.values()].filter(x => !x.cik)); }, ms);
  });
  // ---- klan sohbeti: her üye son mesajlarını klan/<kod>/s/<arkkod> altına kalıcı yazar ----
  const temizT = t => String(t || '').replace(/[<>&"'`\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
  const temizS = v => v && typeof v === 'object' && /^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(v.kod) && Array.isArray(v.m) ? { kod: v.kod, ad: String(v.ad || '').replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu', m: v.m.slice(-15).map(x => x && { t: temizT(x.t), z: say(x.z || 0, 0, 9e15) }).filter(x => x && x.t) } : null;
  function sohbetYaz(k, v) { const x = temizS(v); if (klanKodMu(k) && x) kaliciYaz(klanKonu(k) + '/s/' + x.kod, x); }
  function sohbetDinle(k, gelen) {
    if (!klanKodMu(k)) return { kapat() { } };
    const hs = Object.values(SUNUCU).map(url => mqtt(url, klanKonu(k) + '/s/+', v => { const x = temizS(v); if (x) gelen(x); }, () => { }));
    return { kapat() { hs.forEach(h => h.kapat()); } };
  }
  // ---- kart hediyesi: gönderenin kodu altında kalıcı tek ileti; alan yalnız arkadaşlarından kabul eder ----
  const hdKonu = k => `tilsimdestesi/v1/hediye/${k}`, arkMi = k => /^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(k);
  const temizH = v => v && typeof v === 'object' && arkMi(v.k) && kartMi(v.kart) ? { k: v.k, ad: String(v.ad || '').replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu', kart: v.kart, z: say(v.z || 0, 0, 9e15) } : null;
  function hediyeYolla(kime, v) { const x = temizH(v); if (arkMi(kime) && x) kaliciYaz(hdKonu(kime) + '/' + x.k, x); }
  const hediyeOku = (ben, ms = 5000) => new Promise(ok => {
    if (!arkMi(ben)) { ok([]); return; } const u = new Map();
    const hs = Object.values(SUNUCU).map(url => mqtt(url, hdKonu(ben) + '/+', v => { const x = temizH(v); if (x && (!u.has(x.k) || x.z > u.get(x.k).z)) u.set(x.k, x); }, () => { }));
    setTimeout(() => { hs.forEach(h => h.kapat()); ok([...u.values()]); }, ms);
  });
  // ---- izleyici: online düellonun son durumu oyuncunun kodu altında kalıcı yazılır; eller yalnız sayı olarak gider ----
  const izKonu = k => `tilsimdestesi/v1/izle/${k}`, adT = t => String(t || '').replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu';
  const temizI = v => v && typeof v === 'object' && Array.isArray(v.o) && v.o.length === 2 ? { a: adT(v.a), b: adT(v.b), o: [temizO(v.o[0], false), temizO(v.o[1], false)], sira: v.sira ? 1 : 0, bitti: !!v.bitti, z: say(v.z || 0, 0, 9e15) } : null;
  function izleYay(kod, v) { const x = temizI(v); if (arkMi(kod) && x) kaliciYaz(izKonu(kod), { a: x.a, b: x.b, sira: x.sira, bitti: x.bitti ? 1 : 0, z: x.z, o: v.o }); } // alan tarafta yeniden temizlenir
  function izleDinle(kod, gelen) { if (!arkMi(kod)) return { kapat() { } }; const hs = Object.values(SUNUCU).map(url => mqtt(url, izKonu(kod), v => { const x = temizI(v); if (x) gelen(x); }, () => { })); return { kapat() { hs.forEach(h => h.kapat()); } }; }
  // ---- davet: arkadaşın kodunun davet konusuna kalıcı kısa ileti; uygulaması açıkken görür ----
  const davetKonu = k => `tilsimdestesi/v1/davet/${k}`, TIPLER = ['duello', 'arena', 'boss'];
  function davetEt(kod, v) {
    Object.values(SUNUCU).forEach(url => { let h = null; const z = setTimeout(() => h && h.kapat(), 10000); h = mqtt(url, davetKonu(kod) + '/yok', () => { }, ok => { if (ok && h) { h.yolla(davetKonu(kod), v, true); setTimeout(() => { clearTimeout(z); h.kapat(); }, 1200); } }); });
  }
  function davetDinle(kod, gelen) {
    const hs = Object.values(SUNUCU).map(url => mqtt(url, davetKonu(kod), v => {
      if (!v || typeof v.oda !== 'string' || !/^[EH][A-Z2-9]{6}$/.test(v.oda) || !TIPLER.includes(v.tip)) return;
      gelen({ oda: v.oda, tip: v.tip, ad: String(v.ad || '').replace(/[<>&"'`]/g, '').slice(0, 14) || 'Yolcu', z: +v.z || 0 });
    }, () => { }));
    return { kapat() { hs.forEach(h => h.kapat()); } };
  }
  // ---- lobi: arena ve ortak boss için 2-4 kişi tek konuda konuşur; durum her 1,5 saniyede yeniden gönderilir ----
  function lobi(kod, gelen) {
    const kok = `tilsimdestesi/v1/lobi/${kod}`;
    const h = mqtt(SUNUCU[kod[0]], kok, v => { if (v.s === SURUM && typeof v.f === 'string' && v.f.length <= 20) gelen(v); }, () => { });
    return { yolla: v => h.yolla(kok, { ...v, s: SURUM }), kapat: () => h.kapat() };
  }
  async function lobiKod() { let k; try { k = await dene('E'); } catch (e) { k = await dene('H'); } return k + rast(6); }
  const arkKodMu = k => /^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(k), arkKodUret = () => rast(4) + '-' + rast(4);
  g.ONLINE = { izleYay, izleDinle, hediyeYolla, hediyeOku, sohbetYaz, sohbetDinle, klanYaz, klanOku, klanKodMu, klanKodUret, davetEt, davetDinle, lobi, lobiKod, odaKodu: k => k[0] + rast(6), kurKod: (kod, haber) => oturum(kod, true, haber), profilYayinla, profilAl, arkKodMu, arkKodUret, kur, katil: (kod, haber) => oturum(kod, false, haber), kodMu: k => /^[EH][A-Z2-9]{6}$/.test(k), paketle, coz, desteMi };
})(this);
