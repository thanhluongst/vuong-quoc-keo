/* Các dạng câu hỏi và trò chơi */
(function () {
  const { R, pick, shuffle, el, esc, S } = K, fx = K.fx;
  let bag = [];
  K.on = (t, e, f, o) => { t.addEventListener(e, f, o); bag.push(() => t.removeEventListener(e, f, o)); };
  K.later = (f, ms) => { const t = setTimeout(f, ms); bag.push(() => clearTimeout(t)); return t; };
  K.leave = f => bag.push(f);
  K.clean = () => { const b = bag; bag = []; b.forEach(f => f()); document.querySelectorAll('.confetti,.modal').forEach(e => e.remove()); K.hush(); };
  K.loop = f => { let id, last = performance.now(), on = true; const g = t => { if (!on) return; const dt = Math.min(.05, (t - last) / 1000); last = t; f(dt); id = requestAnimationFrame(g); }; id = requestAnimationFrame(g); const stop = () => { on = false; cancelAnimationFrame(id); }; bag.push(stop); return stop; };
  const app = () => document.getElementById('app');

  // ---------- kéo thả: kéo bằng chuột, hoặc bấm chọn rồi bấm vào chỗ đặt ----------
  let sel = null;
  K.drag = (tok, place, opt = {}) => {
    tok.classList.add('tok'); tok.tabIndex = 0;
    tok.addEventListener('pointerdown', e => {
      if (e.button || tok.dataset.lock) return; e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let moved = false; fx('pick');
      const mv = ev => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!moved && Math.hypot(dx, dy) < 6) return; moved = true; tok.classList.add('dragging'); tok.style.transform = `translate(${dx}px,${dy}px) rotate(3deg)`; document.querySelectorAll('.over').forEach(z => z.classList.remove('over')); const z = under(ev); z && z.classList.add('over'); };
      const under = ev => { tok.style.pointerEvents = 'none'; const h = document.elementFromPoint(ev.clientX, ev.clientY); tok.style.pointerEvents = ''; return h && h.closest('[data-zone]'); };
      const up = ev => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); document.querySelectorAll('.over').forEach(z => z.classList.remove('over')); const z = moved && ev.type === 'pointerup' ? under(ev) : null; tok.classList.remove('dragging'); tok.style.transform = ''; if (moved) { if (z) { fx('drop'); place(tok, z, ev); } unsel(); } else if (!opt.dragOnly) { sel && sel.tok === tok ? unsel() : (unsel(), sel = { tok, place }, tok.classList.add('sel')); } };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    });
    tok.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !opt.dragOnly) { e.preventDefault(); unsel(); sel = { tok, place }; tok.classList.add('sel'); } });
  };
  const unsel = () => { if (sel) sel.tok.classList.remove('sel'); sel = null; };
  document.addEventListener('click', e => { const z = e.target.closest('[data-zone]'); if (sel && z && !e.target.closest('.tok')) { fx('drop'); const s = sel; unsel(); s.place(s.tok, z, e); } });
  document.addEventListener('keydown', e => { if (sel && e.key === 'Enter' && document.activeElement.matches('[data-zone]')) { const s = sel; unsel(); s.place(s.tok, document.activeElement, null); } });

  // ---------- vẽ một câu hỏi; done(đúng?, câu trả lời của bé) ----------
  const head = (it, t) => `<div class="q"><div class="qv">${it.v || (it.e ? K.V.big(it.e) : '')}</div><h2>${it.p}${it.say || it.passage ? ` <button class="say" data-say="${esc(K.plain((it.passage || '') + ' ' + it.p))}" data-lang="vi" aria-label="Nghe đọc">🔊</button>` : ''}${it.listen ? ` <button class="say" data-say="${esc(it.listen)}" data-lang="en" aria-label="Nghe lại">🔊</button>` : ''}</h2>${it.h ? `<p class="hint">${it.h}</p>` : ''}</div>`;
  K.render = (host, t, it, done, o = {}) => {
    const type = it.type || 'choice', box = el(`<div class="item ${type}">${head(it, t)}<div class="body"></div></div>`), body = box.querySelector('.body');
    host.replaceChildren(box); let over = false; const off = [];
    const fin = (ok, got) => { if (over) return; over = true; off.forEach(f => f()); if (!o.exam) fx(ok ? 'ok' : 'no'); done(ok, got); };
    if (it.listen) K.say(it.listen, 'en', true);
    if (type === 'choice') {
      body.innerHTML = it.c.map((c, i) => `<button class="opt"><kbd>${i + 1}</kbd><span>${c}</span></button>`).join('');
      const bs = [...body.children], go = i => { if (over || !bs[i]) return; const ok = it.c[i] === it.a; bs[i].classList.add(o.exam ? 'sel' : ok ? 'good' : 'bad'); if (!ok && !o.exam) bs[it.c.indexOf(it.a)].classList.add('good'); bs.forEach(b => b.disabled = true); fin(ok, K.plain(it.c[i])); };
      bs.forEach((b, i) => b.onclick = () => go(i));
      const kd = e => { if (/^[1-4]$/.test(e.key) && !e.repeat) go(+e.key - 1); }; addEventListener('keydown', kd); off.push(() => removeEventListener('keydown', kd));
    } else if (type === 'type') {
      body.innerHTML = `<form class="typer"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ câu trả lời" ${t.lang ? 'data-en="1"' : ''} ${/^\d+$/.test(it.a) ? 'inputmode="numeric"' : ''}><button class="btn">Enter ↵</button></form>`;
      const inp = body.querySelector('input'); K.telexInput(inp); inp.addEventListener('input', () => fx('key')); setTimeout(() => inp.focus({ preventScroll: true }), 30);
      body.firstChild.onsubmit = e => { e.preventDefault(); if (over || !inp.value.trim()) return; const ok = K.norm(inp.value) === K.norm(it.a); if (!o.exam) inp.classList.add(ok ? 'good' : 'bad'); inp.disabled = true; fin(ok, inp.value); };
    } else {
      let zones, toks, check;
      const ok = el('<button class="btn big" disabled>Xong rồi!</button>');
      const mk = (h, k) => { const b = el(`<div class="chip">${h}</div>`); b.dataset.k = k; return b; };
      if (type === 'order') {
        body.innerHTML = `<div class="line ${it.sep === '' ? 'letters' : ''}" data-zone="line" tabindex="0"></div><div class="pool" data-zone="pool" tabindex="0"></div>`;
        const [line, pool] = body.children; let sh = shuffle(it.toks); if (sh.join('|') === it.toks.join('|')) sh.reverse();
        const place = (b, z, ev) => { if (z === line && ev) { const n = [...line.children].filter(x => x !== b).find(x => { const r = x.getBoundingClientRect(); return ev.clientY < r.bottom && ev.clientX < r.left + r.width / 2; }); line.insertBefore(b, n || null); } else z.append(b); ok.disabled = pool.children.length > 0; };
        sh.forEach(x => { const b = mk(esc(x), x); K.drag(b, place, { dragOnly: true }); b.addEventListener('click', () => { if (b._m) return; }); let px; b.addEventListener('pointerdown', e => px = [e.clientX, e.clientY]); b.addEventListener('pointerup', e => { if (!over && px && Math.hypot(e.clientX - px[0], e.clientY - px[1]) < 6) { fx('drop'); place(b, b.parentNode === pool ? line : pool); } }); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!over) { fx('drop'); place(b, b.parentNode === pool ? line : pool); (pool.firstChild || ok).focus(); } } }); pool.append(b); });
        check = () => { const g = [...line.children].map(x => x.dataset.k), sep = it.sep == null ? ' ' : it.sep, r = g.join(sep) === it.toks.join(sep); if (!o.exam) [...line.children].forEach((x, i) => x.classList.add(g[i] === it.toks[i] ? 'good' : 'bad')); return [r, g.join(sep)]; };
      } else {
        const match = type === 'match', its = match ? it.pairs.map((p, i) => [p[1], i]) : it.items;
        body.innerHTML = match ? `<div class="mrows">${it.pairs.map((p, i) => `<div class="mrow"><div class="mleft">${p[0]}</div><div class="slot" data-zone="${i}" tabindex="0"></div></div>`).join('')}</div><div class="pool" data-zone="pool" tabindex="0"></div>`
          : `<div class="bins">${it.bins.map((b, i) => `<div class="bin b${i}" data-zone="${i}" tabindex="0"><b>${b}</b><div class="in"></div></div>`).join('')}</div><div class="pool" data-zone="pool" tabindex="0"></div>`;
        const pool = body.querySelector('.pool');
        const place = (b, z) => { const t = z.querySelector('.in') || z; if (match && z !== pool && t.firstChild && t.firstChild !== b) pool.append(t.firstChild); t.append(b); ok.disabled = pool.children.length > 0; };
        shuffle(its).forEach(x => { const b = mk(x[0], x[1]); K.drag(b, place); pool.append(b); });
        check = () => { let r = true; const g = []; body.querySelectorAll('.chip').forEach(b => { const z = b.closest('[data-zone]').dataset.zone, y = z === b.dataset.k; if (!y) { r = false; g.push(K.plain(b.innerHTML)); } if (!o.exam) b.classList.add(y ? 'good' : 'bad'); }); return [r, g.length ? 'Nhầm: ' + g.join(', ') : '']; };
      }
      body.append(ok); ok.onclick = () => { const [r, g] = check(); body.querySelectorAll('.tok').forEach(b => b.dataset.lock = 1); ok.remove(); fin(r, g); };
    }
    return () => { over = true; off.forEach(f => f()); };
  };

  // ---------- khung trò chơi ----------
  const SPEED = { 1: ['🐢', 'Rùa'], 2: ['🐇', 'Thỏ'], 3: ['🚀', 'Tên lửa'] };
  const spd = () => S.set.speed || 1;
  K.shell = (title, back, n, o = {}) => {
    const s = el(`<section class="game"><header class="hud"><a class="btn ghost" href="${back}">← Thoát</a><h1>${title}</h1>${o.speed ? `<div class="speed" role="group" aria-label="Tốc độ">${[1, 2, 3].map(i => `<button data-v="${i}" class="${spd() === i ? 'on' : ''}" title="${SPEED[i][1]}">${SPEED[i][0]}</button>`).join('')}</div>` : ''}<div class="dots">${'<i></i>'.repeat(n)}</div></header><div class="stage"></div><div class="fb" role="status"></div></section>`);
    app().replaceChildren(s); const dots = s.querySelectorAll('.dots i'); let i = 0, good = 0;
    s.querySelectorAll('.speed button').forEach(b => b.onclick = () => { S.set.speed = +b.dataset.v; K.save(); s.querySelectorAll('.speed button').forEach(x => x.classList.toggle('on', x === b)); });
    return { s, stage: s.querySelector('.stage'), fb: s.querySelector('.fb'), mark: ok => { dots[i] && dots[i].classList.add(ok ? 'g' : 'b'); i++; if (ok) good++; return i >= n; }, get good() { return good; }, n };
  };
  const PRAISE = ['Tuyệt vời!', 'Giỏi quá!', 'Đúng rồi!', 'Siêu quá!', 'Ngon như kẹo!', 'Chính xác!'], CHEER = ['Suýt nữa rồi!', 'Không sao, mình nhớ lại nhé!', 'Cố lên nào!'];
  /* đúng: khen rồi sang câu mới. Sai: chiếu lời giải từng bước, rồi cho làm lại (nếu trò chơi có redo) */
  const feedback = (g, t, it, ok, next, got, redo) => {
    if (ok) { g.fb.innerHTML = `<div class="fbox ok"><b>🎉 ${pick(PRAISE)}</b></div>`; if (it.en) K.say(it.en, 'en'); return K.later(() => { g.fb.innerHTML = ''; next(); }, 1000); }
    const m = el(`<div class="modal" role="dialog" aria-label="Lời giải"><div class="mbox"><header><div>${K.mascot()}</div><div><b>${pick(CHEER)}</b><p>${got && got !== 'hết giờ' ? `Con trả lời: <s>${esc(K.plain(got))}</s><br>` : ''}Đáp án: <strong>${esc(K.answerText(it))}</strong></p></div></header><div class="cine"></div><div class="row">${redo ? '<button class="btn big" id="rd">Con làm lại câu này</button>' : ''}<button class="btn ${redo ? 'ghost' : 'big'}" id="ct">${redo ? 'Câu khác' : 'Con hiểu rồi, chơi tiếp'}</button></div></div></div>`);
    let gone = false; const close = f => { if (gone) return; gone = true; pl.stop(); m.remove(); f(); }; let pl = { stop() {} };
    K.later(() => { document.body.append(m); K.leave(() => { gone = true; m.remove(); }); pl = K.player(m.querySelector('.cine'), K.explain(t, it, got), { small: 1 }); m.querySelector('#ct').onclick = () => close(next); if (redo) m.querySelector('#rd').onclick = () => close(redo); setTimeout(() => { const b = m.querySelector('#rd,#ct'); b && b.focus({ preventScroll: true }); }, 600); }, 650);
  };
  K.result = (o) => { // {good,n,tid,again,back,coins,title,extra}
    const r = o.good / o.n, st = r >= .9 ? 3 : r >= .7 ? 2 : r >= .5 ? 1 : 0, c = o.coins == null ? o.good : o.coins;
    if (o.tid) { S.stars[o.tid] = Math.max(S.stars[o.tid] || 0, st); }
    K.clean(); K.coins(c); K.task(o.task, o.tid); fx(st ? 'win' : 'whee'); if (st > 1) K.confetti();
    app().replaceChildren(el(`<section class="result">${K.mascot(st > 1 ? 'happy' : '')}<div class="stars">${[1, 2, 3].map(i => `<span class="${i <= st ? 'on' : ''}">★</span>`).join('')}</div><h1>${o.title || (st === 3 ? 'Xuất sắc!' : st === 2 ? 'Giỏi lắm!' : st === 1 ? 'Khá rồi đấy!' : 'Mình luyện thêm nhé!')}</h1><p class="huge">${o.line || `Đúng ${o.good}/${o.n}`}</p><p class="gain">+${c} 🍬</p>${o.extra || ''}<div class="row"><button class="btn big" id="again">Chơi lại</button><a class="btn big alt" href="${o.back}">Chọn trò khác</a><a class="btn ghost" href="#/">Về nhà</a></div></section>`));
    document.getElementById('again').onclick = () => { K.clean(); o.again(); }; o.after && o.after();
  };
  /* chạy lần lượt một danh sách câu */
  const series = (title, t, back, items, again, o = {}) => {
    const g = K.shell(title, back, items.length); let i = 0; K.leave(() => destroy && destroy()); let destroy;
    const next = () => { if (i >= items.length) { o.end && o.end(g); return K.result({ good: g.good, n: g.n, tid: o.noStar ? null : t.id, back, again, task: o.task }); } const [tp, it] = items[i++]; if (it.ask) K.later(() => K.say(it.ask, 'vi'), 250); destroy = K.render(g.stage, tp, it, (ok, got) => { K.answer(tp.id, it, ok, got); g.mark(ok); feedback(g, tp, it, ok, next, got, () => again1(tp, it)); }); };
    const again1 = (tp, it) => { destroy = K.render(g.stage, tp, it, ok => { if (ok) { K.coins(1); g.fb.innerHTML = '<div class="fbox ok"><b>🌟 Con sửa được rồi! +1 🍬</b></div>'; K.later(() => { g.fb.innerHTML = ''; next(); }, 1300); } else feedback(g, tp, it, false, next, null, null); }); };
    next();
  };
  K.series = series;
  const uniqItems = (n, f) => { const m = new Map(); let k = 0; while (m.size < n && k++ < n * 25) { const it = f(); m.set(K.itemKey(it), it); } const a = [...m.values()]; while (a.length < n) a.push(f()); return a; };
  const backTo = t => '#/bai/' + t.id;
  K.review = () => { const due = K.sample(K.due(), 10); if (!due.length) { location.hash = '#/'; return; } series('🎁 Hộp ôn lại', null, '#/', due.map(r => [K.byId[r.t], r.item]), () => K.due().length ? K.review() : (location.hash = '#/'), { noStar: true, task: 'on' }); };

  const short = t => () => { for (let i = 0; i < 60; i++) { const q = t.gen(); if (!q.listen && !/class="arr"/.test(q.v || '') && q.c.every(c => K.plain(c).length <= 16)) return q; } return null; };
  const hasShort = t => !t.long && !!short(t)();

  /* Bắn bóng bay / Hứng kẹo: 4 đáp án chuyển động */
  const arcade = (t, mode) => {
    const catchM = mode === 'catch', g = K.shell(catchM ? '🧺 Hứng kẹo' : '🎈 Bắn bóng bay', backTo(t), 10, { speed: 1 }), qs = uniqItems(10, short(t)); let i = 0;
    g.stage.innerHTML = `<div class="aq"></div><div class="field ${mode}">${catchM ? '<div class="basket">🧺</div><div class="pad"><button data-d="-1" aria-label="Sang trái">⬅</button><button data-d="1" aria-label="Sang phải">➡</button></div>' : ''}</div>`;
    const aq = g.stage.querySelector('.aq'), f = g.stage.querySelector('.field'), bk = f.querySelector('.basket'); let bx = .5, dir = 0, obs = [], live = false, wait = 0;
    if (catchM) {
      const keys = {}; K.on(window, 'keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); keys[e.key] = 1; } }); K.on(window, 'keyup', e => delete keys[e.key]);
      f.querySelectorAll('.pad button').forEach(b => { b.onpointerdown = () => dir = +b.dataset.d; b.onpointerup = b.onpointerleave = () => dir = 0; });
      g.dir = () => (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0) || dir;
    }
    const it = () => qs[i];
    const next = () => { if (i >= qs.length) return K.result({ good: g.good, n: 10, tid: t.id, back: backTo(t), again: () => arcade(t, mode) });
      const q = it(); aq.innerHTML = `${q.v ? `<div class="qv">${q.v}</div>` : ''}<h2>${q.p}</h2>`; obs.forEach(o => o.e.remove());
      const lanes = shuffle([0, 1, 2, 3].slice(0, q.c.length)), L = q.c.length;
      obs = q.c.map((c, k) => { const e = el(`<button class="ob o${k}" tabindex="-1"><span>${c}</span></button>`); f.append(e); const o = { e, c, x: (lanes[k] + .5) / L, y: catchM ? -.15 - (k * .12) : 1.1 + k * .16, ph: Math.random() * 6 }; if (!catchM) e.onpointerdown = ev => { ev.preventDefault(); hit(o); }; return o; }); live = true; wait = catchM ? 1.2 : 0; };
    const hit = o => { if (!live) return; live = false; const q = it(), ok = o.c === q.a; fx('pop'); if (ok) { fx('ok'); burst(f, o.x, o.y); } else { fx('no'); o.e.classList.add('wrong'); obs.find(x => x.c === q.a).e.classList.add('right'); } if (ok) o.e.remove(); K.answer(t.id, q, ok, K.plain(o.c)); g.mark(ok); feedback(g, t, q, ok, () => { i++; next(); }, o.c); };
    K.loop(dt => {
      const H = f.clientHeight, W = f.clientWidth, v = [0, .085, .14, .22][spd()];
      if (catchM) { bx = Math.max(.06, Math.min(.94, bx + g.dir() * dt * .75)); bk.style.left = bx * 100 + '%'; }
      if (live && wait > 0) { wait -= dt; }
      obs.forEach(o => { if (live && wait <= 0) { o.y += (catchM ? v * 1.25 : -v) * dt; if (catchM && o.y > 1.1) o.y = -.15; if (!catchM && o.y < -.15) o.y = 1.12; } o.ph += dt; const x = o.x * W + (catchM ? 0 : Math.sin(o.ph * 1.3) * 14); o.e.style.transform = `translate(${x}px,${o.y * H}px) translate(-50%,-50%)`; if (catchM && live && o.y > .8 && o.y < .92 && Math.abs(o.x - bx) * W < Math.min(64, W / 9)) hit(o); });
    });
    next();
  };
  const burst = (f, x, y) => { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28, p = el(`<i class="spark" style="left:${x * 100}%;top:${y * 100}%;--dx:${Math.cos(a) * 90}px;--dy:${Math.sin(a) * 90}px">${pick(['⭐', '🍬', '✨'])}</i>`); f.append(p); setTimeout(() => p.remove(), 700); } };

  /* Mưa chữ: gõ đáp án trước khi mây chạm đất */
  const rain = t => {
    const g = K.shell('⌨️ Mưa chữ', backTo(t), 10, { speed: 1 }); const qs = uniqItems(10, () => Object.assign({ type: 'type' }, t.typing())); let i = 0, y = 0, live = false, tries = 0;
    g.stage.innerHTML = `<div class="field rain"><div class="cloud"></div><div class="ground">🌱🌷🌱🌻🌱🍄🌱🌷🌱🌼🌱</div></div><form class="typer"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ câu trả lời" placeholder="Gõ vào đây rồi bấm Enter" ${t.lang ? 'data-en="1"' : ''}><button class="btn">Enter ↵</button></form><p class="hint tl">${t.lang || t.subj === 'toan' ? '' : S.set.telex ? 'Gõ kiểu Telex: s sắc, f huyền, r hỏi, x ngã, j nặng · aa â, aw ă, ee ê, oo ô, ow ơ, uw ư, dd đ' : 'Đang tắt bộ gõ trên trang. Nhớ bật Unikey nhé!'}</p>`;
    const f = g.stage.querySelector('.field'), cl = f.querySelector('.cloud'), fm = g.stage.querySelector('form'), inp = fm.querySelector('input'); K.telexInput(inp); inp.addEventListener('input', () => fx('key'));
    const next = () => { if (i >= 10) return K.result({ good: g.good, n: 10, tid: t.id, back: backTo(t), again: () => rain(t) }); const q = qs[i]; cl.innerHTML = `${q.e ? `<div class="bigemo">${q.e}</div>` : ''}<b>${q.p}</b>${q.h ? `<small>${q.h}</small>` : ''}`; y = 0; tries = 0; inp.value = ''; inp.disabled = false; inp.className = ''; inp.focus({ preventScroll: true }); live = true; };
    const end = (ok, got) => { live = false; inp.disabled = true; const q = qs[i]; fx(ok ? 'ok' : 'no'); if (ok) burst(f, .5, y); cl.innerHTML = ok ? '🌈' : '💧'; K.answer(t.id, q, ok, got); g.mark(ok); feedback(g, t, q, ok, () => { i++; next(); }, got); };
    fm.onsubmit = e => { e.preventDefault(); if (!live || !inp.value.trim()) return; if (K.norm(inp.value) === K.norm(qs[i].a)) return end(true, inp.value); if (tries++) return end(false, inp.value); fx('no'); inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad'); inp.select(); K.toast('Chưa đúng, con thử thêm một lần nữa nhé!'); };
    K.loop(dt => { if (live) { y += dt / [0, 60, 35, 18][spd()]; if (y >= 1) end(false, inp.value || 'hết giờ'); } cl.style.top = Math.min(1, y) * Math.max(0, f.clientHeight - cl.offsetHeight - 34) + 'px'; });
    next();
  };

  /* Lật thẻ trí nhớ */
  const memory = t => {
    const g = K.shell('🃏 Lật thẻ trí nhớ', backTo(t), 6), ps = t.pairs(); let open = [], miss = 0, left = 6;
    const cards = shuffle(ps.flatMap((p, i) => [[p[0], i], [p[1], i]])); g.stage.innerHTML = `<p class="hint">Bấm hai thẻ để tìm cặp hợp nhau. Lượt nhầm: <b id="ms">0</b></p><div class="mem">${cards.map(c => `<button class="card" data-i="${c[1]}"><span class="back">🍬</span><span class="front">${c[0]}</span></button>`).join('')}</div>`;
    g.stage.querySelectorAll('.card').forEach(c => c.onclick = () => { if (open.length > 1 || c.classList.contains('up')) return; c.classList.add('up'); fx('click'); open.push(c); if (open.length < 2) return; const [a, b] = open; if (a.dataset.i === b.dataset.i) { K.later(() => { a.classList.add('done'); b.classList.add('done'); fx('ok'); g.mark(true); open = []; if (!--left) K.later(() => K.result({ good: miss <= 6 ? 6 : miss <= 10 ? 5 : miss <= 16 ? 4 : 3, n: 6, line: `Tìm đủ 6 cặp, nhầm ${miss} lượt`, back: backTo(t), again: () => memory(t), coins: miss <= 8 ? 10 : 6 }), 700); }, 350); } else { miss++; g.stage.querySelector('#ms').textContent = miss; K.later(() => { fx('drop'); a.classList.remove('up'); b.classList.remove('up'); open = []; }, 1100); } });
  };

  /* Xây cột tính: bé tự viết từng chữ số và số nhớ */
  const cotGame = t => {
    const g = K.shell('🏗️ Xây cột tính', backTo(t), 5), qs = uniqItems(5, () => { const [a, op, b] = t.col(); const r = op === '+' ? a + b : a - b; return { p: `Tính: ${a} ${op} ${b} = ?`, a: String(r), c: K.near(r, [1, 10, 2]), z: [a, op, b, r] }; }); let i = 0, at = 0, plan = [], bad = 0, live = false;
    g.stage.innerHTML = `<div class="item build"><div class="body2"></div><p class="ask"></p><div class="numpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><p class="hint">Gõ phím số trên bàn phím, hoặc bấm chuột vào số.</p></div>`;
    const box = g.stage.querySelector('.body2'), ask = g.stage.querySelector('.ask'), D = (n, c) => Math.floor(n / 10 ** c) % 10, NC = ['hàng đơn vị', 'hàng chục', 'hàng trăm'];
    const make = ([a, op, b, r]) => { plan = []; let k = 0; const L = String(r).length, n = Math.max(String(a).length, String(b).length); for (let c = 0; c < n; c++) { const x = D(a, c), y = D(b, c); let v, w, nho = 0; if (op === '+') { v = x + y + k; w = `${x} + ${y}${k ? ' + 1 (nhớ)' : ''} = ${v}`; nho = v > 9 && c < n - 1 ? 1 : 0; } else { const q = y + k; nho = x < q ? 1 : 0; v = x + nho * 10 - q; w = nho ? `${x} không trừ được ${q}, lấy ${x + 10} − ${q} = ${v}` : `${x} − ${q}${k ? ` (${y} thêm 1 nhớ)` : ''} = ${v}`; } if (c < L) plan.push({ c, v: v % 10, q: `${NC[c][0].toUpperCase() + NC[c].slice(1)}: viết số mấy?`, w: w + `, viết ${v % 10}` }); if (nho) plan.push({ c: c + 1, v: 1, k: 1, q: `Nhớ mấy sang ${NC[c + 1]}?`, w: op === '+' ? `${v} gồm 1 chục và ${v % 10} đơn vị, nên nhớ 1`.replace('1 chục và ' + v % 10 + ' đơn vị', c ? `10 và ${v % 10}` : `1 chục và ${v % 10} đơn vị`) : 'Đã mượn thì phải nhớ 1' }); k = nho; } };
    const draw = () => { const [a, op, b] = qs[i].z, dn = plan.slice(0, at), s = plan[at]; box.innerHTML = K.V.cot(a, op, b, { show: dn.filter(x => !x.k).length, carry: dn.filter(x => x.k).map(x => x.c), hi: s ? s.c : null, ask: s && !s.k ? s.c : null }); if (s && s.k) { const e = box.querySelector(`.k.c${s.c}`); e && e.insertAdjacentHTML('beforeend', '<em class="askk">?</em>'); } ask.textContent = s ? s.q : '🎉 ' + qs[i].z.slice(0, 3).join(' ') + ' = ' + qs[i].a; };
    const next = () => { if (i >= 5) return K.result({ good: g.good, n: 5, tid: t.id, back: backTo(t), again: () => cotGame(t), coins: g.good * 2 }); make(qs[i].z); at = 0; bad = 0; live = true; draw(); };
    const key = n => { if (!live) return; const s = plan[at]; if (n !== s.v) { bad++; fx('no'); ask.innerHTML = `💡 ${s.w}`; box.classList.remove('shk'); void box.offsetWidth; box.classList.add('shk'); return; } fx(s.k ? 'whee' : 'pop'); at++; draw(); if (at >= plan.length) { live = false; fx('ok'); const ok = bad === 0; K.answer(t.id, qs[i], ok, ok ? '' : 'nhầm ' + bad + ' bước'); g.mark(ok); K.later(() => { i++; next(); }, 1700); } };
    K.on(window, 'keydown', e => { if (/^[0-9]$/.test(e.key) && !e.repeat) key(+e.key); }); g.stage.querySelector('.numpad').onclick = e => { const b = e.target.closest('button'); if (b) key(+b.dataset.n); };
    next();
  };

  K.GAMES = [
    { id: 'quiz', n: 'Đố vui', i: '🦉', d: 'Bấm chuột hoặc phím 1 2 3 4', ok: () => true, run: t => series('🦉 Đố vui', t, backTo(t), uniqItems(10, t.gen).map(x => [t, x]), () => K.GAMES[0].run(t)) },
    { id: 'cot', n: 'Xây cột tính', i: '🏗️', d: 'Tự viết số và số nhớ từng bước', ok: t => !!t.col, run: cotGame },
    { id: 'balloon', n: 'Bắn bóng bay', i: '🎈', d: 'Luyện ngắm và bấm chuột', ok: hasShort, run: t => arcade(t, 'balloon') },
    { id: 'catch', n: 'Hứng kẹo', i: '🧺', d: 'Luyện phím mũi tên ← →', ok: hasShort, run: t => arcade(t, 'catch') },
    { id: 'rain', n: 'Mưa chữ', i: '⌨️', d: 'Luyện gõ phím và Enter', ok: t => !!t.typing, run: rain },
    { id: 'group', n: 'Kéo vào giỏ', i: '🗂️', d: 'Luyện kéo thả chuột', ok: t => !!t.group, run: t => series('🗂️ Kéo vào giỏ', t, backTo(t), uniqItems(3, t.group).map(x => [t, x]), () => K.game('group').run(t)) },
    { id: 'order', n: 'Đoàn tàu xếp chữ', i: '🚂', d: 'Kéo hoặc bấm để xếp thứ tự', ok: t => !!t.order, run: t => series('🚂 Đoàn tàu xếp chữ', t, backTo(t), uniqItems(6, t.order).map(x => [t, x]), () => K.game('order').run(t)) },
    { id: 'memory', n: 'Lật thẻ trí nhớ', i: '🃏', d: 'Luyện trí nhớ và bấm chuột', ok: t => !!t.pairs, run: memory }];
  K.game = id => K.GAMES.find(g => g.id === id);
  K.gamesFor = t => K.GAMES.filter(g => (!t.games || t.games.includes(g.id)) && g.ok(t));

  // ---------- thi thử ----------
  K.EXAMS = {
    tntv: { n: 'Trạng Nguyên Tiếng Việt', i: '🎓', subj: 'tv', mix: { choice: 12, type: 7, order: 4, match: 4, group: 2, read: 1 }, d: '30 câu · 30 phút · 300 điểm' },
    ioe: { n: 'IOE Tiếng Anh', i: '🌍', subj: 'ta', mix: { choice: 18, type: 8, order: 8, match: 6 }, d: '40 câu · 30 phút · 400 điểm' },
    toan: { n: 'Kiểm tra Toán', i: '🧮', subj: 'toan', mix: { choice: 12, type: 6, group: 2 }, d: '20 câu · 30 phút · 200 điểm' } };
  K.exam = kind => {
    const X = K.EXAMS[kind], ts = K.topics.filter(t => t.subj === X.subj && t.grade === S.grade && (X.subj !== 'toan' || t.hk === 1 || (t.hk === 2 && K.mastery(t.id) != null))), seen = new Set(), items = [];
    const make = { choice: t => t.gen(), type: t => t.typing && Object.assign({ type: 'type' }, t.typing()), order: t => t.order && t.order(), group: t => t.group && t.group(), match: t => t.pairs && { type: 'match', p: 'Kéo để ghép đúng cặp', pairs: K.sample(t.pairs(), 4) }, read: () => K.byId['v-dochieu'].gen() };
    for (const k in X.mix) { let c = 0, g = 0, pool = shuffle(ts), j = 0; while (c < X.mix[k] && g++ < 600) { const t = k === 'read' ? K.byId['v-dochieu'] : pool[j++ % pool.length], it = make[k](t); if (!it || (k === 'choice' && t.id === 'v-dochieu')) continue; const key = K.itemKey(it); if (seen.has(key)) continue; seen.add(key); if (k === 'read' && K.voice('vi')) { it.v = '<div class="bigemo">🎧</div>'; it.p = '🔊 Nghe đoạn văn rồi trả lời: ' + it.p; } items.push([t, it]); c++; } }
    const list = shuffle(items), g = K.shell(`${X.i} Thi thử ${X.n}`, '#/thi', 0), t0 = Date.now(), res = []; let i = 0, destroy, over = false;
    g.s.querySelector('.dots').outerHTML = '<div class="clock"><b id="tm">30:00</b> · Câu <b id="no">1</b>/' + list.length + '</div>';
    const fin = () => { if (over) return; over = true; destroy && destroy(); const n = list.length, good = res.filter(r => r[2]).length, sec = Math.round((Date.now() - t0) / 1000); for (const [t, it, ok, got] of res) if (got !== null) K.answer(t.id, it, ok, got); S.exams.push({ k: kind, d: K.day(), s: good * 10, m: n * 10, sec }); if (S.exams.length > 60) S.exams.shift(); K.save();
      const bad = res.filter(r => !r[2]); K.clean(); K.result({ good, n, back: '#/thi', again: () => K.exam(kind), coins: good, task: 'thi', line: `${good * 10}/${n * 10} điểm · ${Math.floor(sec / 60)} phút ${sec % 60} giây`, after: () => document.querySelectorAll('.xp').forEach(b => b.onclick = () => { const r = res[b.dataset.x]; document.querySelectorAll('.rv .film').forEach(f => f.remove()); K.clean(); K.player(b.nextElementSibling, K.explain(r[0], r[1], r[3]), { small: 1 }); }), extra: bad.length ? `<details class="paper"><summary>Xem lại ${bad.length} câu chưa đúng</summary>${bad.map(([t, it, , got]) => `<div class="rv"><p>${it.p}</p><p>${got ? `Con trả lời: <s>${esc(got)}</s><br>` : 'Con bỏ qua<br>'}Đáp án: <b>${esc(K.answerText(it))}</b></p><button class="btn xp" data-x="${res.findIndex(r => r[1] === it)}">🎬 Xem lời giải</button><div class="cine"></div></div>`).join('')}</details>` : '' }); };
    const iv = setInterval(() => { const l = 1800 - Math.floor((Date.now() - t0) / 1000), e = document.getElementById('tm'); if (e) e.textContent = Math.floor(Math.max(0, l) / 60) + ':' + String(Math.max(0, l) % 60).padStart(2, '0'); if (l <= 0) { while (i < list.length || res.length < list.length) { const x = list[res.length]; if (!x) break; res.push([x[0], x[1], false, null]); i = list.length; } fin(); } }, 500); K.leave(() => { clearInterval(iv); over = true; destroy && destroy(); });
    const next = () => { if (over) return; if (i >= list.length) return fin(); const [t, it] = list[i]; document.getElementById('no').textContent = i + 1; let d = false; const go = (ok, got) => { if (d) return; d = true; res.push([t, it, ok, got]); i++; K.later(next, 250); }; destroy = K.render(g.stage, t, it, go, { exam: true }); g.fb.innerHTML = '<button class="btn ghost skip">Bỏ qua câu này →</button>'; g.fb.firstChild.onclick = () => go(false, null); if (it.passage && K.voice('vi')) K.say(it.passage + ' ' + K.plain(it.p).replace('🔊 Nghe đoạn văn rồi trả lời: ', ''), 'vi', true); };
    next();
  };
})();
