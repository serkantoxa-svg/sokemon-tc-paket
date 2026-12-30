// Android uygulaması içindeyken: kumanda, titreşim ve geri tuşu. Tarayıcıda hiçbir şey yapmaz.
if (window.Telefon) {
  const TEL = window.Telefon;
  navigator.getGamepads = () => {
    const s = TEL.kumanda(); if (!s) return [];
    const [a, k, u] = s.split('|'), n = a.split(',').map(Number), c = k ? k.split(',').map(Number) : [], v = q => c.includes(q), gen = u === '54c:ce6' || v(98) || v(101);
    // standart sıra: ✕ ○ □ △ L1 R1 L2 R2 paylaş seçenek L3 R3 yukarı aşağı sol sağ
    const t = gen ? [97, 98, 96, 99, 100, 101, 102, 103, 104, 105, 109, 108] : [96, 97, 99, 100, 102, 103, 104, 105, 109, 108, 106, 107];
    const b = [...t.map((q, i) => v(q) || i === 6 && n[4] > .4 || i === 7 && n[5] > .4), v(19) || n[7] < -.5, v(20) || n[7] > .5, v(21) || n[6] < -.5, v(22) || n[6] > .5];
    return [{ connected: true, axes: n.slice(0, 4), buttons: b.map(p => ({ pressed: !!p, value: +!!p })) }];
  };
  try { Object.defineProperty(navigator, 'vibrate', { value: ms => { TEL.titre(ms); return true; } }); } catch (e) { }
  window.geriTusu = () => MENU.geri();
}
