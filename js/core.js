/* Lõi: tiện ích, lưu trữ, âm thanh, giọng đọc, bộ gõ Telex, hình minh hoạ */
(function () {
  const K = window.K = { topics: [], byId: {}, subjects: {
    toan: { name: 'Đảo Toán', icon: '🧮', c: 'mint' },
    tv: { name: 'Rừng Tiếng Việt', icon: '📖', c: 'rasp' },
    ta: { name: 'Biển Tiếng Anh', icon: '🐳', c: 'sky' } } };
  K.topic = t => { t.grade = t.grade || 2; K.topics.push(t); K.byId[t.id] = t; };

  // ---------- tiện ích ----------
  const R = K.R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = K.pick = a => a[R(0, a.length - 1)];
  const shuffle = K.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  K.sample = (a, n) => shuffle(a).slice(0, n);
  K.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  K.plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  K.el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
  /* 4 lựa chọn số gần đáp án */
  K.near = (a, steps = [1, 2, 10, 3], min = 0, n = 4) => {
    const s = new Set([a]); let guard = 0;
    while (s.size < n && guard++ < 200) { const v = a + pick(steps) * pick([1, -1]); if (v >= min) s.add(v); }
    let k = 1; while (s.size < n) s.add(a + 3 + k++);
    return shuffle([...s]).map(String);
  };
  K.day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  K.addDays = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); return K.day(d); };
  K.dmy = s => { const p = s.split('-'); return +p[2] + '/' + +p[1]; };

  // ---------- lưu trữ trên trình duyệt ----------
  const KEY = 'vuong-quoc-keo-1';
  const blank = () => ({ grade: 2, name: '', coins: 0, stickers: [], stars: {}, stats: {}, days: {}, review: [], wrong: [], typing: [], mouse: [], exams: [], done: {}, lessons: {}, bcc: {}, set: { music: true, sfx: true, voice: true, telex: true } });
  let S;
  try { const o = JSON.parse(localStorage.getItem(KEY)) || {}; S = Object.assign(blank(), o); S.set = Object.assign(blank().set, o.set); } catch (e) { S = blank(); }
  K.S = S;
  K.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { K.toast && K.toast('Trình duyệt không lưu được kết quả. Đừng dùng cửa sổ ẩn danh nhé!'); } };
  K.reset = () => { try { localStorage.removeItem(KEY); } catch (e) {} K.noSave = true; location.hash = '#/'; location.reload(); };
  K.today = () => S.days[K.day()] || (S.days[K.day()] = { sec: 0, ok: 0, no: 0 });
  K.coins = n => { S.coins += n; K.save(); document.querySelectorAll('.coin-n').forEach(e => e.textContent = S.coins); };

  /* ghi một câu trả lời; câu sai vào Hộp ôn lại, giãn cách 1 – 3 – 7 ngày */
  K.answer = (tid, item, ok, got) => {
    const st = S.stats[tid] || (S.stats[tid] = { ok: 0, no: 0, last: [] });
    ok ? st.ok++ : st.no++;
    st.last.push(ok ? 1 : 0); if (st.last.length > 20) st.last.shift();
    st.day = K.day();
    const d = K.today(); ok ? d.ok++ : d.no++;
    const key = tid + '|' + K.itemKey(item), i = S.review.findIndex(r => r.k === key);
    if (!ok) {
      const rec = { k: key, t: tid, item, box: 0, due: K.addDays(1) };
      if (i >= 0) S.review[i] = rec; else S.review.push(rec);
      if (S.review.length > 150) S.review.shift();
      S.wrong.unshift({ t: tid, p: K.plain(item.p || ''), a: K.answerText(item), g: String(got == null ? '' : got).slice(0, 60), d: K.day() });
      S.wrong.length = Math.min(S.wrong.length, 60);
    } else if (i >= 0) {
      const r = S.review[i];
      if (r.due <= K.day()) { r.box++; if (r.box > 2) S.review.splice(i, 1); else r.due = K.addDays([1, 3, 7][r.box]); }
    }
    K.save();
  };
  K.itemKey = it => (it.type || 'choice') + ':' + K.plain(it.p || '') + ':' + K.answerText(it);
  K.answerText = it => it.type === 'match' ? it.pairs.map(p => K.plain(p[0]) + ' – ' + K.plain(p[1])).join('; ')
    : it.type === 'group' ? it.bins.map((b, i) => K.plain(b) + ': ' + it.items.filter(x => x[1] === i).map(x => K.plain(x[0])).join(', ')).join(' | ')
    : it.type === 'order' ? it.toks.join(it.sep == null ? ' ' : it.sep) : K.plain(it.a);
  K.due = () => S.review.filter(r => r.due <= K.day() && K.byId[r.t]);
  /* mức thành thạo 0..1 tính trên 20 câu gần nhất; null nếu chưa đủ dữ liệu */
  K.mastery = (tid, stats = S.stats) => { const s = stats[tid]; if (!s || !s.last || s.last.length < 5) return null; return s.last.reduce((a, b) => a + b, 0) / s.last.length; };

  // thời gian học thật: chỉ tính khi trang đang mở và bé có thao tác trong 60 giây
  let lastAct = Date.now();
  ['pointerdown', 'pointermove', 'keydown'].forEach(e => addEventListener(e, () => lastAct = Date.now(), { passive: true }));
  setInterval(() => { if (!K.noSave && !document.hidden && Date.now() - lastAct < 60000 && !/^#\/(bome|bc)/.test(location.hash)) { K.today().sec += 5; K.save(); } }, 5000);

  // ---------- âm thanh ----------
  let ac, master, musicG;
  const ctx = () => {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); master = ac.createGain(); master.gain.value = .5; master.connect(ac.destination); musicG = ac.createGain(); musicG.gain.value = .16; musicG.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const tone = (f, t, d, o = {}) => {
    const c = ctx(); if (!c) return; const s = c.currentTime + t, os = c.createOscillator(), g = c.createGain();
    os.type = o.w || 'triangle'; os.frequency.setValueAtTime(f, s);
    if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, s + d);
    if (o.vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = o.vib; lg.gain.value = f * .08; l.connect(lg); lg.connect(os.frequency); l.start(s); l.stop(s + d); }
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(o.g || .3, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    os.connect(g); g.connect(o.out || master); os.start(s); os.stop(s + d + .03);
  };
  const noise = (t, d, f, g = .2) => {
    const c = ctx(); if (!c) return; const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
    const s = c.createBufferSource(), fl = c.createBiquadFilter(), gg = c.createGain(); s.buffer = b; fl.type = 'bandpass'; fl.frequency.value = f; gg.gain.value = g; s.connect(fl); fl.connect(gg); gg.connect(master); s.start(c.currentTime + t);
  };
  const own = {}; const playOwn = k => { const f = (window.AM_THANH || {})[k]; if (!f) return false; const a = own[k] || (own[k] = new Audio(f)); a.currentTime = 0; a.play().catch(() => {}); return true; };
  const FX = {
    ok: () => playOwn('dung') || pick([
      () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .07, .22)),
      () => { tone(300, 0, .12, { to: 900 }); tone(988, .12, .1, { w: 'square', g: .12 }); tone(1319, .2, .3, { w: 'square', g: .12 }); },
      () => { [784, 988, 1175].forEach((f, i) => tone(f, i * .09, .18, { w: 'sine' })); noise(.27, .15, 5000, .2); } ])(),
    no: () => playOwn('sai') || pick([
      () => tone(330, 0, .45, { to: 110, vib: 9 }),                                      // boing
      () => { tone(420, 0, .13, { w: 'sawtooth', to: 260, g: .14 }); tone(400, .17, .2, { w: 'sawtooth', to: 200, g: .14 }); }, // vịt kêu
      () => [392, 370, 349].forEach((f, i) => tone(f, i * .16, .2, { vib: 6 })) ])(),      // oa oa
    pop: () => { tone(500, 0, .09, { to: 1300, w: 'sine' }); noise(0, .05, 2500, .25); },
    key: () => { noise(0, .03, R(1800, 3000), .3); tone(R(600, 900), 0, .05, { w: 'sine', g: .1 }); },
    click: () => tone(660, 0, .07, { to: 880, w: 'sine', g: .2 }),
    pick: () => tone(400, 0, .09, { to: 620, g: .2 }),
    drop: () => tone(520, 0, .13, { to: 240, w: 'sine', g: .3 }),
    coin: () => playOwn('xu') || (tone(988, 0, .08, { w: 'square', g: .1 }), tone(1319, .08, .3, { w: 'square', g: .1 })),
    win: () => playOwn('thang') || ([523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, [0, .12, .24, .36, .5, .66, .78, .92][i], .28, { w: 'square', g: .1 })), noise(.95, .5, 4000, .2)),
    whee: () => tone(300, 0, .5, { to: 1400, w: 'sine', g: .25 })
  };
  K.fx = n => { if (S.set.sfx && FX[n]) try { FX[n](); } catch (e) {} };
  // nhạc nền vui, tự viết
  const N = { c: 262, d: 294, e: 330, f: 349, g: 392, a: 440, b: 494, C: 523, D: 587, E: 659, '-': 0 };
  const MEL = 'c-egC-gee-gfd---d-fa-afde-dcgG--e-gCE-CgfaC-ag---a-fdg-eced-gc---'.replace(/G/g, 'g');
  const BASS = [131, 131, 98, 98, 131, 175, 98, 131]; let mt, step = 0, bg;
  K.music = on => {
    clearInterval(mt); mt = null; if (bg) bg.pause();
    if (!on) return;
    if ((window.AM_THANH || {}).nhac_nen) { bg = bg || new Audio(AM_THANH.nhac_nen); bg.loop = true; bg.volume = .25; bg.play().catch(() => {}); return; }
    mt = setInterval(() => {
      if (document.hidden || !ac) return;
      const f = N[MEL[step % MEL.length]]; if (f) tone(f, 0, .22, { out: musicG, g: .35 });
      if (step % 4 === 0) tone(BASS[(step >> 3) % 8], 0, .3, { out: musicG, w: 'sine', g: .6 });
      if (step % 4 === 2) tone(1800, 0, .03, { out: musicG, w: 'square', g: .08 });
      step++;
    }, 190);
  };
  let armed = false; const arm = () => { if (armed) return; armed = true; ctx(); if (S.set.music) K.music(true); };
  addEventListener('pointerdown', arm); addEventListener('keydown', arm);

  // ---------- giọng đọc của trình duyệt ----------
  let voices = []; const loadV = () => { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
  loadV(); if (window.speechSynthesis) speechSynthesis.addEventListener('voiceschanged', loadV);
  K.voice = lang => { const l = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang)); return l.find(v => /natural/i.test(v.name)) || l.find(v => /en-(us|gb)/i.test(v.lang)) || l[0]; };
  K.say = (text, lang = 'vi', force) => {
    if (!window.speechSynthesis || (!S.set.voice && !force)) return;
    const v = K.voice(lang); if (!v) { if (force) K.toast(lang === 'vi' ? 'Máy này chưa có giọng đọc tiếng Việt. Con mở trang bằng Microsoft Edge nhé!' : 'Máy này chưa có giọng đọc tiếng Anh.'); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(lang === 'vi' ? words(text) : K.plain(text)); u.voice = v; u.lang = v.lang; u.rate = lang === 'en' ? .8 : .95; u.pitch = 1.1; speechSynthesis.speak(u);
  };
  /* đổi kí hiệu toán thành lời để giọng đọc đọc đúng */
  const words = t => K.plain(t).replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/\+/g, ' cộng ').replace(/−/g, ' trừ ').replace(/×/g, ' nhân ').replace(/(\d) : (?=\d)/g, '$1 chia ').replace(/=/g, ' bằng ').replace(/ > /g, ' lớn hơn ').replace(/ < /g, ' bé hơn ').replace(/(\d) l\b/g, '$1 lít').replace(/\bkg\b/g, 'ki lô gam').replace(/\bcm\b/g, 'xăng ti mét').replace(/\bdm\b/g, 'đề xi mét').replace(/\bkm\b/g, 'ki lô mét').replace(/(\d) m\b/g, '$1 mét');
  /* đọc và chờ đọc xong; máy không có giọng thì chờ đủ lâu để đọc phụ đề */
  K.speak = (text, lang = 'vi', alive = () => true) => new Promise(res => {
    const est = 900 + text.length * 62, v = S.set.voice && window.speechSynthesis && K.voice(lang); if (!v) return setTimeout(res, est);
    const u = new SpeechSynthesisUtterance(lang === 'vi' ? words(text) : text); u.voice = v; u.lang = v.lang; u.rate = lang === 'en' ? .8 : .95; let d = false; const fin = () => { if (!d) { d = true; clearInterval(iv); res(); } }; u.onend = fin; u.onerror = e => e.error === 'interrupted' || e.error === 'canceled' ? fin() : setTimeout(fin, est);
    const t0 = Date.now(), iv = setInterval(() => { if (!alive() || Date.now() - t0 > est * 2.5 + 4000) fin(); }, 200); K._u = u; speechSynthesis.speak(u);
  });
  K.hush = () => window.speechSynthesis && speechSynthesis.cancel();

  // ---------- Telex ----------
  const TONE = { s: '\u0301', f: '\u0300', r: '\u0309', x: '\u0303', j: '\u0323' }, TM = Object.fromEntries(Object.entries(TONE).map(([a, b]) => [b, a]));
  const V = 'aăâeêioôơuưy';
  const split = w => { let t = ''; const b = w.normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, m => { t = TM[m]; return ''; }).normalize('NFC'); return { b, t }; };
  const cluster = b => { let i = 0; const q = /^(qu|gi)(?=[aăâeêioôơuưy])/.exec(b); if (q) i = 2; while (i < b.length && !V.includes(b[i])) i++; let j = i; while (j < b.length && V.includes(b[j])) j++; return [i, j]; };
  const place = (b, t) => {
    if (!t) return b; const [i, j] = cluster(b); if (i === j) return b; const v = b.slice(i, j); let k = -1;
    for (let n = v.length - 1; n >= 0; n--) if ('ăâêôơư'.includes(v[n])) { k = n; break; }
    if (k < 0) k = v.length === 1 ? 0 : v.length === 3 ? 1 : j < b.length ? 1 : 0;
    k += i; return (b.slice(0, k) + b[k] + TONE[t] + b.slice(k + 1)).normalize('NFC');
  };
  const telexLow = (w, c) => {
    let { b, t } = split(w); const [i, j] = cluster(b), v = b.slice(i, j);
    if (TONE[c] && v) return t === c ? b + c : place(b, c);
    if (c === 'z' && t) return b;
    if ('aeo'.includes(c) && v) {
      const hat = { a: 'â', e: 'ê', o: 'ô' }[c], p = b.lastIndexOf(c, j - 1), h = b.lastIndexOf(hat, j - 1);
      if (h >= i) return place(b.slice(0, h) + c + b.slice(h + 1) + c, t);
      if (p >= i) return place(b.slice(0, p) + hat + b.slice(p + 1), t);
    }
    if (c === 'w') {
      if (!v) return w + 'ư';
      let n = v.replace(/uo/, 'ươ'); if (n === v) n = v.replace(/ưo|uơ/, 'ươ'); if (n === v && v.startsWith('ua')) n = 'ư' + v.slice(1);
      if (n === v) for (let k = v.length - 1; k >= 0; k--) { const m = { a: 'ă', o: 'ơ', u: 'ư' }[v[k]]; if (m) { n = v.slice(0, k) + m + v.slice(k + 1); break; } }
      if (n !== v) return place(b.slice(0, i) + n + b.slice(j), t);
      return w + c;
    }
    if (c === 'd' && b[0] === 'd') return place('đ' + b.slice(1), t);
    return place(b + c, t);
  };
  K.telex = (w, c) => { const up = w && w[0] !== w[0].toLowerCase(), r = telexLow(w.toLowerCase(), c.toLowerCase()); return up || (!w && c !== c.toLowerCase()) ? r[0].toUpperCase() + r.slice(1) : r; };
  K.telexInput = inp => inp.addEventListener('beforeinput', e => {
    if (!S.set.telex || inp.dataset.en || e.inputType !== 'insertText' || !e.data || !/^[a-zA-Z]$/.test(e.data) || inp.selectionStart !== inp.value.length) return;
    e.preventDefault(); const m = /^(.*?)([\p{L}]*)$/su.exec(inp.value); inp.value = m[1] + K.telex(m[2], e.data); inp.dispatchEvent(new Event('input', { bubbles: true }));
  });
  /* phím cần gõ cho một từ, ví dụ "đường" -> dduowngf */
  K.keysOf = word => word.toLowerCase().split(' ').map(w => { const { b, t } = split(w); return b.replace(/ươ/g, 'uow').replace(/[ăâêôơưđ]/g, c => ({ ă: 'aw', â: 'aa', ê: 'ee', ô: 'oo', ơ: 'ow', ư: 'uw', đ: 'dd' }[c])) + t; }).join(' ');
  /* so sánh không phụ thuộc hoa/thường, kiểu đặt dấu hoà/hòa, dấu câu cuối */
  K.norm = s => String(s).toLowerCase().normalize('NFC').replace(/[.!?,;:"“”]/g, ' ').replace(/[’‘]/g, "'").trim().split(/\s+/).map(w => { const x = split(w); return x.b + x.t; }).join(' ');

  // ---------- hình minh hoạ ----------
  const svg = K.svg = (w, h, s, cls = '') => `<svg class="fig ${cls}" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img">${s}</svg>`;
  K.V = {
    rep: (e, n, per = 10) => `<div class="emo" style="--per:${per}">${Array.from({ length: n }, () => `<span>${e}</span>`).join('')}</div>`,
    rows: (e, r, c) => `<div class="arr">${Array.from({ length: r }, () => `<div class="plate">${`<span>${e}</span>`.repeat(c)}</div>`).join('')}</div>`,
    pict: rows => `<div class="pict">${rows.map(r => `<div><b>${r[0]}</b><span>${r[1].repeat(r[2])}</span></div>`).join('')}</div>`,
    big: e => `<div class="bigemo">${e}</div>`
  };
  K.mascot = (cls = '') => `<svg class="mascot ${cls}" viewBox="0 0 200 170" aria-hidden="true"><g class="m-wrap"><path d="M52 85L12 52Q2 78 14 88Q2 100 12 122Z" fill="#ffc93c" stroke="#4b2447" stroke-width="5" stroke-linejoin="round"/><path d="M148 85L188 52Q198 78 186 88Q198 100 188 122Z" fill="#ffc93c" stroke="#4b2447" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="86" r="56" fill="#ff6f91" stroke="#4b2447" stroke-width="5"/><path d="M62 47Q90 70 84 138M100 30Q130 70 116 140" stroke="#fff" stroke-width="9" opacity=".45" fill="none"/><path d="M64 60Q78 40 98 40" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><g class="m-eye"><ellipse cx="80" cy="84" rx="9" ry="12" fill="#4b2447"/><ellipse cx="122" cy="84" rx="9" ry="12" fill="#4b2447"/><circle cx="83" cy="79" r="3.5" fill="#fff"/><circle cx="125" cy="79" r="3.5" fill="#fff"/></g><path d="M84 103Q101 126 119 103Z" fill="#4b2447" stroke="#4b2447" stroke-width="4" stroke-linejoin="round"/><path d="M93 111Q101 118 110 111" fill="#ff9fb5"/><circle cx="64" cy="101" r="8" fill="#ffc2d1"/><circle cx="138" cy="101" r="8" fill="#ffc2d1"/></g></svg>`;

  // ---------- thông báo, pháo giấy ----------
  K.toast = t => { document.querySelectorAll('.toast').forEach(e => e.remove()); const e = K.el(`<div class="toast" role="status"></div>`); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 3800); };
  K.confetti = (n = 40) => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const b = K.el('<div class="confetti"></div>'); for (let i = 0; i < n; i++) b.append(K.el(`<i style="left:${R(0, 100)}%;animation-delay:${Math.random() * .8}s;animation-duration:${2 + Math.random() * 1.5}s">${pick(['🍬', '🍭', '⭐', '🎉', '🍓', '🧁'])}</i>`)); document.body.append(b); setTimeout(() => b.remove(), 4500); };
})();
