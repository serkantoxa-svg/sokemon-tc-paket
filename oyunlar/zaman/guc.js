// Tek güç zaman: durdur, yavaşlat, geri sar, ileri sar. Bir de eşya taşıma, araçlar ve oyuncunun hareketi.
const Z = { mod: 'normal', k: 1, saat: 0, don: 0, sarma: 0, sarT: 0, durSay: 0, sarSay: 0 }, HARCA = { dur: 7, yavas: 3.5, sar: 11, ileri: 6 };
// ---------- geçmiş: saniyede 10 anlık görüntü ----------
const gecmis = []; let gecT = 0;
function anlik() {
  const g = { o: [O.x, O.y, O.z, O.yon, O.eg, O.vy], can: S.can, ara: S.ara, hapis: S.hapis, saat: S.saat, is: is ? is.kalan : null, isR: is, ark: O.arac, l: [] };
  for (const v of kisiler) if (!v.cepte) g.l.push(v, v.x, v.y, v.z, v.yon, v.yat ? 1 : 0, v.dusuk || 0, v.faz || 0); for (const v of araclar) if (!v.cepte) g.l.push(v, v.x, v.y, v.z, v.yon, v.v, v.s, v.trafik || 0); for (const v of esyalar) if (!v.cepte && !v.sabitle) g.l.push(v, v.x, v.y, v.z, v.yon || 0, 0, 0, 0);
  gecmis.push(g); const en = sv('sure') * 10; while (gecmis.length > en) gecmis.shift();
}
function geriYukle(g, son) {
  // zaman kilitli kapının önünde yalnızca kapı geçmişe döner, sen yerinde kalırsın
  const o = g.o, kp = D.KAPI.lab, yk = !kapiAcik('lab') && !O.arac && Math.hypot(O.x - kp.x, O.z - kp.z) < 5.5; if (O.arac && O.arac !== g.ark) O.arac = null; if (!yk) { O.x = o[0]; O.y = o[1]; O.z = o[2]; O.yon = o[3]; O.eg = o[4]; } O.vy = 0; if (g.ark && !O.arac && !g.ark.cepte && araclar.includes(g.ark)) O.arac = g.ark; S.can = g.can; S.ara = g.ara; S.hapis = g.hapis; S.saat = g.saat; if (is && g.isR === is && g.is !== null) is.kalan = g.is;
  const l = g.l; for (let i = 0; i < l.length; i += 8) { const v = l[i]; if (v.cepte) continue; v.x = l[i + 1]; v.y = l[i + 2]; v.z = l[i + 3]; v.yon = l[i + 4]; v.vy = 0; if (v.a) { v.v = l[i + 5]; v.s = l[i + 6]; v.trafik = l[i + 7]; } else if (v.b && v.faz !== undefined) { v.yat = !!l[i + 5]; v.dusuk = l[i + 6]; v.faz = l[i + 7]; } }
}
const supheEkle = n => { const g = kisiler.filter(k => !k.cepte && k.tip === 'yaya' && Math.hypot(k.x - O.x, k.z - O.z) < 14).length; if (!g || S.ara || S.hapis > 0) return; S.supe = Math.min(100, S.supe + n * Math.min(2, .6 + g * .25)); if (S.supe >= 100) { S.supe = 45; suc(1, 'Tuhaf davranışların ihbar edildi!'); } else if (S.supe > 55 && S.supe - n * 2 <= 55) tost('İnsanlar bir tuhaflık seziyor. Gücünü gözden uzakta kullan.', ''); };
function modSec(m) {
  if (Z.mod === m) return; const e = Z.mod; Z.mod = m; document.body.dataset.z = m; if (m === 'dur') { SES.dur(); parlat('#cfe9ff'); S.ist.zaman++; Z.durSay++; yaptim('dur'); } else if (m === 'yavas') { SES.dur(); S.ist.zaman++; yaptim('yavas'); } else if (m === 'sar') { Z.sarma = 0; S.ist.zaman++; Z.sarSay++; yaptim('sar'); } else if (m === 'ileri') { SES.basla(); S.ist.zaman++; yaptim('ileri'); } else if (e !== 'normal') SES.basla();
  if (e === 'sar' && m !== 'sar') gecT = 0; if (m === 'dur' || m === 'sar' || m === 'ileri') supheEkle(m === 'dur' ? 9 : 6);
}
function zaman(dt, K) { // dünya için geçen süreyi döndürür
  if (Z.bitti && !(K.tut.sar || K.tut.yavas || K.tut.ileri)) Z.bitti = 0; let m = Z.mod;
  if (K.bas.dur) m = m === 'dur' ? 'normal' : 'dur'; else if (K.tut.sar && !Z.bitti) m = 'sar'; else if (K.tut.yavas && !Z.bitti && m !== 'dur') m = 'yavas'; else if (K.tut.ileri && !Z.bitti && m !== 'dur') m = 'ileri'; else if (m !== 'dur') m = 'normal';
  if (m !== 'normal' && m !== Z.mod && S.guc < 6) { SES.olmaz(); tost('Zaman gücün bitti, dolmasını bekle.', ''); m = 'normal'; Z.bitti = 1; }
  if (m !== 'normal') { S.guc -= HARCA[m] * dt; if (S.guc <= 0) { S.guc = 0; m = 'normal'; Z.bitti = 1; tost('Zaman gücün bitti!', 'olmaz'); } } modSec(m);
  Z.k += ({ dur: 0, yavas: .18, ileri: 6, sar: 0, normal: 1 }[m] - Z.k) * Math.min(1, dt * 14); if (m === 'dur' && Z.k < .02) Z.k = 0; Z.don += ((m === 'dur' ? .92 : m === 'yavas' ? .45 : 0) - Z.don) * Math.min(1, dt * 10);
  if (m === 'dur' || m === 'yavas') { Z.saat += dt; if (Z.saat > (m === 'dur' ? .5 : .8)) { Z.saat = 0; SES.tiktak(); } }
  if (m === 'sar') { Z.sarT += dt * 18; while (Z.sarT >= 1) { Z.sarT--; const g = gecmis.pop(); if (!g) { Z.bitti = 1; modSec('normal'); break; } geriYukle(g); Z.sarma += .1; if (gecmis.length % 3 === 0) SES.sar(); } return 0; }
  gecT += dt; if (gecT > .1) { gecT = 0; anlik(); } return dt * Z.k;
}
// ---------- taşıma: yakındaki eşyayı ya da yaralıyı kucağına al, istediğin yere bırak ----------
const cep = [], goz = () => [O.x, O.y + O.goz, O.z], bak = () => { const c = Math.cos(O.eg); return [Math.sin(O.yon) * c, Math.sin(O.eg), -Math.cos(O.yon) * c]; }, agirlik = v => v.b && v.b.length > 2 ? 2 : AGIR[v.tip] || 1, yukum = () => cep.reduce((t, v) => t + agirlik(v), 0);
const tasinir = v => v.tip === 'gorev' ? v.id === 'kemal' || (v.yat && v.ad === 'Hasta') : !v.sabitle;
function nisanVarlik() { // bakılan, elin yetişeceği eşya ya da kişi
  const o = goz(), d = bak(); let en = null, ed = 1e9; const dene = (v, my) => { const x = v.x - O.x, z = v.z - O.z, u = Math.hypot(x, z); if (u > 2.9 || Math.abs(v.y - O.y) > 2.4 || !tasinir(v)) return; const t = [v.x - o[0], v.y + my - o[1], v.z - o[2]], l = Math.hypot(...t) || 1, c = (t[0] * d[0] + t[1] * d[1] + t[2] * d[2]) / l; if (c < .55 && u > 1) return; const p = u + (1 - c) * 3; if (p < ed) { ed = p; en = v; } };
  for (const v of esyalar) if (!v.cepte) dene(v, .3); for (const v of kisiler) if (!v.cepte && v.tip === 'gorev') dene(v, v.yat ? .3 : 1); return en;
}
function al(v) {
  if (yukum() + agirlik(v) > sv('cepN') + (agirlik(v) > 1 ? 9 : 0)) { tost('Daha fazla taşıyamazsın. Önce elindekini bırak.', 'olmaz'); return; } v.cepte = 1; v.vy = 0; cep.push(v); SES.al(); yaptim('tasi');
  if (v.banka && !v.alindi) { v.alindi = 1; v.calinti = 1; hirsizlik(2, 'Alarm! Banka soyuldu, polis peşinde.'); } else if (v.market && !v.alindi) { v.alindi = 1; v.calinti = 1; hirsizlik(1, 'Hırsız var! Polis çağrıldı.'); }
}
function birak() {
  const v = cep[cep.length - 1]; if (!v) return; const d = bak(), l = Math.hypot(d[0], d[2]) || 1; let x = O.x, z = O.z; for (const u of [1.5, 1, .5]) { const X = O.x + d[0] / l * u, Zz = O.z + d[2] / l * u; if (!D.dolu(X, O.y, Zz, .3)) { x = X; z = Zz; break; } } cep.pop(); v.cepte = 0; v.x = x; v.z = z; v.y = O.y + (v.b && v.b.length > 2 ? .05 : .5); v.vy = 0; v.yon = O.yon; SES.koy();
}
const nisan = null;
// ---------- kilitli kapılar: laboratuvar geri sarınca, kasa ileri sarınca açılır ----------
let kapT = 0; const kapiAcik = id => id === 'kasa' ? S.kapi.kasa === S.gun : !!S.kapi[id], kapiUygula = () => { for (const id in D.KAPI) { const k = D.KAPI[id]; k.k.y1 = kapiAcik(id) ? -99 : k.h + .2; } }, kapiAc = id => { S.kapi[id] = id === 'kasa' ? S.gun : 1; kapiUygula(); kapT = 0; SES.gorev(); yaptim('kapi'); };
function kapiBak(dt) { for (const id in D.KAPI) { const k = D.KAPI[id]; if (kapiAcik(id) || Math.hypot(O.x - k.x, O.z - k.z) > 5.5) continue; const m = id === 'lab' ? 'sar' : 'ileri'; if (Z.mod === m) { kapT += dt; if (kapT > (id === 'lab' ? 1.1 : 2.4)) { kapiAc(id); tost(id === 'lab' ? 'Kapı, kaynaklanmadan önceki hâline döndü!' : 'Zaman kilidinin süresi doldu, kasa açıldı!', ''); } } return; } kapT = 0; }
// ---------- it ----------
// ---------- dövüş: kollar sırayla savrulur, insanlar sendeler, kaçar ya da karşılık verir ----------
const YUM = { t: 0, el: 1, vurdu: 1 }, YSN = .36;
function vur() { if (YUM.t > .1 || O.arac || O.ot || S.hapis > 0) return; YUM.t = YSN; YUM.el = -YUM.el; YUM.vurdu = 0; hisir(700, 1900, .1, .16); }
function yumrukBak(dt) { if (YUM.t <= 0) return; YUM.t -= dt; if (!YUM.vurdu && YUM.t < YSN * .66) { YUM.vurdu = 1; isabet(); } }
function isabet() {
  const d = bak(), l = Math.hypot(d[0], d[2]) || 1; let en = null, eu = 2.1; for (const k of kisiler) if (!k.cepte && (k.tip === 'yaya' || k.tip === 'polis' || k.kacar) && !k.dusuk && !k.yat) { const x = k.x - O.x, z = k.z - O.z, u = Math.hypot(x, z); if (u < eu && Math.abs(k.y - O.y) < 1.5 && (u < .5 || (x * d[0] + z * d[2]) / u / l > .6)) { en = k; eu = u; } } if (!en) return;
  const k = en; if (k.dost && dostB(k.dost)) { dostPuan(dostB(k.dost), -18); k.soz = 'Sen ne yapıyorsun ya!'; k.sozt = 3; } SES.carp(); O.sars = .55; O.vurt = .3; if (TEL && TEL.titre) try { TEL.titre(35); } catch (e) { } if (k.hp === undefined) k.hp = k.kacar ? 2 : k.tip === 'polis' ? 5 : 3 + (rs() * 2 | 0); k.hp--; k.hpT = 4; k.sarsT = .42; k.sx = d[0] / l; k.sz = d[2] / l; k.takip = 0; k.dur = 0; k.hedef = null; k.sapma = 1;
  if (k.hp <= 0) { k.kavga = 0; k.sarsT = 0; if (k.kacar) { k.kacar = 0; k.yat = true; k.yakalandi = 1; return; } k.dusuk = 7; k.yat = true; k.soz = 'Ahh...'; k.sozt = 2; yaptim('dovus'); }
  else if (k.tip === 'yaya') { if (k.cesur === undefined) k.cesur = rs() < .45; k.soz = sec(k.cesur ? ['Sen bittin!', 'Gel buraya!', 'Bunu ödeyeceksin!'] : ['Ah! Ne yapıyorsun?', 'İmdat!', 'Bırak beni!']); k.sozt = 2; if (k.cesur) k.kavga = 14; else k.korku = 7; }
  if (!k.kacar && (k.tip === 'polis' || (!k.sucl && tanik()))) { k.sucl = 1; if (k.tip !== 'polis' || S.ara < 2) suc(1, k.tip === 'polis' ? 'Polise vurdun!' : 'Birine yumruk attın!'); if (k.cesur) k.korku = 0; }
}
function yuru2(k, dt) { // darbeyle geri savrulma
  const m = 2.6 * k.sarsT * dt * 2.4, x = k.x + k.sx * m, z = k.z + k.sz * m; if (!D.dolu(x, k.y, z)) { k.x = x; k.z = z; } k.yon += acifark(k.yon, Math.atan2(-k.sx, k.sz)) * Math.min(1, dt * 14); k.adim = .35; k.faz += dt * 9; }
