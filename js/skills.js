/* Phòng luyện phím và chuột */
(function () {
  const { R, pick, shuffle, el, S } = K, fx = K.fx, app = () => document.getElementById('app');
  const ROWS = ['`1234567890-=', 'qwertyuiop[]', "asdfghjkl;'", 'zxcvbnm,./'];
  const F = [['`1qaz', 'út trái'], ['2wsx', 'áp út trái'], ['3edc', 'giữa trái'], ['45rtfgvb', 'trỏ trái'], ['67yuhjnm', 'trỏ phải'], ['8ik,', 'giữa phải'], ['9ol.', 'áp út phải'], ["0p;/-=[]'", 'út phải'], [' ', 'cái']];
  const finger = c => F.findIndex(f => f[0].includes(c));
  const CODE = e => e.code.startsWith('Key') ? e.code[3].toLowerCase() : e.code.startsWith('Digit') ? e.code[5] : ({ Space: ' ', Semicolon: ';', Comma: ',', Period: '.' })[e.code] || (e.code ? '' : e.key.length === 1 ? e.key.toLowerCase() : '');
  const grp = (s, n, l) => () => Array.from({ length: n }, () => Array.from({ length: l }, () => pick([...s])).join(''));
  const wl = (s, n) => () => K.sample(s.split('|'), n);
  K.KEYS = [
    { n: 'Hàng cơ sở trái', i: '🐣', d: 'a s d f', g: grp('asdf', 8, 3) },
    { n: 'Hàng cơ sở', i: '🐥', d: 'a s d f j k l ;', g: grp('asdfjkl', 8, 4) },
    { n: 'Hàng trên', i: '🐦', d: 'q w e r t y u i o p', g: grp('qwertyuiop', 8, 4) },
    { n: 'Hàng dưới', i: '🦆', d: 'z x c v b n m', g: grp('zxcvbnm', 8, 3) },
    { n: 'Phím số', i: '🔢', d: '0 đến 9', g: grp('1234567890', 8, 3) },
    { n: 'Từ không dấu', i: '🦉', d: 'ba, me, hoa…', g: wl('ba|hoa|cam|na|ve|mua|bay|chim|xanh|hai|ba lo|xe|tre|sao|kem|trong|mai|vui', 8) },
    { n: 'Chữ có mũ, móc', i: '🎩', d: 'aa → â, dd → đ', g: wl('ăn|cân|đi|kê|cô|cơm|mưa|sư|tôm|đêm|chăn|xôi|thơm|lên|đông|tươi', 8) },
    { n: 'Năm dấu thanh', i: '🎵', d: 's f r x j', g: wl('cá|bà|cỏ|mũ|mẹ|lá|gà|hổ|vẽ|chị|bé|nhà|tủ|đũa|học', 8) },
    { n: 'Từ tiếng Việt', i: '🚀', d: 'Từ hai tiếng', g: wl('con mèo|bầu trời|quyển sách|trường học|mặt trăng|gia đình|bạn bè|cô giáo|hoa hồng|bút chì|xe đạp|tiếng Việt', 6) },
    { n: 'Câu ngắn', i: '👑', d: 'Gõ cả câu', g: wl('bé đang tưới cây|mẹ em là bác sĩ|đàn chim bay về tổ|em yêu trường em|bà kể chuyện cho cháu|uống nước nhớ nguồn|chị ngã em nâng', 3) }];
  const lvl = i => Math.max(0, ...S.typing.filter(x => x.l === i).map(x => x.st));
  K.keyMenu = () => {
    app().replaceChildren(el(`<section class="page">${K.bar('⌨️ Trường đua bàn phím', '#/')}<p class="lead">Đặt hai ngón trỏ lên phím <kbd>F</kbd> và <kbd>J</kbd> (có gờ nhỏ). Mắt nhìn màn hình, tay tìm phím theo màu.</p><div class="grid">${K.KEYS.map((k, i) => `<a class="lvl" href="#/phim/${i}"><span class="ic">${k.i}</span><b>${i + 1}. ${k.n}</b><small>${k.d}</small><span class="st">${'★'.repeat(lvl(i))}${'☆'.repeat(3 - lvl(i))}</span></a>`).join('')}</div></section>`));
  };
  K.keyPlay = i => {
    const L = K.KEYS[i], words = L.g(), n = words.length, g = K.shell(`${L.i} ${L.n}`, '#/phim', n); let w = 0, p = 0, t0 = 0, hit = 0, miss = 0, seq;
    g.stage.innerHTML = `<div class="race"><div class="road"><span class="car">🏎️</span><span class="flag">🏁</span></div><div class="word"></div><div class="keys"></div></div><div class="kb">${ROWS.map((r, j) => `<div style="--ind:${j}">${[...r].map(c => `<span data-k="${c === '"' ? '&quot;' : c}" class="f${finger(c)}">${c}</span>`).join('')}</div>`).join('')}<div><span data-k=" " class="sp f8">phím cách</span></div></div><p class="hint" id="fg"></p>`;
    const W = g.stage.querySelector('.word'), Ks = g.stage.querySelector('.keys'), kb = g.stage.querySelector('.kb');
    const draw = () => { const v = i > 5; W.textContent = words[w]; W.hidden = !v; Ks.innerHTML = [...seq].map((c, k) => `<span class="${k < p ? 'ok' : k === p ? 'now' : ''}">${c === ' ' ? '␣' : c}</span>`).join(''); kb.querySelectorAll('.now').forEach(x => x.classList.remove('now')); const c = seq[p], k = kb.querySelector(`[data-k="${c}"]`); k && k.classList.add('now'); const f = finger(c); g.stage.querySelector('#fg').innerHTML = `Dùng ngón <b>${F[f][1]}</b> bấm phím <kbd>${c === ' ' ? 'cách' : c.toUpperCase()}</kbd>`; g.stage.querySelector('.car').style.left = (w + p / seq.length) / n * 90 + '%'; };
    const load = () => { seq = i > 5 ? K.keysOf(words[w]) : words[w]; p = 0; draw(); };
    K.on(window, 'keydown', e => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return; const c = CODE(e); if (!c || w >= n) return; if (c === ' ' || c === "'" || c === '/') e.preventDefault(); if (!t0) t0 = Date.now(); const k = kb.querySelector(`[data-k="${c}"]`);
      if (c === seq[p]) { hit++; p++; fx('key'); if (k) { k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 140); } if (p >= seq.length) { w++; g.mark(true); fx('coin'); if (w >= n) return K.later(end, 400); load(); } else draw(); }
      else { miss++; fx('no'); if (k) { k.classList.add('miss'); setTimeout(() => k.classList.remove('miss'), 250); } }
    });
    const end = () => { const m = (Date.now() - t0) / 60000, cpm = Math.round(hit / m), acc = Math.round(hit / (hit + miss) * 100), st = acc >= 95 ? 3 : acc >= 85 ? 2 : 1; S.typing.push({ d: K.day(), l: i, cpm, acc, st }); if (S.typing.length > 200) S.typing.shift(); K.clean(); K.result({ good: [0, 5, 8, 10][st], n: 10, line: `${cpm} phím mỗi phút · chính xác ${acc}%`, back: '#/phim', again: () => K.keyPlay(i), coins: 4 + st * 2, task: 'phim' }); };
    load();
  };

  // ---------- chuột ----------
  K.MOUSE = [
    { n: 'Bấm ngôi sao', i: '⭐', d: 'Bấm chuột trái thật nhanh và trúng' }, { n: 'Ấp trứng', i: '🥚', d: 'Nhấp đúp để trứng nở' },
    { n: 'Đi chợ', i: '🛒', d: 'Kéo thả đồ vào đúng giỏ' }, { n: 'Đường kẹo', i: '🍭', d: 'Rê chuột không ra khỏi đường' }];
  K.mouseMenu = () => app().replaceChildren(el(`<section class="page">${K.bar('🖱️ Sân chơi chuột', '#/')}<p class="lead">Ngón trỏ đặt lên nút trái, ngón giữa lên nút phải. Cầm chuột nhẹ thôi, cổ tay thả lỏng.</p><div class="grid">${K.MOUSE.map((k, i) => `<a class="lvl" href="#/chuot/${i}"><span class="ic">${k.i}</span><b>${k.n}</b><small>${k.d}</small></a>`).join('')}</div></section>`));
  K.mousePlay = i => {
    const M = K.MOUSE[i], N = [15, 8, 8, 3][i], g = K.shell(`${M.i} ${M.n}`, '#/chuot', N), t0 = Date.now(); let miss = 0;
    const fin = () => { const sec = Math.round((Date.now() - t0) / 1000); S.mouse.push({ d: K.day(), g: i, miss, sec }); if (S.mouse.length > 100) S.mouse.shift(); K.clean(); K.result({ good: miss <= 2 ? 10 : miss <= 6 ? 8 : 6, n: 10, line: `${sec} giây · trượt ${miss} lần`, back: '#/chuot', again: () => K.mousePlay(i), coins: miss <= 2 ? 10 : 7, task: 'chuot' }); };
    if (i < 2) {
      g.stage.innerHTML = `<div class="field sky"></div>`; const f = g.stage.firstChild; let c = 0; f.onpointerdown = e => { if (e.target === f) { miss++; fx('drop'); } };
      const spawn = () => { const s = i ? 110 : 110 - c * 4, b = el(`<button class="tgt" style="font-size:${s * .7}px;width:${s}px;height:${s}px;left:${R(4, 82)}%;top:${R(4, 70)}%">${i ? '🥚' : pick(['⭐', '🌟', '🍬', '🍓'])}</button>`); f.append(b); const done = () => { fx(i ? 'ok' : 'pop'); if (i) b.textContent = pick(['🐣', '🐥', '🦖', '🐢', '🦆']); b.style.pointerEvents = 'none'; b.classList.add('out'); setTimeout(() => b.remove(), 600); c++; K.later(() => g.mark(true) ? K.later(fin, 500) : spawn(), i ? 450 : 60); }; if (i) { b.ondblclick = done; b.onclick = () => fx('click'); } else b.onpointerdown = done; }; spawn();
    } else if (i === 2) {
      const D = [['Trái cây', ['🍎', '🍌', '🍇', '🍓', '🍊']], ['Con vật', ['🐱', '🐶', '🐰', '🐸', '🐷']]], its = shuffle(D.flatMap((d, k) => K.sample(d[1], 4).map(e => [e, k])));
      g.stage.innerHTML = `<div class="pool bigp" data-zone="p"></div><div class="bins">${D.map((d, k) => `<div class="bin b${k}" data-zone="${k}"><b>🧺 ${d[0]}</b><div class="in"></div></div>`).join('')}</div>`; const pool = g.stage.firstChild;
      its.forEach(([e, k]) => { const b = el(`<div class="chip emoji">${e}</div>`); K.drag(b, (t, z) => { if (z === pool) return; if (+z.dataset.zone !== k) { miss++; fx('no'); return; } z.querySelector('.in').append(t); t.dataset.lock = 1; fx('ok'); if (g.mark(true)) K.later(fin, 500); }, { dragOnly: true }); pool.append(b); });
    } else {
      const P = ['M60 200C200 40 300 40 400 200S620 360 740 200', 'M60 330V90H260V310H470V90H740V320', 'M60 60C340 20 760 60 700 180S120 180 120 300S560 360 740 330']; let k = 0;
      const load = () => { g.stage.innerHTML = `<p class="hint">Đưa chuột vào 🐜, rồi rê theo đường kẹo tới 🍰. Đừng trượt ra ngoài nhé!</p><svg class="maze" viewBox="0 0 800 400"><path class="p1" d="${P[k]}"/><path class="p2" d="${P[k]}"/><path class="trail" d=""/><text class="e"></text><text class="a"></text></svg>`; const s = g.stage.querySelector('svg'), p = s.querySelector('.p1'), a = s.querySelector('.a'), e = s.querySelector('.e'), len = p.getTotalLength(), A = p.getPointAtLength(0), B = p.getPointAtLength(len); let on = false, at = 0; a.textContent = '🐜'; e.textContent = '🍰'; const put = (n, q) => { n.setAttribute('x', q.x); n.setAttribute('y', q.y + 14); }; put(a, A); put(e, B);
        const lose = () => { on = false; at = 0; miss++; fx('no'); put(a, A); };
        s.onpointermove = ev => { const m = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(s.getScreenCTM().inverse()), near = (q, d) => Math.hypot(q.x - m.x, q.y - m.y) < d; if (!on) { if (near(A, 32)) { on = true; at = 0; fx('pick'); } return; }
          let best = -1, bd = 1e9; for (let t = Math.max(0, at - 60); t <= Math.min(len, at + 170); t += 6) { const q = p.getPointAtLength(t), d = Math.hypot(q.x - m.x, q.y - m.y); if (d < bd) { bd = d; best = t; } } if (bd > 36) return lose(); at = best; put(a, p.getPointAtLength(at)); if (at > len - 14) { on = false; s.onpointermove = null; fx('ok'); k++; g.mark(true) ? K.later(fin, 600) : K.later(load, 700); } }; s.onpointerleave = () => on && lose(); s.style.touchAction = 'none'; };
      load();
    }
  };
})();
