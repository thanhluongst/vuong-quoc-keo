/* TOÁN LỚP 2 – bám theo thứ tự bài trong sách Kết nối tri thức */
(function () {
  const { R, pick, shuffle, near, V } = K;
  const T = (id, hk, name, icon, o) => K.topic(Object.assign({ id, subj: 'toan', hk, name, icon }, o));
  const C = (p, a, c, x = {}) => Object.assign({ p, a: String(a), c: c.map(String) }, x);
  const names = ['Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'Bình', 'An', 'Tú'];
  const uniq = (n, f, key = x => x) => { const s = new Map(); let g = 0; while (s.size < n && g++ < 400) { const v = f(); s.set(key(v), v); } return [...s.values()]; };
  const asc = (lo, hi) => { const down = R(0, 1), a = uniq(5, () => R(lo, hi)).sort((x, y) => down ? y - x : x - y).map(String); return { type: 'order', p: `Xếp các số từ ${down ? 'lớn đến bé' : 'bé đến lớn'}`, toks: a, sep: ', ' }; };
  /* cặp phép tính – kết quả, kết quả không trùng nhau */
  const eqPairs = f => () => uniq(6, f, x => x[1]);

  T('t-so100', 1, 'Các số đến 100, tia số', '🔢', {
    lesson: [
      { t: 'Chục và đơn vị', h: `${V.blocks(35)}<p>Số <b>35</b> gồm <b>3 chục</b> và <b>5 đơn vị</b>.</p><p>35 = 30 + 5</p>`, say: 'Số ba mươi lăm gồm ba chục và năm đơn vị.' },
      { t: 'Tia số', h: `${V.line(0, 10, 1, 6)}<p>Trên tia số, càng đi về <b>bên phải</b> số càng <b>lớn</b>.</p>`, say: 'Trên tia số, càng đi về bên phải, số càng lớn.' },
      { t: 'Số liền trước, số liền sau', h: `${V.line(24, 30, 1, 27)}<p>Liền trước của 27 là <b>26</b> (bớt 1).<br>Liền sau của 27 là <b>28</b> (thêm 1).</p>`, say: 'Muốn tìm số liền trước, con bớt một. Muốn tìm số liền sau, con thêm một.' },
      { t: 'So sánh hai số', h: `<p class="huge">52 &gt; 48</p><p>So <b>chục trước</b>: 5 chục lớn hơn 4 chục.<br>Chục bằng nhau thì mới so đơn vị.</p>`, say: 'Con so sánh hàng chục trước. Hàng chục bằng nhau thì so hàng đơn vị.' }],
    gen: () => pick([
      () => { const n = R(11, 98); return C(`Số liền sau của ${n} là số nào?`, n + 1, near(n + 1, [1, 2, 10]), { ex: 'Liền sau thì thêm 1.' }); },
      () => { const n = R(11, 99); return C(`Số liền trước của ${n} là số nào?`, n - 1, near(n - 1, [1, 2, 10]), { ex: 'Liền trước thì bớt 1.' }); },
      () => { const a = R(2, 9), b = pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), n = a * 10 + b; return C(`Số gồm ${a} chục và ${b} đơn vị là số nào?`, n, near(n, [1, 10, 9]), { ex: `${a} chục là ${a * 10}, thêm ${b} được ${n}.` }); },
      () => { const n = R(11, 99), m = R(0, 3) ? R(11, 99) : n, s = n > m ? '>' : n < m ? '<' : '='; return C(`Điền dấu: ${n} … ${m}`, s, ['>', '<', '='], { ex: 'So hàng chục trước, rồi đến hàng đơn vị.' }); },
      () => { const n = R(12, 99); return C('Có bao nhiêu khối vuông nhỏ?', n, near(n, [1, 10, 2]), { v: V.blocks(n), ex: `${Math.floor(n / 10)} chục và ${n % 10} đơn vị.` }); }])(),
    typing: () => pick([() => { const n = R(10, 98); return { p: `Liền sau của ${n}`, a: '' + (n + 1) }; }, () => { const n = R(11, 99); return { p: `Liền trước của ${n}`, a: '' + (n - 1) }; }, () => { const a = R(1, 9), b = R(0, 9); return { p: `${a} chục ${b} đơn vị`, a: '' + (a * 10 + b) }; }])(),
    pairs: () => uniq(6, () => { const a = R(1, 9), b = R(1, 9); return [`${a} chục ${b} đơn vị`, '' + (a * 10 + b)]; }, x => x[1]),
    order: () => asc(10, 99),
    group: () => { const m = pick([40, 50, 60]); return { type: 'group', p: 'Kéo mỗi số vào đúng giỏ', bins: [`Bé hơn ${m}`, `Lớn hơn ${m}`], items: [...uniq(4, () => R(10, m - 1)).map(x => ['' + x, 0]), ...uniq(4, () => R(m + 1, 99)).map(x => ['' + x, 1])] }; }
  });

  T('t-thanhphan', 1, 'Số hạng, tổng, hiệu', '🧩', {
    lesson: [
      { t: 'Phép cộng', h: `<p class="huge"><span class="c1">6</span> + <span class="c2">3</span> = <span class="c3">9</span></p><p><b class="c1">Số hạng</b> + <b class="c2">số hạng</b> = <b class="c3">tổng</b></p>`, say: 'Số hạng cộng số hạng bằng tổng.' },
      { t: 'Phép trừ', h: `<p class="huge"><span class="c1">9</span> − <span class="c2">3</span> = <span class="c3">6</span></p><p><b class="c1">Số bị trừ</b> − <b class="c2">số trừ</b> = <b class="c3">hiệu</b></p>`, say: 'Số bị trừ trừ số trừ bằng hiệu.' },
      { t: 'Hơn, kém nhau bao nhiêu?', h: `${V.rep('🐥', 7)}${V.rep('🐸', 4)}<p>Gà hơn ếch mấy con? Lấy <b>số lớn trừ số bé</b>: 7 − 4 = 3 (con).</p>`, say: 'Muốn biết hơn kém nhau bao nhiêu, con lấy số lớn trừ số bé.' }],
    gen: () => pick([
      () => { const a = R(11, 60), b = R(11, 38); return C(`Trong phép tính ${a} + ${b} = ${a + b}, số ${a + b} gọi là gì?`, 'Tổng', shuffle(['Tổng', 'Hiệu', 'Số hạng', 'Số trừ']), { ex: 'Kết quả của phép cộng là tổng.' }); },
      () => { const b = R(11, 40), c = R(11, 50), a = b + c, k = R(0, 2), n = ['Số bị trừ', 'Số trừ', 'Hiệu']; return C(`Trong phép tính <b>${a} − ${b} = ${c}</b>, số đứng ${['đầu tiên', 'sau dấu trừ', 'sau dấu bằng'][k]} gọi là gì?`, n[k], shuffle([...n, 'Tổng']), { ex: 'Số bị trừ − số trừ = hiệu.' }); },
      () => { const a = R(1, 5) * 10 + R(0, 4), b = R(1, 4) * 10 + R(0, 5); return C(`Các số hạng là ${a} và ${b}. Tổng là bao nhiêu?`, a + b, near(a + b, [1, 10, 2]), { ex: `${a} + ${b} = ${a + b}` }); },
      () => { const c = R(1, 4) * 10 + R(0, 4), b = R(1, 4) * 10 + R(0, 5); return C(`Số bị trừ là ${b + c}, số trừ là ${b}. Hiệu là bao nhiêu?`, c, near(c, [1, 10, 2]), { ex: `${b + c} − ${b} = ${c}` }); },
      () => { const b = R(2, 7), d = R(2, 6); return C(`Có ${b + d} con gà và ${b} con ếch. Gà hơn ếch mấy con?`, d, near(d, [1, 2, 3], 1), { v: V.rep('🐥', b + d) + V.rep('🐸', b), ex: `${b + d} − ${b} = ${d}` }); }])(),
    typing: () => { const a = R(1, 5) * 10 + R(0, 4), b = R(1, 4) * 10 + R(0, 5); return R(0, 1) ? { p: `${a} + ${b}`, a: '' + (a + b) } : { p: `${a + b} − ${b}`, a: '' + a }; },
    pairs: eqPairs(() => { const a = R(1, 5) * 10 + R(0, 4), b = R(1, 4) * 10 + R(0, 5); return [`${a} + ${b}`, '' + (a + b)]; })
  });

  T('t-cong20', 1, 'Cộng qua 10 (trong phạm vi 20)', '➕', {
    lesson: [
      { t: 'Mẹo tách cho tròn 10', h: `${V.ten(9, 4)}<p class="huge">9 + 4 = ?</p><p>Tách 4 thành <b>1 và 3</b>.<br>9 + 1 = 10, rồi 10 + 3 = <b>13</b>.</p>`, say: 'Con tách số bé để làm tròn mười, rồi cộng phần còn lại.' },
      { t: '8 cần 2, 7 cần 3', h: `${V.ten(8, 5)}<p>8 + 5: tách 5 = 2 + 3 → 10 + 3 = <b>13</b></p><p>9 cần 1 · 8 cần 2 · 7 cần 3 · 6 cần 4</p>`, say: 'Chín cần một, tám cần hai, bảy cần ba, sáu cần bốn để thành mười.' },
      { t: 'Đổi chỗ vẫn bằng nhau', h: `<p class="huge">4 + 9 = 9 + 4</p><p>Con nhớ một phép tính là biết luôn hai phép tính!</p>`, say: 'Đổi chỗ các số hạng thì tổng không thay đổi.' }],
    gen: () => pick([
      () => { const a = R(2, 9), b = R(11 - a, 9); return C(`${a} + ${b} = ?`, a + b, near(a + b, [1, 2, 3]), { v: V.ten(Math.max(a, b), Math.min(a, b)), ex: `Lấy ${Math.max(a, b)} thêm ${10 - Math.max(a, b)} cho tròn 10, rồi thêm ${a + b - 10}.` }); },
      () => { const a = R(3, 9), b = R(11 - a, 9); return C(`${a} + … = ${a + b}. Số cần điền là:`, b, near(b, [1, 2], 1), { ex: `${a} + ${b} = ${a + b}` }); }])(),
    typing: () => { const a = R(2, 9), b = R(11 - a, 9); return { p: `${a} + ${b}`, a: '' + (a + b) }; },
    pairs: eqPairs(() => { const a = R(2, 9), b = R(11 - a, 9); return [`${a} + ${b}`, '' + (a + b)]; }),
    group: () => { const e = uniq(8, () => { const a = R(2, 9); return [a, R(11 - a, 9)]; }, x => x.join()); return { type: 'group', p: 'Kéo mỗi phép tính vào đúng giỏ', bins: ['Bé hơn 14', 'Từ 14 trở lên'], items: e.map(([a, b]) => [`${a} + ${b}`, a + b < 14 ? 0 : 1]) }; }
  });

  T('t-tru20', 1, 'Trừ qua 10 (trong phạm vi 20)', '➖', {
    lesson: [
      { t: 'Trừ để về 10 trước', h: `${V.ten(10, 3)}<p class="huge">13 − 5 = ?</p><p>Tách 5 thành <b>3 và 2</b>.<br>13 − 3 = 10, rồi 10 − 2 = <b>8</b>.</p>`, say: 'Con trừ để về mười trước, rồi trừ tiếp phần còn lại.' },
      { t: 'Nghĩ về phép cộng', h: `<p class="huge">15 − 8 = ?</p><p>8 cộng mấy bằng 15? 8 + <b>7</b> = 15.<br>Vậy 15 − 8 = <b>7</b>.</p>`, say: 'Con nghĩ tám cộng mấy bằng mười lăm.' }],
    gen: () => pick([
      () => { const b = R(2, 9), c = R(11 - b, 9), a = b + c; return C(`${a} − ${b} = ?`, c, near(c, [1, 2, 3], 1), { ex: `Vì ${b} + ${c} = ${a} nên ${a} − ${b} = ${c}.` }); },
      () => { const b = R(3, 9), c = R(11 - b, 9), a = b + c; return C(`… − ${b} = ${c}. Số cần điền là:`, a, near(a, [1, 2, 3]), { ex: `Lấy hiệu cộng số trừ: ${c} + ${b} = ${a}` }); }])(),
    typing: () => { const b = R(2, 9), c = R(11 - b, 9); return { p: `${b + c} − ${b}`, a: '' + c }; },
    pairs: eqPairs(() => { const b = R(2, 9), c = R(11 - b, 9); return [`${b + c} − ${b}`, '' + c]; }),
    group: () => { const e = uniq(8, () => { const b = R(2, 9); return [b + R(11 - b, 9), b]; }, x => x.join()); return { type: 'group', p: 'Kéo mỗi phép tính vào đúng giỏ', bins: ['Bé hơn 7', 'Từ 7 trở lên'], items: e.map(([a, b]) => [`${a} − ${b}`, a - b < 7 ? 0 : 1]) }; }
  });

  T('t-loivan', 1, 'Bài toán có lời văn', '📝', {
    lesson: [
      { t: 'Thêm và bớt', h: `<p>🍬 Có 8 viên kẹo, <b>được cho thêm</b> 5 viên → làm phép <b>cộng</b>.</p><p>🍪 Có 12 cái bánh, <b>ăn mất</b> 4 cái → làm phép <b>trừ</b>.</p>`, say: 'Được cho thêm thì cộng. Ăn mất, cho đi thì trừ.' },
      { t: 'Nhiều hơn, ít hơn', h: `<p>Mai có 9 nhãn vở. Nam có <b>nhiều hơn</b> Mai 3 nhãn vở.<br>Nam có: 9 + 3 = <b>12</b>.</p><p>Hoa có <b>ít hơn</b> Mai 3 nhãn vở.<br>Hoa có: 9 − 3 = <b>6</b>.</p>`, say: 'Tìm số nhiều hơn thì cộng. Tìm số ít hơn thì trừ.' },
      { t: 'Bốn bước giải toán', h: `<ol><li>Đọc kĩ đề hai lần.</li><li>Tìm: bài toán <b>cho biết</b> gì, <b>hỏi</b> gì?</li><li>Chọn phép tính.</li><li>Viết lời giải và thử lại.</li></ol>`, say: 'Con đọc kĩ đề, tìm điều đã cho và điều cần hỏi, chọn phép tính, rồi thử lại.' }],
    gen: () => { const [x, y] = K.sample(names, 2), [e, u] = pick([['🍬', 'viên kẹo'], ['🎈', 'quả bóng'], ['📒', 'quyển vở'], ['🌸', 'bông hoa'], ['🖍️', 'cây bút màu']]), a = R(12, 45), b = R(3, 9), k = R(0, 3);
      const q = [`${x} có ${a} ${u}, mẹ cho thêm ${b} ${u}. Hỏi ${x} có tất cả bao nhiêu ${u}?`, `${x} có ${a} ${u}, ${x} cho bạn ${b} ${u}. Hỏi ${x} còn lại bao nhiêu ${u}?`, `${x} có ${a} ${u}. ${y} có nhiều hơn ${x} ${b} ${u}. Hỏi ${y} có bao nhiêu ${u}?`, `${x} có ${a} ${u}. ${y} có ít hơn ${x} ${b} ${u}. Hỏi ${y} có bao nhiêu ${u}?`][k], r = k % 2 ? a - b : a + b, w = k % 2 ? a + b : a - b;
      return C(q, r, shuffle([r, w, r + 1, r + 20]), { v: V.big(e), say: 1, ex: `${a} ${k % 2 ? '−' : '+'} ${b} = ${r}` }); },
    typing: () => { const a = R(11, 40), b = R(2, 9); return pick([{ p: `Nhiều hơn ${a} là ${b} đơn vị`, a: '' + (a + b) }, { p: `Ít hơn ${a} là ${b} đơn vị`, a: '' + (a - b) }]); },
    group: () => ({ type: 'group', p: 'Từ khoá này thường dùng phép tính nào?', bins: ['Phép cộng ➕', 'Phép trừ ➖'], items: K.sample([['cho thêm', 0], ['tất cả', 0], ['nhiều hơn … (tìm số nhiều)', 0], ['mua thêm', 0], ['bay đến thêm', 0]], 4).concat(K.sample([['còn lại', 1], ['bay đi', 1], ['ít hơn … (tìm số ít)', 1], ['cho bạn', 1], ['ăn mất', 1]], 4)) })
  });

  T('t-kglit', 1, 'Ki-lô-gam và lít', '⚖️', {
    lesson: [
      { t: 'Ki-lô-gam (kg)', h: `${V.big('⚖️🍉')}<p><b>Ki-lô-gam</b> đo xem vật <b>nặng</b> bao nhiêu. Viết tắt: <b>kg</b>.</p>`, say: 'Ki lô gam dùng để đo vật nặng bao nhiêu.' },
      { t: 'Lít (l)', h: `${V.big('🥛🧃')}<p><b>Lít</b> đo xem can, chai chứa được bao nhiêu nước. Viết tắt: <b>l</b>.</p>`, say: 'Lít dùng để đo lượng nước trong can, trong chai.' },
      { t: 'Tính có kèm đơn vị', h: `<p class="huge">8 kg + 5 kg = 13 kg</p><p>Tính như số bình thường, rồi nhớ viết đơn vị!</p>`, say: 'Con tính như bình thường, và nhớ viết đơn vị.' }],
    gen: () => pick([
      () => { const u = pick(['kg', 'l']), a = R(12, 45), b = R(4, 19), p = R(0, 1); const r = p ? a + b : a - b < 1 ? a + b : a - b, op = r === a + b ? '+' : '−'; return C(`${a} ${u} ${op} ${b} ${u} = ?`, `${r} ${u}`, near(r, [1, 2, 10], 1).map(x => `${x} ${u}`), { ex: 'Nhớ viết đơn vị ở kết quả.' }); },
      () => { const [e, t, a] = pick([['🍚', 'Một bao gạo nặng 10 …', 'kg'], ['🥛', 'Can sữa đựng được 5 …', 'l'], ['🐶', 'Chú chó nặng 12 …', 'kg'], ['💧', 'Bình nước chứa 20 …', 'l'], ['🍉', 'Quả dưa hấu nặng 3 …', 'kg']]); return C(t, a, ['kg', 'l', 'giờ'], { v: V.big(e), ex: 'kg đo cân nặng, l đo lượng nước.' }); },
      () => { const a = R(15, 40), b = R(3, 12); return C(`Can to có ${a} l nước, rót ra ${b} l. Còn lại bao nhiêu lít?`, `${a - b} l`, near(a - b, [1, 2, 10], 1).map(x => `${x} l`), { v: V.big('🫗'), ex: `${a} − ${b} = ${a - b}` }); }])(),
    typing: () => { const a = R(11, 40), b = R(3, 9), u = pick(['kg', 'l']); return { p: `${a} ${u} + ${b} ${u} = … ${u}`, a: '' + (a + b) }; },
    group: () => ({ type: 'group', p: 'Dùng đơn vị nào để đo?', bins: ['kg ⚖️', 'lít 🥛'], items: K.sample([['bao gạo', 0], ['quả bí ngô', 0], ['em bé', 0], ['túi khoai', 0], ['cặp sách', 0]], 4).concat(K.sample([['nước trong xô', 1], ['sữa trong can', 1], ['xăng xe máy', 1], ['nước mắm', 1], ['dầu ăn', 1]], 4)) })
  });

  const add2 = () => { let a, b; do { a = R(12, 79); b = R(5, 59); } while (a + b > 100 || a % 10 + b % 10 < 10); return [a, b]; };
  const sub2 = () => { let a, b; do { a = R(21, 99); b = R(5, 79); } while (a - b < 1 || a % 10 >= b % 10); return [a, b]; };
  T('t-congtru100', 1, 'Cộng, trừ có nhớ đến 100', '🎢', {
    lesson: [
      { t: 'Cộng có nhớ', h: `${V.col(36, '+', 27, 63)}<p>6 + 7 = 13, viết <b>3</b> nhớ <b>1</b>.<br>3 + 2 = 5, thêm 1 bằng <b>6</b>.</p>`, say: 'Sáu cộng bảy bằng mười ba, viết ba nhớ một. Ba cộng hai bằng năm, thêm một bằng sáu.' },
      { t: 'Trừ có nhớ', h: `${V.col(52, '−', 28, 24)}<p>2 không trừ được 8, lấy 12 − 8 = 4, viết <b>4</b> nhớ <b>1</b>.<br>2 thêm 1 là 3; 5 − 3 = <b>2</b>.</p>`, say: 'Hai không trừ được tám, lấy mười hai trừ tám bằng bốn, viết bốn nhớ một. Hai thêm một bằng ba, năm trừ ba bằng hai.' },
      { t: 'Ba điều cần nhớ', h: `<ol><li>Đặt chục thẳng chục, đơn vị thẳng đơn vị.</li><li>Tính từ <b>phải sang trái</b>.</li><li>Đừng quên <b>nhớ 1</b>!</li></ol>`, say: 'Đặt thẳng cột, tính từ phải sang trái, và đừng quên nhớ một.' }],
    gen: () => { if (R(0, 1)) { const [a, b] = add2(), r = a + b; return C(`Tính: ${a} + ${b} = ?`, r, shuffle([r, r - 10, r + 1, r + 10]), { v: V.col(a, '+', b), k: `${a}+${b}`, ex: `Nhớ 1 sang hàng chục: ${a} + ${b} = ${r}` }); } const [a, b] = sub2(), r = a - b; return C(`Tính: ${a} − ${b} = ?`, r, [...new Set([r, r + 10, r + 1, Math.abs(r - 10) === r ? r + 2 : Math.abs(r - 10)])].sort(() => Math.random() - .5), { v: V.col(a, '−', b), ex: `Thử lại: ${r} + ${b} = ${a}` }); },
    typing: () => { if (R(0, 1)) { const [a, b] = add2(); return { p: `${a} + ${b}`, a: '' + (a + b) }; } const [a, b] = sub2(); return { p: `${a} − ${b}`, a: '' + (a - b) }; },
    pairs: eqPairs(() => { if (R(0, 1)) { const [a, b] = add2(); return [`${a} + ${b}`, '' + (a + b)]; } const [a, b] = sub2(); return [`${a} − ${b}`, '' + (a - b)]; })
  });

  const SH = { tugiac: 'Hình tứ giác', tamgiac: 'Hình tam giác', tron: 'Hình tròn', gapkhuc: 'Đường gấp khúc', doanthang: 'Đoạn thẳng', duongcong: 'Đường cong', duongthang: 'Đường thẳng', thanghang: 'Ba điểm thẳng hàng' };
  T('t-hinhphang', 1, 'Điểm, đường và hình tứ giác', '📐', {
    lesson: [
      { t: 'Đoạn thẳng và đường thẳng', h: `${V.shape('doanthang')}<p><b>Đoạn thẳng AB</b> có hai đầu là A và B.</p>${V.shape('duongthang')}<p><b>Đường thẳng</b> kéo dài mãi về hai phía.</p>`, say: 'Đoạn thẳng có hai đầu. Đường thẳng kéo dài mãi về hai phía.' },
      { t: 'Đường gấp khúc', h: `${V.shape('gapkhuc')}<p>Đường gấp khúc ABCD gồm 3 đoạn: AB, BC, CD.<br><b>Độ dài</b> = cộng độ dài các đoạn.</p>`, say: 'Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng.' },
      { t: 'Hình tứ giác', h: `${V.shape('tugiac')}<p>Hình tứ giác có <b>4 cạnh</b>. Hình vuông và hình chữ nhật cũng là hình tứ giác!</p>`, say: 'Hình tứ giác có bốn cạnh.' },
      { t: 'Ba điểm thẳng hàng', h: `${V.shape('thanghang')}<p>A, B, C cùng nằm trên một đường thẳng.</p>`, say: 'Ba điểm cùng nằm trên một đường thẳng là ba điểm thẳng hàng.' }],
    gen: () => pick([
      () => { const k = pick(Object.keys(SH)); let o = Object.keys(SH).filter(x => x !== k); if (k === 'thanghang') o = o.filter(x => x !== 'duongthang'); if (k === 'duongthang') o = o.filter(x => x !== 'thanghang'); return C('Đây là gì?', SH[k], shuffle([k, ...K.sample(o, 3)]).map(x => SH[x]), { v: V.shape(k), k, ex: `Đây là ${SH[k].toLowerCase()}.` }); },
      () => { const a = R(3, 9), b = R(3, 9), c = R(3, 9), r = a + b + c; return C(`Đường gấp khúc ABCD có AB = ${a} cm, BC = ${b} cm, CD = ${c} cm. Độ dài là:`, r + ' cm', near(r, [1, 2, 3]).map(x => x + ' cm'), { v: V.shape('gapkhuc'), ex: `${a} + ${b} + ${c} = ${r}` }); },
      () => C('Hình nào có 4 cạnh?', 'Hình tứ giác', shuffle(['Hình tứ giác', 'Hình tam giác', 'Hình tròn']), { ex: 'Tứ là bốn.' })])(),
    pairs: () => K.sample(Object.keys(SH).filter(k => !['duongthang'].includes(k)), 6).map(k => [V.shape(k), SH[k]]),
    group: () => ({ type: 'group', p: 'Hình nào là hình tứ giác?', bins: ['Tứ giác', 'Không phải tứ giác'], items: [['tugiac', 0], ['vuong', 0], ['chunhat', 0], ['tamgiac', 1], ['tron', 1], ['ngugiac', 1]].map(([k, b]) => [V.shape(k), b]) })
  });

  const hm = (h, m) => m === 30 ? `${h} giờ 30 phút` : m === 15 ? `${h} giờ 15 phút` : `${h} giờ`;
  T('t-gio', 1, 'Xem đồng hồ, xem lịch', '⏰', {
    lesson: [
      { t: 'Kim ngắn, kim dài', h: `${V.clock(3, 0)}<p><b>Kim ngắn</b> chỉ giờ, <b class="c2">kim dài</b> chỉ phút.<br>Kim dài chỉ số 12 là giờ đúng: <b>3 giờ</b>.</p>`, say: 'Kim ngắn chỉ giờ, kim dài chỉ phút.' },
      { t: '15 phút và 30 phút', h: `<div class="two">${V.clock(8, 15)}${V.clock(8, 30)}</div><p>Kim dài chỉ số <b>3</b>: 15 phút. Kim dài chỉ số <b>6</b>: 30 phút (giờ rưỡi).</p>`, say: 'Kim dài chỉ số ba là mười lăm phút, chỉ số sáu là ba mươi phút.' },
      { t: 'Ngày và giờ', h: `<p>1 ngày có <b>24 giờ</b>. 1 giờ có <b>60 phút</b>.</p><p>1 giờ chiều = 13 giờ · 8 giờ tối = 20 giờ</p>`, say: 'Một ngày có hai mươi bốn giờ. Một giờ có sáu mươi phút.' },
      { t: 'Ngày, tháng', h: `<p>1 tuần có 7 ngày.</p><p><b>30 ngày:</b> tháng 4, 6, 9, 11<br><b>28 hoặc 29 ngày:</b> tháng 2<br><b>31 ngày:</b> các tháng còn lại</p>`, say: 'Tháng tư, sáu, chín, mười một có ba mươi ngày. Tháng hai có hai mươi tám hoặc hai mươi chín ngày.' }],
    gen: () => pick([
      () => { const h = R(1, 12), m = pick([0, 15, 30]), a = hm(h, m), o = new Set([a]); while (o.size < 4) o.add(hm(R(0, 1) ? h : h % 12 + 1, pick([0, 15, 30]))); return C('Đồng hồ chỉ mấy giờ?', a, shuffle([...o]), { v: V.clock(h, m), k: a, ex: 'Nhìn kim ngắn trước, rồi nhìn kim dài.' }); },
      () => { const h = R(1, 10); return C(`${h} giờ ${h < 6 ? 'chiều' : 'tối'} còn gọi là mấy giờ?`, `${h + 12} giờ`, near(h + 12, [1, 2]).map(x => x + ' giờ'), { ex: `Lấy ${h} + 12 = ${h + 12}.` }); },
      () => { const [p, a, c] = pick([['1 giờ có bao nhiêu phút?', 60, [60, 24, 30, 100]], ['1 ngày có bao nhiêu giờ?', 24, [24, 12, 60, 7]], ['1 tuần có mấy ngày?', 7, [7, 5, 10, 30]], ['Tháng 4 có bao nhiêu ngày?', 30, [30, 31, 28, 24]], ['Tháng 12 có bao nhiêu ngày?', 31, [31, 30, 28, 24]]]); return C(p, a, shuffle(c)); },
      () => { const d = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], i = R(0, 6), n = R(3, 20); return C(`Ngày ${n} là ${d[i]}. Ngày ${n + 7} là thứ mấy?`, d[i], shuffle([d[i], d[(i + 1) % 7], d[(i + 6) % 7], d[(i + 3) % 7]]), { ex: 'Cứ sau 7 ngày thì lặp lại đúng thứ đó.' }); }])(),
    typing: () => pick([() => { const h = R(1, 11); return { p: `${h} giờ ${h < 6 ? 'chiều' : 'tối'} = … giờ`, a: '' + (h + 12) }; }, () => pick([{ p: '1 giờ = … phút', a: '60' }, { p: '1 ngày = … giờ', a: '24' }, { p: '1 tuần = … ngày', a: '7' }, { p: 'Nửa giờ = … phút', a: '30' }])])(),
    pairs: () => uniq(6, () => { const h = R(1, 12), m = pick([0, 15, 30]); return [V.clock(h, m), hm(h, m)]; }, x => x[1])
  });

  T('t-nhan', 2, 'Phép nhân, bảng nhân 2 và 5', '✖️', {
    lesson: [
      { t: 'Nhân là cộng nhiều lần', h: `${V.rows('🍓', 3, 2)}<p>2 + 2 + 2 = 6 → <b>2 × 3 = 6</b></p><p>2 được lấy 3 lần.</p>`, say: 'Hai được lấy ba lần, ta viết hai nhân ba bằng sáu.' },
      { t: 'Thừa số và tích', h: `<p class="huge"><span class="c1">2</span> × <span class="c2">3</span> = <span class="c3">6</span></p><p><b class="c1">Thừa số</b> × <b class="c2">thừa số</b> = <b class="c3">tích</b></p>`, say: 'Thừa số nhân thừa số bằng tích.' },
      { t: 'Bảng nhân 2', h: `<div class="tbl">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<span>2 × ${i} = <b>${2 * i}</b></span>`).join('')}</div><p>Mẹo: đếm thêm 2 – kết quả luôn là số chẵn.</p>`, say: 'Bảng nhân hai: hai, bốn, sáu, tám, mười, mười hai, mười bốn, mười sáu, mười tám, hai mươi.' },
      { t: 'Bảng nhân 5', h: `<div class="tbl">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<span>5 × ${i} = <b>${5 * i}</b></span>`).join('')}</div><p>Mẹo: tận cùng luôn là 0 hoặc 5.</p>`, say: 'Bảng nhân năm: năm, mười, mười lăm, hai mươi, hai mươi lăm, ba mươi, ba mươi lăm, bốn mươi, bốn mươi lăm, năm mươi.' }],
    gen: () => pick([
      () => { const a = pick([2, 5]), b = R(1, 10); return C(`${a} × ${b} = ?`, a * b, near(a * b, [a, 1, 2 * a], 1), { ex: `Đếm thêm ${a}, đếm ${b} lần.` }); },
      () => { const a = pick([2, 5]), b = R(2, 5); return C('Phép nhân nào đúng với hình?', `${a} × ${b}`, shuffle([`${a} × ${b}`, `${a} × ${b + 1}`, `${a + 1} × ${b}`, `${a} + ${b}`]), { v: V.rows('🍪', b, a), k: a + 'x' + b, ex: `Mỗi đĩa ${a} cái, có ${b} đĩa.` }); },
      () => { const a = pick([2, 5]), b = R(2, 9); return C(`Mỗi ${a === 2 ? 'xe đạp có 2 bánh' : 'bàn tay có 5 ngón'}. ${b} ${a === 2 ? 'xe đạp có mấy bánh' : 'bàn tay có mấy ngón'}?`, a * b, near(a * b, [a, 1, 10], 1), { v: V.big(a === 2 ? '🚲' : '✋'), ex: `${a} × ${b} = ${a * b}` }); }])(),
    typing: () => { const a = pick([2, 5]), b = R(1, 10); return { p: `${a} × ${b}`, a: '' + a * b }; },
    pairs: eqPairs(() => { const a = pick([2, 5]), b = R(1, 10); return [`${a} × ${b}`, '' + a * b]; })
  });

  T('t-chia', 2, 'Phép chia, bảng chia 2 và 5', '➗', {
    lesson: [
      { t: 'Chia đều', h: `${V.rows('🍬', 2, 3)}<p>6 viên kẹo chia đều cho 2 bạn, mỗi bạn 3 viên.</p><p class="huge">6 : 2 = 3</p>`, say: 'Sáu viên kẹo chia đều cho hai bạn, mỗi bạn được ba viên.' },
      { t: 'Tên các thành phần', h: `<p class="huge"><span class="c1">10</span> : <span class="c2">2</span> = <span class="c3">5</span></p><p><b class="c1">Số bị chia</b> : <b class="c2">số chia</b> = <b class="c3">thương</b></p>`, say: 'Số bị chia chia số chia bằng thương.' },
      { t: 'Nhớ nhân là biết chia', h: `<p class="huge">5 × 4 = 20</p><p>20 : 5 = <b>4</b> và 20 : 4 = <b>5</b></p>`, say: 'Con thuộc bảng nhân thì sẽ làm được phép chia.' }],
    gen: () => pick([
      () => { const a = pick([2, 5]), b = R(1, 10); return C(`${a * b} : ${a} = ?`, b, near(b, [1, 2, 3], 1), { ex: `Vì ${a} × ${b} = ${a * b}.` }); },
      () => { const a = pick([2, 5]), b = R(2, 10); return C(`Chia đều ${a * b} cái kẹo cho ${a} bạn. Mỗi bạn được mấy cái?`, b, near(b, [1, 2, 3], 1), { v: V.big('🍬'), ex: `${a * b} : ${a} = ${b}` }); },
      () => { const a = pick([2, 5]), b = R(3, 9), k = R(0, 2), n = ['Số bị chia', 'Số chia', 'Thương']; return C(`Trong phép tính <b>${a * b} : ${a} = ${b}</b>, số đứng ${['đầu tiên', 'sau dấu chia', 'sau dấu bằng'][k]} gọi là gì?`, n[k], shuffle([...n, 'Tích']), { ex: 'Số bị chia : số chia = thương.' }); }])(),
    typing: () => { const a = pick([2, 5]), b = R(1, 10); return { p: `${a * b} : ${a}`, a: '' + b }; },
    pairs: eqPairs(() => { const a = pick([2, 5]), b = R(1, 10); return [`${a * b} : ${a}`, '' + b]; })
  });

  T('t-khoi', 2, 'Khối trụ, khối cầu', '🥫', {
    lesson: [
      { t: 'Khối trụ', h: `${V.shape('tru')}<p>Hai đáy là hình tròn, đứng được và lăn được.<br>Ví dụ: 🥫 lon nước, 🔋 cục pin.</p>`, say: 'Khối trụ có hai đáy hình tròn, ví dụ lon nước.' },
      { t: 'Khối cầu', h: `${V.shape('cau')}<p>Tròn đều, lăn được mọi phía.<br>Ví dụ: ⚽ quả bóng, 🔮 viên bi.</p>`, say: 'Khối cầu tròn đều, lăn được mọi phía, ví dụ quả bóng.' }],
    gen: () => { const [e, n, k] = pick([['🥫', 'Lon đồ hộp', 0], ['⚽', 'Quả bóng đá', 1], ['🔋', 'Cục pin', 0], ['🏀', 'Quả bóng rổ', 1], ['🌍', 'Quả địa cầu', 1], ['🛢️', 'Thùng dầu', 0], ['🎾', 'Quả bóng tennis', 1]]), n2 = ['Khối trụ', 'Khối cầu']; return C(`${n} có dạng khối gì?`, n2[k], ['Khối trụ', 'Khối cầu', 'Khối lập phương'], { v: V.big(e), ex: k ? 'Tròn đều, lăn mọi phía là khối cầu.' : 'Có hai đáy tròn là khối trụ.' }); },
    group: () => ({ type: 'group', p: 'Kéo đồ vật vào đúng nhóm', bins: ['Khối trụ', 'Khối cầu'], items: [['🥫 lon', 0], ['🔋 pin', 0], ['🛢️ thùng dầu', 0], ['⚽ bóng đá', 1], ['🏀 bóng rổ', 1], ['🌍 địa cầu', 1]] })
  });

  T('t-so1000', 2, 'Các số đến 1000', '🏰', {
    lesson: [
      { t: 'Trăm, chục, đơn vị', h: `${V.blocks(243)}<p><b>243</b> gồm 2 trăm, 4 chục, 3 đơn vị.<br>243 = 200 + 40 + 3</p>`, say: 'Hai trăm bốn mươi ba gồm hai trăm, bốn chục, ba đơn vị.' },
      { t: '10 trăm là 1 nghìn', h: `<p>10 đơn vị = 1 chục<br>10 chục = 1 trăm<br>10 trăm = <b>1 nghìn</b> (1000)</p>`, say: 'Mười trăm bằng một nghìn.' },
      { t: 'So sánh', h: `<p class="huge">367 &gt; 359</p><p>So <b>trăm</b>, bằng nhau thì so <b>chục</b>, rồi đến <b>đơn vị</b>.</p>`, say: 'So hàng trăm trước, rồi hàng chục, rồi hàng đơn vị.' }],
    gen: () => pick([
      () => { const n = R(101, 999), a = Math.floor(n / 100), b = Math.floor(n / 10) % 10, c = n % 10; return C(`Số gồm ${a} trăm, ${b} chục, ${c} đơn vị là:`, n, near(n, [1, 10, 100, 9])); },
      () => { const n = R(111, 599); return C('Hình vẽ biểu diễn số nào?', n, near(n, [1, 10, 100]), { v: V.blocks(n) }); },
      () => { const n = R(101, 999), m = R(0, 1) ? R(101, 999) : n + pick([-10, 10, 1, -1]), s = n > m ? '>' : n < m ? '<' : '='; return C(`Điền dấu: ${n} … ${m}`, s, ['>', '<', '='], { ex: 'So từ hàng trăm.' }); },
      () => { const n = R(101, 998); return C(`Số liền sau của ${n} là:`, n + 1, near(n + 1, [1, 10, 100])); }])(),
    typing: () => { const n = R(101, 999); return pick([{ p: `${Math.floor(n / 100) * 100} + ${n % 100}`, a: '' + n }, { p: `Liền trước của ${n}`, a: '' + (n - 1) }]); },
    pairs: () => uniq(6, () => { const n = R(1, 9) * 100 + R(1, 9) * 10 + R(1, 9); return [`${Math.floor(n / 100) * 100} + ${Math.floor(n / 10) % 10 * 10} + ${n % 10}`, '' + n]; }, x => x[1]),
    order: () => asc(101, 999)
  });

  T('t-dodai', 2, 'Đề-xi-mét, mét, km và tiền', '📏', {
    lesson: [
      { t: 'Các đơn vị đo độ dài', h: `<p class="huge">1 dm = 10 cm</p><p class="huge">1 m = 10 dm = 100 cm</p><p class="huge">1 km = 1000 m</p>`, say: 'Một đề xi mét bằng mười xăng ti mét. Một mét bằng mười đề xi mét. Một ki lô mét bằng một nghìn mét.' },
      { t: 'Chọn đơn vị cho hợp', h: `<p>✏️ Bút chì: <b>cm</b><br>🚪 Cửa lớp: <b>m</b><br>🛣️ Đường về quê: <b>km</b></p>`, say: 'Vật ngắn dùng xăng ti mét, vật dài dùng mét, đường đi xa dùng ki lô mét.' },
      { t: 'Tiền Việt Nam', h: `${V.big('💵')}<p>Sách lớp 2 giới thiệu các tờ 100 đồng, 200 đồng, 500 đồng và 1000 đồng.</p><p>500 + 500 = 1000 (đồng)</p>`, say: 'Hai tờ năm trăm đồng đổi được một tờ một nghìn đồng.' }],
    gen: () => pick([
      () => { const n = R(2, 9); const [p, a, c] = pick([[`${n} dm = … cm`, n * 10, [n * 10, n, n * 100, n + 10]], [`${n} m = … dm`, n * 10, [n * 10, n, n * 100, n + 10]], [`${n} m = … cm`, n * 100, [n * 100, n * 10, n, n + 100]], [`${n}0 cm = … dm`, n, [n, n * 10, n * 100, n + 10]], ['1 km = … m', 1000, [1000, 100, 10, 1]]]); return C(p, a, shuffle(c), { ex: '1 dm = 10 cm; 1 m = 10 dm = 100 cm.' }); },
      () => { const [e, p, a] = pick([['✏️', 'Bút chì dài khoảng 15 …', 'cm'], ['🚪', 'Cửa lớp cao khoảng 2 …', 'm'], ['🛣️', 'Từ nhà về quê dài 60 …', 'km'], ['🌳', 'Cây dừa cao khoảng 8 …', 'm'], ['📕', 'Quyển sách dài khoảng 24 …', 'cm']]); return C(p, a, ['cm', 'm', 'km'], { v: V.big(e) }); },
      () => { const [p, a, c] = pick([['500 đồng + 500 đồng = ?', '1000 đồng', ['1000 đồng', '500 đồng', '550 đồng']], ['200 đồng + 200 đồng + 100 đồng = ?', '500 đồng', ['500 đồng', '400 đồng', '300 đồng']], ['1000 đồng đổi được mấy tờ 500 đồng?', '2 tờ', ['2 tờ', '5 tờ', '10 tờ']]]); return C(p, a, shuffle(c)); }])(),
    typing: () => { const n = R(2, 9); return pick([{ p: `${n} dm = … cm`, a: n + '0' }, { p: `${n} m = … dm`, a: n + '0' }, { p: `${n} m = … cm`, a: n + '00' }, { p: `${n}0 cm = … dm`, a: '' + n }]); },
    pairs: () => [['1 dm', '10 cm'], ['1 m', '100 cm'], ['1 km', '1000 m'], ['3 dm', '30 cm'], ['5 m', '50 dm'], ['2 m', '200 cm']]
  });

  T('t-congtru1000', 2, 'Cộng, trừ trong phạm vi 1000', '🚀', {
    lesson: [
      { t: 'Đặt tính rồi tính', h: `${V.col(346, '+', 229, 575)}<p>6 + 9 = 15, viết 5 nhớ 1.<br>4 + 2 = 6, thêm 1 bằng 7.<br>3 + 2 = 5.</p>`, say: 'Tính từ phải sang trái, và nhớ một sang hàng bên cạnh.' },
      { t: 'Phép trừ', h: `${V.col(452, '−', 136, 316)}<p>12 − 6 = 6, nhớ 1.<br>3 thêm 1 là 4; 5 − 4 = 1.<br>4 − 1 = 3.</p>`, say: 'Mười hai trừ sáu bằng sáu, nhớ một. Ba thêm một bằng bốn, năm trừ bốn bằng một. Bốn trừ một bằng ba.' }],
    gen: () => { const a = R(120, 600), b = R(101, 380), r = a + b; if (R(0, 1)) return C(`Tính: ${a} + ${b} = ?`, r, shuffle([r, r + 10, r - 10, r + 100]), { v: V.col(a, '+', b), ex: `${a} + ${b} = ${r}` }); return C(`Tính: ${r} − ${b} = ?`, a, shuffle([a, a + 10, a - 10, a + 100]), { v: V.col(r, '−', b), ex: `Thử lại: ${a} + ${b} = ${r}` }); },
    typing: () => { const a = R(100, 600), b = R(11, 380); return R(0, 1) ? { p: `${a} + ${b}`, a: '' + (a + b) } : { p: `${a + b} − ${b}`, a: '' + a }; },
    pairs: eqPairs(() => { const a = R(1, 5) * 100 + R(0, 9) * 10, b = R(1, 4) * 100; return [`${a} + ${b}`, '' + (a + b)]; })
  });

  T('t-thongke', 2, 'Biểu đồ tranh, chắc chắn – có thể', '📊', {
    lesson: [
      { t: 'Đọc biểu đồ tranh', h: `${V.pict([['Lan', '🍎', 4], ['Nam', '🍎', 2], ['Mai', '🍎', 5]])}<p>Đếm số hình ở mỗi hàng. Mai có nhiều táo nhất: 5 quả.</p>`, say: 'Con đếm số hình ở mỗi hàng để so sánh.' },
      { t: 'Chắc chắn, có thể, không thể', h: `<p>Hộp chỉ có 🔴🔴🔴. Lấy một quả:</p><p><b>Chắc chắn</b> được bóng đỏ.<br><b>Không thể</b> được bóng xanh.</p><p>Hộp có 🔴🔵: <b>có thể</b> được bóng đỏ.</p>`, say: 'Chắc chắn là luôn xảy ra. Không thể là không bao giờ xảy ra. Có thể là lúc có lúc không.' }],
    gen: () => pick([
      () => { const n = K.sample(names, 3), v = shuffle([2, 3, 4, 5, 6]).slice(0, 3), e = pick(['🍎', '🐟', '⭐', '🌷']), ch = V.pict(n.map((x, i) => [x, e, v[i]])), most = R(0, 1), t = most ? Math.max(...v) : Math.min(...v); return C(`Ai có ${most ? 'nhiều' : 'ít'} ${e} nhất?`, n[v.indexOf(t)], n, { v: ch }); },
      () => { const n = K.sample(names, 2), a = R(4, 7), b = R(1, 3), e = pick(['🍎', '🐟', '⭐']); return C(`${n[0]} hơn ${n[1]} mấy ${e}?`, a - b, near(a - b, [1, 2, 3], 1), { v: V.pict([[n[0], e, a], [n[1], e, b]]), ex: `${a} − ${b} = ${a - b}` }); },
      () => { const [h, q, a] = pick([['🔴🔴🔴', 'được bóng đỏ', 'Chắc chắn'], ['🔴🔴🔴', 'được bóng xanh', 'Không thể'], ['🔴🔵🔴', 'được bóng xanh', 'Có thể'], ['🔵🔵🔵', 'được bóng xanh', 'Chắc chắn'], ['🟡🔵🔴', 'được bóng vàng', 'Có thể'], ['🟡🟡🔵', 'được bóng đỏ', 'Không thể']]); return C(`Nhắm mắt lấy 1 quả bóng: … ${q}.`, a, ['Chắc chắn', 'Có thể', 'Không thể'], { v: V.big(h) }); }])(),
    group: () => ({ type: 'group', p: 'Kéo vào đúng nhóm', bins: ['Chắc chắn', 'Có thể', 'Không thể'], items: [['Mặt Trời mọc ở phía đông', 0], ['Sau thứ Hai là thứ Ba', 0], ['Ngày mai trời mưa', 1], ['Gieo xúc xắc được mặt 6 chấm', 1], ['Con cá biết đọc sách', 2], ['Tháng 2 có 35 ngày', 2]] })
  });
})();
