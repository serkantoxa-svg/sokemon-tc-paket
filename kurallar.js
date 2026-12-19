// Oyun kuralları: arayüzden bağımsız. Durum düz JSON.
// saha[0] öncüdür (dövüşen tek kart), saha[1..3] destektir.
(function (g) {
  const KART = typeof module !== 'undefined' ? require('./kartlar.js').KART : g.KART, ESYA = typeof module !== 'undefined' ? require('./kartlar.js').ESYA : g.ESYA, ALAN = typeof module !== 'undefined' ? require('./kartlar.js').ALAN : g.ALAN;
  const alanNe = o => o[0].alan ? { id: o[0].alan, p: 0 } : o[1].alan ? { id: o[1].alan, p: 1 } : null; // masadaki saha kartı
  const SV = 3, sv = v => v.sv || 1, temel = (id, s) => KART[id].guc * 2 ** (s - 1), enCok = v => KART[v.id].can * sv(v) + (v.kure || 0) * KURE_CAN + (v.ek || 0);
  const CAN = 15, EL = 6, AKCE = 6, TUR_AKCE = 5, BIRIKIM = 30, KURE_SANS = .1, KURE_GUC = 2, KURE_CAN = 2, KORU_SANS = .5, AJAN_SANS = .5, HUKUM_SANS = .25;
  const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // iz: arayüz her olayın ardından çizebilsin diye durumun kopyası saklanır.
  function yeni(d0, d1, ilk = Math.random() < .5 ? 0 : 1, iz = false) {
    const o = d => ({ can: CAN, akce: 0, ust: 0, yorgun: 0, deste: karistir(d), el: [], saha: [null, null, null, null] });
    const G = { o: [o(d0), o(d1)], sira: ilk, biten: null, degisti: false, olay: [], iz };
    for (let i = 0; i < 3; i++) { cek(G, 0); cek(G, 1); }
    cek(G, 1 - ilk); G.o[1 - ilk].hediye = 1; // ikinci başlayana bir kart, ilk turuna da bir akçe fazla
    G.olay = [];
    turBasla(G);
    return G;
  }
  const ol = (G, t, x) => { if (G.iz) G.olay.push({ t, ...x, s: JSON.parse(JSON.stringify(G.o)) }); };
  function canDegis(G, p, n) {
    const o = G.o[p]; o.can = Math.min(CAN, Math.max(0, o.can + n));
    ol(G, 'can', { p, n });
    if (o.can === 0 && G.biten === null) { G.biten = 1 - p; ol(G, 'son', { p: 1 - p }); }
  }
  function cek(G, p) {
    const o = G.o[p];
    if (o.el.length >= EL) return;
    if (!o.deste.length) { canDegis(G, p, -(++o.yorgun)); return; }
    o.el.push(o.deste.pop()); ol(G, 'cek', { p });
  }
  function turBasla(G) {
    const o = G.o[G.sira]; G.degisti = false;
    o.ust = Math.min(AKCE, o.ust + 1); o.akce = G.ogr ? o.ust + (o.hediye || 0) : Math.min(BIRIKIM, o.akce + TUR_AKCE + (o.hediye || 0)); o.hediye = 0; // her tur 5 akçe gelir, harcanmayan birikir
    o.saha.forEach(v => { if (v) v.savun = false; });
    ol(G, 'tur', { p: G.sira }); cek(G, G.sira); alanTur(G);
    o.saha.forEach((v, y) => gizliEl(G, G.sira, y));
    if (G.biten === null && !o.kure && (G.ogr ? !G.sira && o.ust === G.ogr : Math.random() < KURE_SANS)) { o.kure = 1; ol(G, 'kure', { p: G.sira }); }
  }
  function alanTur(G) { // saha kartının tur başı etkisi
    const a = alanNe(G.o); if (!a || G.biten !== null) return; const s = G.sira, o = G.o[s], id = a.id, benim = a.p === s, e = n => ol(G, 'alanetki', { p: s, id, n });
    if (id === 'bilgekuyu' && benim && o.el.length < EL) { e(1); cek(G, s); }
    if (id === 'kutuphane' && o.el.length < EL) { e(1); cek(G, s); }
    if (id === 'yildizyagmuru' && o.el.length <= 2) { e(1); cek(G, s); }
    if (id === 'kapalicarsi' && benim) { o.akce = Math.min(BIRIKIM, o.akce + 1); e(1); }
    if (id === 'bayramyeri' && o.saha[0] && o.saha[0].can < enCok(o.saha[0])) { o.saha[0].can++; e(1); }
    if (id === 'kaplica' && o.can < CAN) { e(1); canDegis(G, s, 1); }
    if (id === 'firtinatepe' && G.o[1 - s].saha[0]) { e(1); vur(G, 1 - s, 1, true); }
  }
  function gizliEl(G, p, y) { // Gizli El: destekteki Bay Kare'nin tabancalı eli rakibin bir destek kartını kesin kırar
    const v = G.o[p].saha[y]; if (!v || !y || KART[v.id].yet !== 'ajan' || G.biten !== null) return;
    const s = G.o[1 - p].saha, h = [1, 2, 3].filter(a => s[a]);
    if (!h.length) { ol(G, 'gizliel', { p, y, a: -1 }); return; } // vuracak kart yok: el bakınıp geri döner
    const a = h[Math.random() * h.length | 0], id = s[a].id; s[a] = null;
    ol(G, 'gizliel', { p, y, a, id, olur: true });
  }
  // Öncünün gücü: kendi gücü + aynı soydan her destek için 1.
  function guc(G, p, y = 0) {
    const s = G.o[p].saha, v = s[y]; if (!v) return 0;
    const t = v.guc + (y ? 0 : s.filter((x, i) => i && x && KART[x.id].soy === KART[v.id].soy).length), a = !y && alanNe(G.o);
    return a ? Math.max(1, t + (a.id === 'kizilay' ? 2 : a.id === 'tipi' ? -1 : 0)) : t;
  }
  // Öncüye hasar; artan hasarı döndürür. Öncü kırılırsa sahibi bedeli kadar can kaybeder, sıradaki destek öne geçer.
  function vur(G, p, n, del, kesin, aId) { // del: savunmayı yok sayar, kesin: ölüm hükmü
    const o = G.o[p], v = o.saha[0]; if (!v) { canDegis(G, p, -n); return 0; }
    if (v.savun && !del) n = Math.ceil(n / 2);
    if (kesin) n = v.can; else if (KART[v.id].yet === 'kalkan') n = Math.max(0, n - 1);
    if (v.id === 'baykare' && !kesin && n > 0 && Math.random() < AJAN_SANS) { ol(G, 'ajankoru', { p }); return 0; } // ajanları araya atlar
    if (n >= v.can && !kesin) { // ölümcül darbe: destekteki bir Kalkan kartı öne atlayıp savuşturabilir
      const y = o.saha.findIndex((d, i) => i && d && KART[d.id].yet === 'kalkan');
      if (y > 0 && Math.random() < KORU_SANS) { // savuşturan kalkan darbeyi kendi canından öder
        const d = o.saha[y], id = d.id, s = sv(d);
        if (aId === 'baykare') { o.saha[y] = null; ol(G, 'koru', { p, y, id, sv: s, n: d.can, olur: true, kare: true }); } // Bay Kare takviye çağırır: kalkan kırılır, darbe yine de iner
        else { const k = Math.max(1, n - 1); d.can -= k; const olur = d.can <= 0; if (olur) o.saha[y] = null; ol(G, 'koru', { p, y, id, sv: s, n: k, olur }); return 0; }
      }
    }
    v.can -= n; ol(G, 'hasar', { p, n });
    if (v.can > 0) { if (n > 0 && KART[v.id].yet === 'ofke') { v.guc++; ol(G, 'ofke', { p, n: 1 }); } return 0; }
    const artan = -v.can;
    if (KART[v.id].yet === 'dogus' && !v.dogdu) { v.dogdu = 1; v.can = Math.ceil(enCok(v) / 2); ol(G, 'dogus', { p, n: v.can }); return artan; }
    o.saha[0] = null; if (v.id === 'baykare') o.ceket = 1; ol(G, 'olum', { p, id: v.id }); // Bay Kare ceketini süs olarak kalplerin üzerine bırakır
    if (v.id !== 'baykare') canDegis(G, p, -KART[v.id].bedel); // Bay Kare ölünce kalplere hasar gelmez
    const y = o.saha.findIndex(Boolean);
    if (y > 0 && G.biten === null) { o.saha[0] = o.saha[y]; o.saha[y] = null; ol(G, 'ilerle', { p, y }); }
    if (KART[v.id].yet === 'sonnefes' && G.biten === null && G.o[1 - p].saha[0]) { ol(G, 'sonnefes', { p, id: v.id }); vur(G, 1 - p, KART[v.id].n); }
    return artan;
  }
  const eldYer = (G, p) => G.o[p].saha.findIndex(v => v && v.id === 'baykare'); // Sonsuzluk Eldiveni yalnız Bay Kare'nin üstüne
  const oynanir = (G, p, i) => G.biten === null && G.sira === p && G.o[p].el[i] !== undefined && KART[G.o[p].el[i]].bedel <= G.o[p].akce && (G.o[p].el[i] !== 'sonsuzel' || eldYer(G, p) >= 0) && (!ESYA[G.o[p].el[i]] || G.o[p].saha.some(v => v && ESYA[G.o[p].el[i]].includes(v.id)));
  const yerUygun = (G, p, y, id) => ALAN[id] ? y >= 0 && y < 4 : ESYA[id] ? !!G.o[p].saha[y] && ESYA[id].includes(G.o[p].saha[y].id) : id === 'sonsuzel' ? !!G.o[p].saha[y] && G.o[p].saha[y].id === 'baykare' : y === 0 || (y > 0 && y < 4 && !!G.o[p].saha[0]);
  // Evrim: aynı kart üst üste gelince kademe atlar, gücü ikiye katlanır, canlar toplanır.
  const evrimlesir = (v, w) => !!v && !!w && v.id === w.id && sv(v) + sv(w) <= SV;
  function evrim(G, p, y, v, w) {
    const s = sv(v) + sv(w), ek = v.guc - temel(v.id, sv(v)) + w.guc - temel(w.id, sv(w));
    G.o[p].saha[y] = { id: v.id, sv: s, guc: temel(v.id, s) + ek, can: v.can + w.can, kure: (v.kure || 0) + (w.kure || 0) };
    ol(G, 'evrim', { p, y, id: v.id, sv: s });
  }
  const birlesir = (G, p, a, b) => G.biten === null && G.sira === p && a > 0 && a !== b && evrimlesir(G.o[p].saha[a], G.o[p].saha[b]);
  function birles(G, p, a, b) { // sahadaki destek a, aynı kart olan b'nin üstüne
    if (!birlesir(G, p, a, b)) return false;
    const s = G.o[p].saha, w = s[a]; s[a] = null; evrim(G, p, b, s[b], w); return true;
  }
  function eldivenTak(G, p, y, n) { // Bay Kare eldiveni giyer
    const r = 1 - p;
    if (y > 0) { ol(G, 'tas', { p, y, mod: 'sik' }); if (G.o[r].saha[0]) vur(G, r, 999, true, true, 'baykare'); } // parmak şıklatır: rakibin öncüsü yok olur
    else { ol(G, 'saldir', { p }); vur(G, r, guc(G, p), false, false, 'baykare'); if (G.biten === null) { ol(G, 'tas', { p, y: 0, mod: 'yumruk' }); vur(G, r, n, true, false, 'baykare'); } } // saldırır, ajan yumruk atar
  }
  function oyna(G, p, i, y) {
    if (!oynanir(G, p, i) || !yerUygun(G, p, y, G.o[p].el[i])) return false;
    const o = G.o[p], id = o.el.splice(i, 1)[0], k = KART[id];
    o.akce -= k.bedel;
    if (id === 'sonsuzel') { eldivenTak(G, p, y, k.n); return true; }
    if (ALAN[id]) { G.o[0].alan = G.o[1].alan = 0; o.alan = id; ol(G, 'alan', { p, id }); if (id === 'kutuphane' || id === 'yildizyagmuru') { cek(G, p); cek(G, p); } return true; } // saha kartı masayı değiştirir
    if (ESYA[id]) { const v = o.saha[y]; v.guc += k.guc; v.can += k.can; v.ek = (v.ek || 0) + k.can; v.esya = [...(v.esya || []), id]; ol(G, 'esya', { p, y, id, n: k.guc }); return true; } // eşya takılır
    const eski = o.saha[y], taze = { id, sv: 1, guc: k.guc, can: k.can };
    if (evrimlesir(eski, taze)) { ol(G, 'koy', { p, y, id }); evrim(G, p, y, eski, taze); }
    else { o.saha[y] = taze; ol(G, 'koy', { p, y, id }); }
    if (k.yet === 'kivilcim') { ol(G, 'kivilcim', { p, y }); vur(G, 1 - p, k.n); }
    if (k.yet === 'nefes') {
      const s = G.o[1 - p].saha; [1, 2, 3].forEach(a => { if (s[a] && (s[a].can -= k.n) <= 0) s[a] = null; });
      ol(G, 'nefes', { p, y }); if (s[0]) vur(G, 1 - p, k.n, true);
    }
    if (k.yet === 'bereket') { o.akce += k.n; ol(G, 'bereket', { p, y, n: k.n }); }
    if (k.yet === 'cek') for (let a = 0; a < k.n; a++) cek(G, p);
    if (k.yet === 'cosku') { o.saha.forEach((v, a) => { if (v && a !== y) v.guc++; }); ol(G, 'cosku', { p, y }); }
    if (k.yet === 'ajan' && y > 0) gizliEl(G, p, y); // desteğe girer girmez de ateş eder
    return true;
  }
  const degisir = (G, p, y) => G.biten === null && G.sira === p && !G.degisti && y > 0 && !!G.o[p].saha[y] && !!G.o[p].saha[0];
  function degis(G, p, y) { // turda bir kez: destek ile öncü yer değiştirir
    if (!degisir(G, p, y)) return false;
    const s = G.o[p].saha; [s[0], s[y]] = [s[y], s[0]]; G.degisti = true;
    ol(G, 'degis', { p, y }); return true;
  }
  function kureVer(G, p, y) { // güç küresi bir karta kalıcı güç ve can verir
    const o = G.o[p], v = o.saha[y]; if (G.biten !== null || G.sira !== p || !o.kure || !v) return false;
    o.kure = 0; v.guc += KURE_GUC; v.can += KURE_CAN; v.kure = (v.kure || 0) + 1; ol(G, 'kureVer', { p, y, n: KURE_GUC }); return true;
  }
  // Tur bitişi: 'saldir' ya da 'savun' (öncü, sıra geri gelene dek yarım hasar alır).
  function bitir(G, secim = 'saldir') {
    const p = G.sira, r = 1 - p, v = G.o[p].saha[0];
    if (v && secim === 'savun') { v.savun = true; ol(G, 'savun', { p }); }
    else if (v) {
      const h = G.o[r].saha[0], n = guc(G, p);
      const yt = KART[v.id].yet, kesin = yt === 'hukum' && !!h && Math.random() < HUKUM_SANS;
      if (kesin) ol(G, 'hukum', { p });
      ol(G, 'saldir', { p });
      const artan = vur(G, r, n, yt === 'cevik' || yt === 'ezici', kesin, v.id);
      if ((yt === 'delici' || yt === 'ezici') && artan && G.biten === null) canDegis(G, r, -artan);
      if (yt === 'emici' && G.biten === null && G.o[p].can < CAN) canDegis(G, p, KART[v.id].n);
      if (yt === 'dondur' && h && G.o[r].saha[0] === h && h.guc > 1) { h.guc--; ol(G, 'dondur', { p: r }); }
      if (yt === 'av' && h && G.o[r].saha[0] !== h && G.o[p].saha[0] === v) { v.guc += 2; ol(G, 'ofke', { p, n: 2 }); }
      if (h && KART[h.id].yet === 'diken' && G.biten === null) vur(G, p, 1);
    }
    if (G.biten === null) G.o[p].saha.forEach((d, y) => {
      const f = G.o[p].saha[0], k = d && KART[d.id];
      if (k && k.yet === 'sifa' && f.can < enCok(f)) { f.can = Math.min(enCok(f), f.can + k.n); ol(G, 'sifa', { p, y, n: k.n }); }
    });
    G.o[p].saha.forEach((d, y) => {
      if (d && KART[d.id].yet === 'zehir' && G.biten === null && G.o[r].saha[0]) { ol(G, 'zehir', { p, y }); vur(G, r, KART[d.id].n, true); }
    });
    if (G.biten === null) { G.sira = r; turBasla(G); }
  }
  // Yapay zekâ: tek hamle seçer ({i,y} ya da {degis}), hamle yoksa null.
  function karar(G, zeka) {
    const p = G.sira, v = G.o[p].saha[0], h = G.o[1 - p].saha[0]; if (!v) return 'saldir';
    const dg = guc(G, 1 - p);
    return zeka && h && guc(G, p) < h.can && v.can <= dg && v.can > Math.ceil(dg / 2) ? 'savun' : 'saldir';
  }
  function hamle(G, zeka) {
    if (G.o[G.sira].kure && G.o[G.sira].saha[0]) return { kure: 1 };
    const p = G.sira, o = G.o[p], f = o.saha[0], d = G.o[1 - p].saha[0], dg = guc(G, 1 - p);
    for (const a of [1, 2, 3]) for (const b of [0, 1, 2, 3]) if (birlesir(G, p, a, b)) return { birles: a, b };
    if (zeka && f && d && f.can <= dg) {
      const y = [1, 2, 3].find(y => degisir(G, p, y) && (o.saha[y].can > dg || (guc(G, p) < d.can && o.saha[y].guc >= d.can)));
      if (y) return { degis: y };
    }
    let en = null;
    o.el.forEach((id, i) => {
      if (!oynanir(G, p, i)) return;
      if (ESYA[id]) { const ey = o.saha.findIndex(v => v && ESYA[id].includes(v.id)), es = 10 + KART[id].guc * 2 + KART[id].can + (ey === 0 ? 3 : 0); if (ey >= 0 && (!en || es > en.s)) en = { s: es, i, y: ey }; return; }
      if (ALAN[id]) { const a = alanNe(G.o), es = a && a.p === p ? -1 : 8 + KART[id].bedel + (id === 'kizilay' && f && (!d || f.guc >= d.guc) ? 3 : 0) + (id === 'tipi' && d && (!f || d.guc > f.guc) ? 3 : 0) + (a ? 2 : 0); if (es > 0 && (!en || es > en.s)) en = { s: es, i, y: 0 }; return; }
      if (id === 'sonsuzel') { const ey = eldYer(G, p), es = ey > 0 ? (d ? 22 : -1) : 15; if (es > 0 && (!en || es > en.s)) en = { s: es, i, y: ey }; return; }
      const k = KART[id]; let y = 0, s = k.bedel * 2 + (k.yet ? 1 : 0);
      if (k.yet === 'kivilcim' && d && d.can <= k.n) s += 5;
      const ev = o.saha.findIndex(v => evrimlesir(v, { id }));
      if (ev >= 0) { y = ev; s += 8 + o.saha[ev].guc; }
      else if (!f) s += k.guc + k.can * .8;
      else {
        if (KART[f.id].soy === k.soy) s += 2;
        y = [1, 2, 3].find(a => !o.saha[a]);
        if (!y) { y = [1, 2, 3].reduce((a, b) => KART[o.saha[b].id].bedel < KART[o.saha[a].id].bedel ? b : a); s = zeka ? (k.bedel - KART[o.saha[y].id].bedel) * 2 - 1 : -1; }
      }
      if (!zeka && s > 0) s = 1 + Math.random() * 10;
      if (s > 0 && (!en || s > en.s)) en = { s, i, y };
    });
    return en;
  }
  const yap = (G, h) => h.kure ? kureVer(G, G.sira, 0) : h.birles ? birles(G, G.sira, h.birles, h.b) : h.degis ? degis(G, G.sira, h.degis) : oyna(G, G.sira, h.i, h.y);
  const api = { alanNe, kureVer, karar, KURE_GUC, KURE_CAN, enCok, CAN, evrimlesir, birlesir, birles, yeni, oyna, bitir, hamle, yap, guc, oynanir, yerUygun, degis, degisir, karistir };
  if (typeof module !== 'undefined') module.exports = api; else g.KURAL = api;
})(this);