function kavgaEt(k, dt) {
  const dx = O.x - k.x, dz = O.z - k.z, u = Math.hypot(dx, dz); k.kavga -= dt; k.korku = 0; if (u > 16 || O.arac || Math.abs(k.y - O.y) > 3) k.kavga = 0; k.yon += acifark(k.yon, Math.atan2(dx, -dz)) * Math.min(1, dt * 9);
  if (k.vurS > 0) { const e = k.vurS; k.vurS -= dt; const t = 1 - k.vurS / .5; k.adim = -2; k.faz = Math.max(0, t < .45 ? 0 : t < .65 ? (t - .45) / .2 : 1 - (t - .65) / .35); if (e > .2 && k.vurS <= .2 && u < 1.9) { S.can = Math.max(0, S.can - 6); if (O.ot) kalk(); O.sars = .9; SES.carp(); parlat('rgba(255,60,40,.38)'); if (TEL && TEL.titre) try { TEL.titre(60); } catch (x) { } } return; }
  if (u > 1.25) { yuru(k, 4.4 * dt); k.faz += dt * 10; k.adim = .8; } else { k.adim = -2; k.faz = 0; k.vurB = (k.vurB ?? .5) - dt; if (k.vurB <= 0) { k.vurB = .7 + rs() * .6; k.vurS = .5; } } if (k.kavga <= 0) { k.sapma = 1; k.vurS = 0; k.adim = 0; k.soz = 'Bir daha karşıma çıkma!'; k.sozt = 3; }
}
function yumrukCiz(gece) { // iki kol: biri savrulur, öteki gard alır
  if (YUM.t <= 0) return; const t = 1 - YUM.t / YSN, i = t < .34 ? (t / .34) ** 2 : t < .5 ? 1 : 1 - (t - .5) / .5, g = Math.min(1, t * 7, (1 - t) * 5), b = [renk(OYR[S.renk]), renk(PAN[S.pan]), renk('#d6a27c'), renk('#2a1b14')], e = YUM.el;
  MOTOR.elde(M.yumruk, e * (.25 - .2 * i), -.34 + .22 * i - (1 - g) * .25, -.30 - .42 * i, -e * (.10 + .22 * i), { b }); MOTOR.elde(M.yumruk, -e * .23, -.29 - (1 - g) * .25, -.36, e * .18, { b });
}
// ---------- araçlar ----------
function bin(v) {
  if (v.kira && !v.odendi) { if (butce() < 10) { tost('Kiralamak için 10 ₺ gerek.', 'olmaz'); return; } para(-10); v.odendi = 1; } if ((v.trafik || v.sahipli || v.polis) && !v.calinti) { v.trafik = 0; v.yol = 0; v.park = 0; v.calinti = 1; hirsizlik(v.polis ? 2 : 1, v.polis ? 'Polis arabası çaldın!' : 'Araba hırsızlığı! Polis geliyor.'); v.polis = 0; }
  O.ot = null; O.egil = 0; O.arac = v; O.yon = v.yon; O.eg = 0; v.v = 0; v.vy = 0; O.x = v.x; O.z = v.z; O.y = v.y; yaptim(tsAd(v)); SES.tik(); if (v.tur === 'ucak') tost(KUMANDA.kumandada ? 'R2 gaz. Hızlanınca sol çubuğu geri çek, yüksel' : KUMANDA.dokunma ? 'Çubuğu it, hızlan. Zıpla: yüksel, Alçal: in' : 'W ile hızlan, Boşluk yüksel, Esc alçal', ''); else if (v.tur === 'heli') tost(KUMANDA.kumandada ? 'R2 yüksel, L2 alçal' : KUMANDA.dokunma ? 'Zıpla: yüksel, Alçal: in' : 'Boşluk yüksel, Esc alçal', ''); else if (KUMANDA.kumandada) tost('R2 gaz, L2 fren. ○ zamanı durdurur.', '');
}
function inis(isin) { const v = O.arac; if (!v) return; if (!isin && tsO(v).hava && v.y > D.zemin(v.x, v.y, v.z, .6) + 1.5) { O.arac = null; O.y = v.y + .2; O.vy = 0; O.x += Math.cos(v.yon) * 2; O.z += Math.sin(v.yon) * 2; O.yerde = false; return; } O.arac = null; v.v = 0; if (isin) return; for (const s of [-1, 1]) { const q = (tsO(v).r || .95) + .75, x = v.x + Math.cos(v.yon) * q * s, z = v.z + Math.sin(v.yon) * q * s, y = D.zemin(x, v.y + .5, z); if (!D.dolu(x, y, z)) { O.x = x; O.y = Math.max(y, D.SU - 1.2); O.z = z; return; } } O.y = v.y + 1.6; }
function surus(dt, K) {
  if (!(dt > 0)) return; // aynı ana denk gelen iki karede 0/0 olmasın
  const v = O.arac, T = tsO(v), pl = !!T.ucak, uc_ = !!T.hava, uc0 = uc_ && !pl, g = K.pad ? sinir((pl ? 0 : -K.ly) + (uc0 ? 0 : K.gaz - K.fren), -1, 1) : -K.ly, su = !!T.su, w = uc_ || su || D.yer(v.x, v.z) > D.SU ? 1 : .15; v.v += (g > 0 ? (v.v < 0 ? T.iv * 2 : T.iv) * g * w : g < 0 ? (v.v > 0 ? T.iv * 2 : T.iv * .7) * g : -Math.sign(v.v) * Math.min(Math.abs(v.v), (pl ? 1.6 : uc_ ? 6 : 2.4) * dt) / dt) * dt; if (K.tut.zip && !uc_) v.v *= 1 - Math.min(1, dt * 4); v.v = sinir(v.v, pl ? -3 : -7, T.hiz * w);
  const don = K.lx * dt * T.don * (uc0 ? 1 : sinir(v.v / 6, -1, 1) * (1 - Math.abs(v.v) / (T.hiz * 2.2))), y0 = v.yon; v.yon += don; if (T.boy > 1.5 && don) { const s = Math.sin(v.yon), k = -Math.cos(v.yon), e = q => D.dolu(v.x + s * q, v.y, v.z + k * q, T.r || .95, 1.3, .45); if (e(T.boy) || e(-T.boy)) v.yon = y0; } O.yon += v.yon - y0; if (Math.abs(K.bx) < 1e-4) { O.yon += acifark(O.yon, v.yon) * Math.min(1, dt * 1.8) * (uc_ ? 1 : Math.min(1, Math.abs(v.v) / 4)); }
  const sx = Math.sin(v.yon), sz = -Math.cos(v.yon), x = v.x + sx * v.v * dt, z = v.z + sz * v.v * dt, uc = v.tur === 'motor' ? .8 : T.boy || 1.3, c = q => D.dolu(x + sx * q, v.y, z + sz * q, v.tur === 'motor' ? .4 : T.r || .95, 1.3, uc_ ? .1 : .45) || Math.abs(x) > D.SINIR || Math.abs(z) > D.SINIR || (su && D.yer(x + sx * q, z + sz * q) > D.SU - .5);
  if (c(uc) || c(-uc) || (uc > 1.5 && c(0))) { if (Math.abs(v.v) > 6) { SES.carp(); O.sars = 1; S.can = Math.max(5, S.can - Math.abs(v.v) * .6); } v.v *= -.3; } else { v.x = x; v.z = z; }
  const t = Math.max(D.zemin(v.x, v.y, v.z, .7), su || pl ? D.SU : D.SU - .5); if (uc_) { const pc = K.pad && Math.abs(K.ly) > .1 ? K.ly : K.tut.zip ? 1 : K.tut.geri || K.tut.alcal ? -1 : 0, hv = pl ? (v.v > 19 ? pc * 15 * Math.min(1, v.v / 45) : v.y > t + .1 ? -8 : 0) : 0; if (pl && v.y <= t + .06 && v.vy < -6.5) { SES.carp(); O.sars = 1; S.can = Math.max(5, S.can + v.vy * 1.5); v.vy = 0; } v.vy = (v.vy || 0) + ((pl ? hv : (K.tut.zip || K.gaz > .2 ? 9 : K.tut.geri || K.tut.alcal || K.fren > .2 ? -9 : 0)) - (v.vy || 0)) * Math.min(1, dt * 3); let y = v.y + v.vy * dt; if (v.vy > 0 && D.dolu(v.x, y, v.z, .9, 2.2, .1)) y = v.y; v.y = sinir(y, t, pl ? 260 : 190); if (!pl && v.y <= t + .05 && Math.abs(v.v) > 1 && !(K.tut.zip || K.gaz > .2)) v.v *= 1 - dt * 3; } else if (v.y > t + .6) { v.vy = (v.vy || 0) - 17 * dt; v.y = Math.max(t, v.y + v.vy * dt); if (v.y === t) { if (v.vy < -9) { SES.carp(); O.sars = 1; } v.vy = 0; } } else { v.y += (t - v.y) * Math.min(1, dt * 10); v.vy = 0; }
  if (!uc_ && Math.abs(v.v) > 4 && Z.mod !== 'dur') for (const k of kisiler) if (!k.cepte && !k.dusuk && (k.tip === 'yaya' || k.tip === 'polis') && Math.abs(k.y - v.y) < 2 && Math.hypot(k.x - v.x - sx * 1.4, k.z - v.z - sz * 1.4) < 1.5) { k.dusuk = 5; k.yat = true; k.y += .1; SES.carp(); suc(1, 'Birine çarptın! Geri sarıp kurtarabilirsin.'); iyilik(-6); }
  O.x = v.x; O.y = v.y; O.z = v.z; O.goz = T.goz; O.vy = 0; O.yerde = true; if (motorSes) { motorSes.z.gain.value = S.ayar.ses && !T.sessiz ? .05 + Math.abs(v.v) * .003 : 0; motorSes.o.frequency.value = (uc_ ? 26 : 42) + Math.abs(v.v) * (v.tur === 'motor' ? 9 : 5) + (uc_ ? 20 : 0); }
}
// ---------- yürüme ----------
const katiE = (x, y, z) => { for (const n of esyalar) if (!n.cepte && (n.tip === 'sandik' || n.tip === 'capa') && Math.abs(n.x - x) < .82 && Math.abs(n.z - z) < .82 && y < n.y + .95 && y + 1.7 > n.y) return true; return false; }, zeminE = (x, y, z) => { let t = D.zemin(x, y, z); for (const n of esyalar) if (!n.cepte && n.tip === 'sandik' && Math.abs(n.x - x) < .75 && Math.abs(n.z - z) < .75 && n.y + 1 <= y + .3) t = Math.max(t, n.y + 1); return t; };
// ---------- eğilme ve oturma: ikisi de enerji doldurur ----------
function oturYer(o) { O.egil = 0; O.ot = { goz: 1.15, hiz: 1.6, y: O.y, x: O.x, z: O.z, yon: O.yon, ...o }; O.x = O.ot.x; O.z = O.ot.z; O.y = O.ot.y; O.yon += acifark(O.yon, O.ot.yon); O.eg = 0; O.vy = 0; O.yerde = true; SES.koy(); yaptim('otur'); tost(`Oturdun, enerjin doluyor. Kalkmak için ${KUMANDA.dokunma ? 'çubuğu it' : 'yürü'}.`, ''); }
function kalk() { const o = O.ot; if (!o) return; O.ot = null; const s = Math.sin(o.yon), c = -Math.cos(o.yon); for (const [i, y] of [[.85, 0], [1.2, 0], [.6, .8], [.6, -.8], [0, 1.4], [0, -1.4], [-1, 0], [0, 0]]) { const x = o.x + s * i - c * y, z = o.z + c * i + s * y; if (!D.dolu(x, o.y + .05, z)) { O.x = x; O.z = z; return; } } }
function dinlen(dt, K) { // oturuyorsa true döner, yürüyüş işlenmez
  const h = Math.hypot(K.lx, K.ly), d = dt * Z.k; if (O.ot && Math.hypot(O.x - O.ot.x, O.z - O.ot.z) > .6) O.ot = null; if (K.bas.egil && !O.ot) { O.egil = O.egil ? 0 : 1; if (O.egil) yaptim('egil'); } if (O.egil && (K.bas.zip || O.y < D.SU - .6)) O.egil = 0;
  const e = O.ot ? O.ot.hiz : O.egil ? (h > .2 ? .3 : .8) : 0; O.dol = e && S.uyku < 100 ? 1 : 0; if (O.dol) { S.uyku = Math.min(100, S.uyku + e * d); if (S.uyku >= 100) { SES.tik(); tost('Enerjin doldu!', 'gorev'); } }
  if (!O.ot) return false; if (h > .35 || K.bas.zip || K.bas.egil || S.can <= 0) { kalk(); return false; } return true;
}
function oyuncu(dt, K) {
  O.yon += K.bx; O.eg = sinir(O.eg + (S.ayar.ters ? -K.by : K.by), -1.45, 1.45); O.sars = Math.max(0, O.sars - dt * 3.4); O.vurt = Math.max(0, (O.vurt || 0) - dt); yumrukBak(dt); if (yolcu) { if (motorSes) motorSes.z.gain.value = 0; return; } if (O.arac) { surus(dt, K); return; } if (motorSes) motorSes.z.gain.value = 0; O.goz += ((O.ot ? O.ot.goz : O.otT > 0 ? 1.1 : O.egil ? .92 : 1.62) - O.goz) * Math.min(1, dt * 8);
  if (dinlen(dt, K)) return;
  const yuz = O.y < D.SU - .6, h = Math.hypot(K.lx, K.ly), kos = K.tut.kos || (KUMANDA.dokunma && !KUMANDA.kumandada && h > .97), hiz = (yuz ? 2.8 : O.egil ? 2 : kos && S.uyku > 3 ? 7.6 : 4.3) * (S.aclik < 5 || S.can < 15 ? .65 : 1) * (yukum() > 1.4 ? .82 : 1), sy = Math.sin(O.yon), cy = Math.cos(O.yon), X = O.x + (K.lx * cy - K.ly * sy) * hiz * dt, Zz = O.z + (K.lx * sy + K.ly * cy) * hiz * dt;
  if (yuz && h > .2) yaptim('yuz'); if (Math.abs(X) < D.SINIR && !D.dolu(X, O.y, O.z) && !katiE(X, O.y, O.z)) O.x = X; if (Math.abs(Zz) < D.SINIR && !D.dolu(O.x, O.y, Zz) && !katiE(O.x, O.y, Zz)) O.z = Zz;
  const t = Math.max(zeminE(O.x, O.y, O.z), D.SU - 1.25); if (O.yerde && t > O.y) O.y += Math.min(t - O.y, dt * 6); if (K.bas.zip && (O.yerde || yuz)) { O.vy = 6.6; O.yerde = false; }
  if (!O.yerde || O.y > t + .03) { O.yerde = O.y - t < .35 && O.vy <= 0; if (O.yerde) { O.y = t; O.vy = 0; O.par = 0; } else { O.par = O.par || (O.vy < -13 && O.y - t > 6 && S.env.includes('parasut')) ? 1 : 0; O.vy = Math.max(O.par ? -4.2 : -38, O.vy - 17 * dt); if (O.par) O.vy += (-4.2 - O.vy) * Math.min(1, dt * 5); const y = O.y + O.vy * dt; if (O.vy > 0 && D.dolu(O.x, y, O.z, .3)) O.vy = 0; else O.y = y; if (O.y <= t) { O.y = t; if (O.vy < -20 && t > D.SU) { S.can = Math.max(1, S.can - Math.min(35, (-O.vy - 20) * 2.2)); O.sars = 1; tost('Sert indin! Geri sararsan düşmemiş olursun.', 'carp'); } else if (O.vy < -6 && t <= D.SU) SES.su(); O.vy = 0; O.yerde = true; } } } else O.vy = 0;
  if (h > .2 && O.yerde) { O.adimf += dt * hiz * 1.5; if (O.adimf > PI) { O.adimf -= PI; SES.adim(); } if (!O.egil) S.uyku = Math.max(0, S.uyku - dt * (kos ? .09 : .02)); }
}
