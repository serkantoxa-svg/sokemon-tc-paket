// Hava durumu ve mevsimler: oyun saatine göre hesaplanır; zaman geri sarılınca hava da geri gider. Damlalar dünyanın saatine (donZ) bağlıdır.
const HVT = { acik: ['Açık', 0, 0, 0], bulutlu: ['Bulutlu', .5, 0, .12], yagmur: ['Yağmurlu', .85, .62, .4], firtina: ['Fırtına', 1, 1, .6], sis: ['Sisli', .62, 0, 1], kar: ['Karlı', .7, .8, .5], tipi: ['Tipi', .95, 1, .95] }, MVS = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];
// b bulut, r yağmur, k kar, s sis, isl ıslaklık, yk yerdeki kar, si şimşek
const HV = { tur: 'acik', b: 0, r: 0, k: 0, s: 0, isl: 0, yk: 0, si: 0, hz: 1, zor: null, kur: 0 }; S.mv0 = S.mv0 ?? ((new Date().getMonth() + 10) % 12 / 3 | 0);
const mevsim = (g = S.gun) => (S.mv0 + ((g - 1) / 7 | 0)) % 4, hvZar = n => { let h = Math.imul(n ^ 0x5bd1, 0x9e3779b1) ^ (S.kn | 0); h = Math.imul(h ^ h >>> 15, 0x85ebca6b); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
function havaBul(gun, dk, x = O.x, z = O.z) { // üç saatlik dilimler
  const n = gun * 8 + Math.floor(dk / 180), [col, ku] = D.iklim(x, z), m = mevsim(gun + Math.floor(dk / 1440)), r = hvZar(n); if (gun === 1 && dk < 720) return 'acik'; if (col > .5) return r < .06 ? 'bulutlu' : 'acik';
  const [a, b, y, f] = [[.46, .18, .22, .05], [.72, .14, .07, .05], [.34, .22, .24, .10], [.30, .20, .34, .08]][m], so = ku > .5 || m === 3; return r < a ? 'acik' : r < a + b ? 'bulutlu' : r < a + b + y ? so ? 'kar' : 'yagmur' : r < a + b + y + f ? so ? 'tipi' : 'firtina' : 'sis';
}
const havaTut = () => (1 - .24 * HV.isl) * (1 - .42 * HV.yk), havaAd = () => HVT[HV.tur][0]; let hvT = 0, hvS = null, gokG = 5, gokS = -1, hvZ = 0, usT = 20;
function havaBak(dt) {
  if ((hvT -= dt) <= 0) { hvT = 1; const e = HV.tur; HV.tur = HV.zor || (S.mor ? 'acik' : havaBul(S.gun, S.saat)); if (HV.kur && e !== HV.tur && !HV.zor) { const t = { yagmur: 'Yağmur başladı.', firtina: 'Fırtına geliyor!', kar: 'Kar yağıyor!', tipi: 'Tipi bastırdı!', sis: 'Sis çöktü.' }[HV.tur]; if (t) tost(t, ''); } }
  const [, b, y, s] = HVT[HV.tur], kr = HV.tur === 'kar' || HV.tur === 'tipi', h = Math.abs(donZ - hvZ) / Math.max(dt, .001); hvZ = donZ; HV.hz += (Math.min(1, h) - HV.hz) * Math.min(1, dt * 7); const ak = !HV.kur ? 1 : Z.mod === 'dur' ? 0 : dt * .14, it = (k, v, q = 1) => { HV[k] += (v - HV[k]) * Math.min(1, ak * q); };
  if (!HV.kur) { const e = HV.zor || havaBul(S.gun, S.saat - 180); HV.yk = kr ? .8 : e === 'kar' || e === 'tipi' ? .5 : D.iklim(O.x, O.z)[1] > .5 ? .25 : 0; } HV.kur = 1; it('b', b); it('r', kr ? 0 : y); it('k', kr ? y : 0); it('s', s); if (ak < 1) { HV.isl = sinir(HV.isl + ak * (HV.r > .2 ? .5 : -.12), 0, 1); HV.yk = sinir(HV.yk + ak * (HV.k > .2 ? .22 : HV.r > .2 ? -.3 : -.03), 0, 1); } else HV.isl = HV.r > .2 ? 1 : 0;
  // şimşek ve gök gürültüsü
  HV.si = Math.max(0, HV.si - dt * 3.2); if (HV.tur === 'firtina' && HV.r > .7 && Z.mod !== 'dur') { if ((gokG -= dt) <= 0) { gokG = 5 + rs() * 13; HV.si = 1; gokS = .4 + rs() * 1.9; } if (gokS > 0 && (gokS -= dt) <= 0) { hisir(160, 45, 2.6, .55); hisir(420, 80, .5, .3); ton(62, 28, 2.2, .22, 'triangle'); } } else if (HV.si > .5) HV.si = .5;
  if (!hvS && AC && gurB) { const n = AC.createBufferSource(), a = AC.createBiquadFilter(), g = AC.createGain(); n.buffer = gurB; n.loop = true; a.type = 'lowpass'; a.frequency.value = 3200; g.gain.value = 0; n.connect(a); a.connect(g); g.connect(cikis); n.start(); hvS = { a, g }; } else if (!hvS && AC) hisir(200, 200, .02, .0011);
  if (hvS) { const u = (HV.r * .075 + (HV.tur === 'tipi' ? .05 : HV.tur === 'firtina' ? .03 : 0) * (1 + .5 * Math.sin(donZ * .7))) * (1 - tavan * .72) * HV.hz * (S.ayar.ses ? 1 : 0); hvS.g.gain.value += (u - hvS.g.gain.value) * Math.min(1, dt * 4); hvS.a.frequency.value = HV.k > .2 ? 520 + 160 * Math.sin(donZ * .9) : tavan > .5 ? 700 : 3200; }
  // ıslanmak yorar: mont ya da şemsiye korur
  if ((HV.r > .4 || HV.k > .5) && tavan < .3 && !O.arac && !S.ak.ust && !(S.ak.el && HV.k < .2) && Z.mod === 'normal') { S.uyku = Math.max(0, S.uyku - dt * .10); if ((usT -= dt) <= 0) { usT = 150; tost(HV.k > .3 ? 'Üşüyorsun. Mont giyersen yorulmazsın.' : 'Sırılsıklam oldun. Mont ya da şemsiye al.', ''); } } if (Z.mod === 'dur' && HV.r + HV.k > .5 && tavan < .3) yaptim('damla');
}
function havaIsik(I) { // isikH sonucunu bulut, sis ve şimşeğe göre değiştirir
  const b = HV.b * (S.mor ? .3 : 1), g = 1 - I.gece; if (b > .01) { const l = v => v[0] * .3 + v[1] * .58 + v[2] * .12, gr = HV.k + HV.yk * .4 > .3 ? [.60, .64, .70] : [.40, .45, .51], ks = 1 - .28 * HV.r; I.sis = kar(I.sis, gr.map(v => (v * g * ks + .018)), b * .94); I.tepe = kar(I.tepe, gr.map(v => (v * .72 * g * ks + .012)), b * .96); I.isik = kar(I.isik, [l(I.isik) * .16, l(I.isik) * .165, l(I.isik) * .175], b * .95); I.ort = kar(I.ort, [.52 * g + .06, .57 * g + .068, .64 * g + .09].map(v => v * ks), b * .8); }
  if (HV.si > .02) { const s = HV.si * (.6 + .4 * Math.sin(HV.si * 26)); I.ort = I.ort.map((v, i) => v + s * [.7, .75, .95][i]); I.tepe = I.tepe.map(v => v + s * .35); I.sis = I.sis.map(v => v + s * .25); }
  I.sisK *= 1 + HV.s * HV.s * 5.5; I.isl = HV.isl * (1 - tavan); I.yk = HV.yk * (1 - tavan); return I;
}
function yagisCiz(I) {
  if (tavan > .6 || HV.r + HV.k < .04) return; const kr = HV.k > HV.r, g = kr ? HV.k : HV.r, rz = HV.tur === 'firtina' ? 2.6 : HV.tur === 'tipi' ? 4.5 : .8, r = kar(I.sis, [1, 1, 1], kr ? .75 : .42).map(v => Math.sqrt(Math.min(1, v * (1 - .55 * I.gece) + .03)));
  MOTOR.yagis({ kar: kr, n: g, t: donZ, hz: kr ? [rz * .55, -1.5 - g * .5, rz * .3] : [rz, -9.5, rz * .5], boy: kr ? 0 : .03 + .42 * HV.hz, renk: r, a: (kr ? .9 : .48 + .42 * (1 - HV.hz)) * Math.min(1, g * 3), yer: !kr && !O.arac && O.y < 1.6 && D.sehirde(O.x, O.z, 0) ? .16 : null });
}
// bugünün tahmini: menüde gösterilir
const tahmin = () => { const l = [], s0 = Math.floor(S.saat / 180) * 180; for (let i = 0; i < 6; i++) { const t = s0 + i * 180, h = havaBul(S.gun, t); l.push([`${String((t / 60 | 0) % 24).padStart(2, '0')}.00`, HVT[h][0], h]); } return l; };
