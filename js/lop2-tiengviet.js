/* TIẾNG VIỆT LỚP 2 */
(function () {
  const { R, pick, shuffle, V } = K, sample = K.sample;
  const T = (id, hk, name, icon, o) => K.topic(Object.assign({ id, subj: 'tv', hk, name, icon }, o));
  const C = (p, a, c, x = {}) => Object.assign({ p, a, c: shuffle([...new Set([a, ...c])]).slice(0, 4) }, x);
  const four = (a, all) => [a, ...sample(all.filter(x => x !== a), 3)];
  const Q = (p, a, c, x) => { const o = four(a, c); return Object.assign({ p, a, c: shuffle(o) }, x); };
  const S = s => { const t = s.split(' / '); return { type: 'order', p: 'Xếp các từ thành câu đúng', toks: t }; };

  const AB = 'a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y'.split(' ');
  const NAMES = ['An', 'Bình', 'Cường', 'Dũng', 'Đào', 'Giang', 'Hà', 'Khánh', 'Lan', 'Mai', 'Nam', 'Phong', 'Quân', 'Sơn', 'Thảo', 'Uyên', 'Vân', 'Xuân', 'Yến'];
  T('v-bangchu', 1, 'Bảng chữ cái, xếp tên', '🔤', {
    lesson: [
      { t: '29 chữ cái', h: `<div class="abc">${AB.map(x => `<span>${x}</span>`).join('')}</div>`, say: 'Bảng chữ cái tiếng Việt có hai mươi chín chữ cái.' },
      { t: 'Bảy chữ cái có dấu phụ', h: `<div class="abc big">${['ă', 'â', 'đ', 'ê', 'ô', 'ơ', 'ư'].map(x => `<span>${x}</span>`).join('')}</div><p>Gõ máy tính kiểu Telex:<br><b>aw</b> → ă · <b>aa</b> → â · <b>dd</b> → đ · <b>ee</b> → ê<br><b>oo</b> → ô · <b>ow</b> → ơ · <b>uw</b> → ư</p>`, say: 'Đây là bảy chữ cái có dấu phụ. Con tập gõ bằng bàn phím nhé.' },
      { t: 'Xếp tên theo bảng chữ cái', h: `<p class="huge">An → Bình → Dũng → Lan</p><p>Nhìn <b>chữ cái đầu</b> của mỗi tên. Chữ nào đứng trước trong bảng thì tên đó đứng trước.</p>`, say: 'Con nhìn chữ cái đầu của mỗi tên để xếp.' }],
    gen: () => pick([
      () => { const i = R(1, 27); return Q(`Chữ cái đứng ngay <b>sau</b> chữ “${AB[i - 1]}” là chữ nào?`, AB[i], AB.filter(x => x !== AB[i - 1])); },
      () => { const i = R(1, 28); return Q(`Chữ cái đứng ngay <b>trước</b> chữ “${AB[i]}” là chữ nào?`, AB[i - 1], AB.filter(x => x !== AB[i])); },
      () => { const n = sample(NAMES, 4), a = n.slice().sort((x, y) => NAMES.indexOf(x) - NAMES.indexOf(y))[0]; return { p: 'Theo bảng chữ cái, tên nào đứng đầu tiên?', a, c: n }; }])(),
    typing: () => { const i = R(1, 27); return R(0, 1) ? { p: `Chữ cái ngay sau “${AB[i - 1]}”`, a: AB[i] } : { p: `Gõ chữ “${pickMark()}”`, a: last }; },
    order: () => ({ type: 'order', p: 'Xếp tên các bạn theo bảng chữ cái', toks: sample(NAMES, 5).sort((x, y) => NAMES.indexOf(x) - NAMES.indexOf(y)), sep: ', ' })
  });
  let last; function pickMark() { return last = pick(['ă', 'â', 'đ', 'ê', 'ô', 'ơ', 'ư']); }

  /* [câu có chỗ trống, đáp án, các lựa chọn, từ đầy đủ, hình] */
  const spell = list => {
    const it = list.map(x => { const [p, a, c, e] = x.split('|'); return { p, a, c: c.split('/'), e, full: p.replace('…', a) }; });
    return {
      gen: () => { const x = pick(it); return { p: `Điền vào chỗ trống: <b>${x.p}</b>`, a: x.a, c: shuffle(x.c), v: x.e ? V.big(x.e) : '', ex: `Viết đúng là “${x.full}”.`, sp: [x.p, x.a, x.c, x.e] }; },
      typing: () => { const x = pick(it); return { sp: [x.p, x.a, x.c, x.e], p: `Gõ lại cả cụm: ${x.p}`, h: `Chọn: ${x.c.join(' hay ')}`, e: x.e, a: x.full }; },
      group: () => { const b = shuffle(it).slice(0, 8), k = b.map((x, i) => i % 2 === 0); return { type: 'group', p: 'Từ nào viết đúng, từ nào viết sai?', bins: ['✅ Viết đúng', '❌ Viết sai'], items: b.map((x, i) => k[i] ? [x.full, 0] : [x.p.replace('…', pick(x.c.filter(y => y !== x.a))), 1]) }; }
    };
  };
  T('v-cgng', 1, 'Chính tả c/k, g/gh, ng/ngh', '✏️', Object.assign({
    lesson: [
      { t: 'Bí kíp i, e, ê', h: `<p class="huge">k · gh · ngh</p><p>chỉ đứng trước <b class="c1">i, e, ê</b> (và iê)</p><p>🪁 kéo · 🪑 ghế · 🎧 nghe</p>`, say: 'K, g hát, ngờ g hát chỉ đứng trước i, e, ê.' },
      { t: 'Các chữ còn lại', h: `<p class="huge">c · g · ng</p><p>đứng trước <b class="c2">a, ă, â, o, ô, ơ, u, ư</b></p><p>🐟 cá · 🐔 gà · 🌽 ngô</p>`, say: 'Cờ, gờ, ngờ đứng trước a, o, u và các chữ còn lại.' }]
  }, spell(['con …iến|k|c/k|🐜', 'con …ua|c|c/k|🦀', 'cái …ẹo|k|c/k|🍬', 'con …á|c|c/k|🐟', 'cái …éo|k|c/k|✂️', 'quả …am|c|c/k|🍊', 'cái …ính|k|c/k|👓', 'cái …ốc|c|c/k|🥤', 'que …em|k|c/k|🍦', 'con …à|g|g/gh|🐔', 'cái …ế|gh|g/gh|🪑', 'hạt …ạo|g|g/gh|🍚', 'con …ấu|g|g/gh|🐻', '…ép hình|gh|g/gh|🧩', '…i nhớ|gh|g/gh|📝', 'bắp …ô|ng|ng/ngh|🌽', 'con …ựa|ng|ng/ngh|🐴', '…e nhạc|ngh|ng/ngh|🎧', '…ôi sao|ng|ng/ngh|⭐', '…ỉ hè|ngh|ng/ngh|🏖️', 'suy …ĩ|ngh|ng/ngh|🤔', 'nghề …iệp|ngh|ng/ngh|👷'])));

  T('v-chtr', 1, 'Chính tả ch/tr, s/x, l/n', '🖍️', Object.assign({
    lesson: [
      { t: 'ch hay tr?', h: `<p>🐶 <b>ch</b>ó, 🍚 <b>ch</b>én, 🧹 <b>ch</b>ổi: đồ trong nhà, con vật quen thuộc thường viết <b>ch</b>.</p><p>🐃 <b>tr</b>âu, 🌙 <b>tr</b>ăng, 🏫 <b>tr</b>ường thì viết <b>tr</b>.</p><p>Đây là mẹo, vẫn có từ ngoại lệ. Con nhớ từng từ nhé!</p>`, say: 'Con nhớ các từ: con chó, cái chổi viết ch. Con trâu, mặt trăng, trường học viết tr.' },
      { t: 's hay x?', h: `<p>⭐ ngôi <b>s</b>ao · 🐌 ốc <b>s</b>ên · 🦁 <b>s</b>ư tử</p><p>🚲 <b>x</b>e đạp · 🥭 <b>x</b>oài · 🌵 <b>x</b>ương rồng</p>`, say: 'Ngôi sao, ốc sên, sư tử viết s. Xe đạp, quả xoài, xương rồng viết x.' },
      { t: 'l hay n?', h: `<p>🍃 <b>l</b>á · 🐷 <b>l</b>ợn · 🐫 <b>l</b>ạc đà</p><p>⛰️ <b>n</b>úi · 👒 <b>n</b>ón · 🦌 <b>n</b>ai</p>`, say: 'Lá, lợn, lạc đà viết l. Núi, nón, nai viết n.' }]
  }, spell(['con …im|ch|ch/tr|🐦', 'mặt …ăng|tr|ch/tr|🌙', 'con …âu|tr|ch/tr|🐃', 'quả …uối|ch|ch/tr|🍌', 'con …uột|ch|ch/tr|🐭', '…ường học|tr|ch/tr|🏫', 'con …ó|ch|ch/tr|🐶', 'cây …e|tr|ch/tr|🎋', 'quả …anh|ch|ch/tr|🍋', 'bức …anh|tr|ch/tr|🖼️', 'cái …ổi|ch|ch/tr|🧹', 'quả …ứng|tr|ch/tr|🥚', 'ngôi …ao|s|s/x|⭐', '…e đạp|x|s/x|🚲', 'quyển …ách|s|s/x|📕', 'quả …oài|x|s/x|🥭', 'con …óc|s|s/x|🐿️', 'màu …anh|x|s/x|💚', '…ư tử|s|s/x|🦁', '…ương rồng|x|s/x|🌵', 'ốc …ên|s|s/x|🐌', 'chiếc …á|l|l/n|🍃', 'cái …ơ|n|l/n|🎀', 'con …ợn|l|l/n|🐷', 'cái …ón|n|l/n|👒', 'ngọn …úi|n|l/n|⛰️', '…ạc đà|l|l/n|🐫', 'con …ai|n|l/n|🦌', 'lọ …ước|n|l/n|🫙'])));

  T('v-rdgi', 1, 'Chính tả r/d/gi, n/ng, hỏi/ngã', '🎯', Object.assign({
    lesson: [
      { t: 'r, d hay gi?', h: `<p>🐢 con <b>r</b>ùa · 🧺 cái <b>r</b>ổ · 🌳 <b>r</b>ừng</p><p>🍉 <b>d</b>ưa hấu · 🐐 con <b>d</b>ê · 🦇 con <b>d</b>ơi</p><p>👟 đôi <b>gi</b>ày · 🛏️ cái <b>gi</b>ường · 👩‍🏫 cô <b>gi</b>áo</p>`, say: 'Con rùa, cái rổ viết r. Dưa hấu, con dê viết d. Đôi giày, cô giáo viết gi.' },
      { t: 'Dấu hỏi hay dấu ngã?', h: `<p><b>hỏi</b>: vở, khỉ, tủ, nhỏ, nghỉ hè</p><p><b>ngã</b>: vẽ, mũ, đũa, sạch sẽ, suy nghĩ</p>`, say: 'Quyển vở, con khỉ dùng dấu hỏi. Vẽ tranh, cái mũ dùng dấu ngã.' }]
  }, spell(['con …ùa|r|r/d/gi|🐢', '…ưa hấu|d|r/d/gi|🍉', 'con …ơi|d|d/gi|🦇', '…ừng cây|r|r/d/gi|🌳', 'cô …áo|gi|r/d/gi|👩‍🏫', 'đôi …ày|gi|r/d/gi|👟', 'cái …ường|gi|r/d/gi|🛏️', 'cái …ổ|r|r/d/gi|🧺', 'cơn …ó|gi|r/d/gi|🌬️', 'con …ê|d|r/d/gi|🐐', 'con …ồng|r|r/d/gi|🐉', 'bà…  tay|n|n/ng|✋', 'cái tha…|ng|n/ng|🪜', 'chiếc vò…|ng|n/ng|💍', 'cái đà…|n|n/ng|🎸', 'con đườ…|ng|n/ng|🛣️', 'cây đè…|n|n/ng|💡', 'đôi …|đũa|đũa/đủa|🥢', 'con …|hổ|hổ/hỗ|🐯', 'cái …|mũ|mũ/mủ|🧢', 'quyển …|vở|vở/vỡ|📒', '… tranh|vẽ|vẽ/vẻ|🎨', 'cái …|tủ|tủ/tũ|🗄️', 'con …|khỉ|khỉ/khĩ|🐵', 'chim …|sẻ|sẻ/sẽ|🐦', 'sạch …|sẽ|sẽ/sẻ|✨', '… hè|nghỉ|nghỉ/nghĩ|🏖️'].map(x => x.replace('bà…  tay', 'bà… tay')))));

  const SV = ['bàn ghế', 'học sinh', 'bác sĩ', 'con mèo', 'cây bàng', 'quyển sách', 'mặt trời', 'đám mây', 'cô giáo', 'xe đạp', 'bông hoa', 'dòng sông', 'ngôi nhà'],
    HD = ['chạy', 'nhảy', 'đọc', 'viết', 'hát', 'múa', 'quét nhà', 'nấu cơm', 'bơi', 'vẽ', 'gặt lúa', 'tưới cây', 'gấp quần áo'],
    DD = ['xanh biếc', 'đỏ tươi', 'cao', 'thấp', 'hiền lành', 'chăm chỉ', 'tròn xoe', 'mềm mại', 'ngọt lịm', 'thơm ngát', 'nhanh nhẹn', 'trắng tinh', 'to lớn'],
    W3 = [['chỉ sự vật', SV], ['chỉ hoạt động', HD], ['chỉ đặc điểm', DD]];
  T('v-tuloai', 1, 'Từ chỉ sự vật, hoạt động, đặc điểm', '🏷️', {
    lesson: [
      { t: 'Từ chỉ sự vật', h: `${V.big('👩‍🏫🐱📕☀️')}<p>Gọi tên <b>người, con vật, đồ vật, cây cối, hiện tượng</b>.</p><p>cô giáo, con mèo, quyển sách, mặt trời</p>`, say: 'Từ chỉ sự vật gọi tên người, con vật, đồ vật, cây cối.' },
      { t: 'Từ chỉ hoạt động', h: `${V.big('🏃📖🧹🎤')}<p>Trả lời câu hỏi <b>“Làm gì?”</b></p><p>chạy, đọc, quét nhà, hát</p>`, say: 'Từ chỉ hoạt động trả lời câu hỏi làm gì.' },
      { t: 'Từ chỉ đặc điểm', h: `${V.big('🔴📏😊🍯')}<p>Nói về <b>màu sắc, hình dáng, tính nết, mùi vị</b>. Trả lời câu hỏi <b>“Thế nào?”</b></p><p>đỏ tươi, cao, hiền lành, ngọt lịm</p>`, say: 'Từ chỉ đặc điểm trả lời câu hỏi thế nào.' }],
    gen: () => pick([
      () => { const i = R(0, 2), o = W3.filter((_, j) => j !== i).flatMap(x => x[1]); return Q(`Từ nào là từ <b>${W3[i][0]}</b>?`, pick(W3[i][1]), o, { ex: ['Từ chỉ sự vật gọi tên người, vật.', 'Từ chỉ hoạt động trả lời: Làm gì?', 'Từ chỉ đặc điểm trả lời: Thế nào?'][i] }); },
      () => { const i = R(0, 2), j = (i + R(1, 2)) % 3, a = pick(W3[j][1]); return { p: 'Từ nào <b>không cùng nhóm</b> với các từ còn lại?', a, c: shuffle([a, ...sample(W3[i][1], 3)]), ex: `“${a}” là từ ${W3[j][0]}, các từ kia là từ ${W3[i][0]}.` }; }])(),
    group: () => ({ type: 'group', p: 'Kéo mỗi từ vào đúng nhóm', bins: ['Sự vật', 'Hoạt động', 'Đặc điểm'], items: W3.flatMap((w, i) => sample(w[1], 3).map(x => [x, i])) }),
    typing: () => { const [e, a] = pick([['🐱', 'con mèo'], ['📕', 'quyển sách'], ['🚲', 'xe đạp'], ['🌸', 'bông hoa'], ['🏠', 'ngôi nhà'], ['🏃', 'chạy'], ['🎤', 'hát'], ['🏊', 'bơi'], ['🎨', 'vẽ'], ['🧹', 'quét nhà']]); return { p: 'Gõ từ', h: a, e, a }; }
  });

  const GT = ['Mẹ em là bác sĩ.', 'Nam là học sinh lớp 2.', 'Đây là trường của em.', 'Bố tôi là công nhân.', 'Mèo Mun là bạn của bé.'],
    NH = ['Bé đang tưới cây.', 'Bà kể chuyện cho cháu nghe.', 'Đàn chim bay về tổ.', 'Bố sửa xe đạp.', 'Các bạn chơi nhảy dây.'],
    NĐ = ['Mái tóc của bà bạc trắng.', 'Bầu trời xanh trong.', 'Em bé rất đáng yêu.', 'Quả ớt cay xè.', 'Chú voi to lớn.'];
  const K3 = [['giới thiệu', GT], ['nêu hoạt động', NH], ['nêu đặc điểm', NĐ]];
  T('v-kieucau', 1, 'Câu giới thiệu, hoạt động, đặc điểm', '💬', { long: true,
    lesson: [
      { t: 'Câu giới thiệu', h: `<p class="huge">Mẹ em <b class="c1">là</b> bác sĩ.</p><p>Thường có từ <b>“là”</b>. Hỏi: Ai là gì?</p>`, say: 'Câu giới thiệu thường có từ là. Ví dụ: Mẹ em là bác sĩ.' },
      { t: 'Câu nêu hoạt động', h: `<p class="huge">Bé <b class="c2">đang tưới cây</b>.</p><p>Hỏi: Ai <b>làm gì</b>?</p>`, say: 'Câu nêu hoạt động cho biết ai làm gì. Ví dụ: Bé đang tưới cây.' },
      { t: 'Câu nêu đặc điểm', h: `<p class="huge">Bầu trời <b class="c3">xanh trong</b>.</p><p>Hỏi: Ai, cái gì <b>thế nào</b>?</p>`, say: 'Câu nêu đặc điểm cho biết ai, cái gì thế nào. Ví dụ: Bầu trời xanh trong.' }],
    gen: () => { const i = R(0, 2), s = pick(K3[i][1]); return R(0, 1) ? { p: `Câu “<b>${s}</b>” là câu gì?`, a: 'Câu ' + K3[i][0], c: K3.map(x => 'Câu ' + x[0]), ex: ['Có từ “là” để giới thiệu.', 'Trả lời câu hỏi: Làm gì?', 'Trả lời câu hỏi: Thế nào?'][i] } : { p: `Câu nào là <b>câu ${K3[i][0]}</b>?`, a: s, c: shuffle([s, ...K3.filter((_, j) => j !== i).map(x => pick(x[1]))]) }; },
    group: () => ({ type: 'group', p: 'Kéo mỗi câu vào đúng nhóm', bins: ['Giới thiệu', 'Nêu hoạt động', 'Nêu đặc điểm'], items: K3.flatMap((w, i) => sample(w[1], 2).map(x => [x, i])) }),
    order: () => S(pick(['Mẹ em / là / bác sĩ.', 'Bầu trời / hôm nay / rất đẹp.', 'Bé / đang / tưới / cây.', 'Chú mèo / có / bộ lông / trắng muốt.', 'Đàn chim / bay / về / tổ.', 'Em / rất / yêu / trường / của em.', 'Bà / kể / chuyện / cho / cháu nghe.', 'Nam / là / học sinh / lớp 2.', 'Cô giáo / dạy / chúng em / tập viết.', 'Bố / đang / sửa / xe đạp.', 'Con ong / chăm chỉ / tìm hoa / làm mật.']))
  });

  const DC = [['Hôm nay trời đẹp quá', '!'], ['Bạn tên là gì', '?'], ['Em đang làm bài tập', '.'], ['Mẹ ơi, mấy giờ rồi ạ', '?'], ['Ôi, bông hoa thơm quá', '!'], ['Bà em trồng rau trong vườn', '.'], ['Ai đã tặng bạn món quà này', '?'], ['Con mèo nằm sưởi nắng', '.'], ['Bạn giỏi quá', '!'], ['Vì sao bạn đến muộn', '?'], ['Lớp em có ba mươi bạn', '.'], ['A, mẹ đã về', '!']];
  const DN = { '.': 'Dấu chấm (.)', '?': 'Dấu chấm hỏi (?)', '!': 'Dấu chấm than (!)' };
  T('v-daucau', 1, 'Dấu chấm, hỏi, than, phẩy', '❓', { long: true,
    lesson: [
      { t: 'Ba dấu cuối câu', h: `<p><b class="huge">.</b> Câu kể: Em đi học.</p><p><b class="huge">?</b> Câu hỏi: Bạn đi đâu?</p><p><b class="huge">!</b> Câu bộc lộ cảm xúc: Đẹp quá!</p>`, say: 'Câu kể dùng dấu chấm. Câu hỏi dùng dấu chấm hỏi. Câu bộc lộ cảm xúc dùng dấu chấm than.' },
      { t: 'Dấu phẩy', h: `<p class="huge">Mẹ mua cam<b class="c1">,</b> táo và nho.</p><p>Dấu phẩy <b>ngăn cách</b> các từ cùng loại đứng cạnh nhau.</p>`, say: 'Dấu phẩy ngăn cách các từ cùng loại đứng cạnh nhau. Ví dụ: Mẹ mua cam, táo và nho.' }],
    gen: () => pick([
      () => { const [s, d] = pick(DC); return { p: `Câu này cần dấu gì ở cuối? <b>${s} …</b>`, a: DN[d], c: Object.values(DN), ex: s + d }; },
      () => { const [a, b, c] = sample(['cam', 'táo', 'nho', 'xoài', 'ổi'], 3); return C('Câu nào đặt dấu phẩy đúng?', `Mẹ mua ${a}, ${b} và ${c}.`, [`Mẹ, mua ${a} ${b} và ${c}.`, `Mẹ mua, ${a} ${b} và ${c}.`]); },
      () => C('Câu nào đặt dấu phẩy đúng?', 'Lan chăm chỉ, thật thà và tốt bụng.', ['Lan, chăm chỉ thật thà và tốt bụng.', 'Lan chăm chỉ thật, thà và tốt bụng.'])])(),
    group: () => ({ type: 'group', p: 'Mỗi câu cần dấu gì ở cuối?', bins: ['Dấu .', 'Dấu ?', 'Dấu !'], items: ['.', '?', '!'].flatMap((d, i) => sample(DC.filter(x => x[1] === d), 2).map(x => [x[0], i])) })
  });

  const TN = 'cao – thấp|béo – gầy|rộng – hẹp|dài – ngắn|nóng – lạnh|nhanh – chậm|sáng – tối|đen – trắng|vui – buồn|khóc – cười|lên – xuống|to – nhỏ|chăm chỉ – lười biếng|khoẻ – yếu|mới – cũ|đầu – cuối|ngày – đêm|trên – dưới|trong – ngoài|đóng – mở'.split('|').map(x => x.split(' – '));
  const GN = 'chăm chỉ – siêng năng|to – lớn|bố – ba|mẹ – má|xinh – đẹp|heo – lợn|quả – trái|nhanh nhẹn – lanh lẹ|vui mừng – phấn khởi|gọn gàng – ngăn nắp'.split('|').map(x => x.split(' – '));
  T('v-trainghia', 1, 'Từ trái nghĩa, từ cùng nghĩa', '🔁', {
    lesson: [
      { t: 'Từ trái nghĩa', h: `${V.big('🐘 ↔️ 🐜')}<p><b>to</b> ↔ <b>nhỏ</b> · cao ↔ thấp · nóng ↔ lạnh · chăm chỉ ↔ lười biếng</p>`, say: 'Từ trái nghĩa có nghĩa ngược nhau, ví dụ: to và nhỏ.' },
      { t: 'Từ có nghĩa giống nhau', h: `<p class="huge">siêng năng = chăm chỉ</p><p>gọn gàng = ngăn nắp · heo = lợn · quả = trái</p>`, say: 'Siêng năng và chăm chỉ có nghĩa giống nhau.' }],
    gen: () => { const no = w => [...TN, ...GN].filter(x => x.includes(w)).flat(); if (R(0, 2)) { const p = shuffle(pick(TN)); return Q(`Từ trái nghĩa với <b>“${p[0]}”</b> là từ nào?`, p[1], TN.flat().filter(x => !no(p[0]).includes(x) && !no(p[1]).includes(x)), { ex: `${p[0]} ↔ ${p[1]}` }); } const p = pick(GN); return Q(`Từ nào có nghĩa giống từ <b>“${p[0]}”</b>?`, p[1], TN.flat().filter(x => !no(p[0]).includes(x) && !no(p[1]).includes(x)), { ex: `${p[0]} = ${p[1]}` }); },
    typing: () => { const p = shuffle(pick(TN.filter(x => x[0] !== 'to' && x[0] !== 'chăm chỉ'))); return { p: `Trái nghĩa với “${p[0]}”`, h: `Từ có ${p[1].length} chữ cái, bắt đầu bằng “${p[1][0]}”`, a: p[1] }; },
    pairs: () => sample(TN, 6)
  });

  const TNG = 'Có công mài sắt,|có ngày nên kim.|sắt;Ăn quả|nhớ kẻ trồng cây.|quả;Gần mực thì đen,|gần đèn thì sáng.|đèn;Một con ngựa đau,|cả tàu bỏ cỏ.|ngựa;Lá lành|đùm lá rách.|rách;Đói cho sạch,|rách cho thơm.|thơm;Giấy rách|phải giữ lấy lề.|lề;Cây ngay|không sợ chết đứng.|đứng;Đi một ngày đàng,|học một sàng khôn.|khôn;Học thầy|không tày học bạn.|bạn;Không thầy|đố mày làm nên.|thầy;Uống nước|nhớ nguồn.|nguồn;Kiến tha lâu|cũng đầy tổ.|tổ;Chị ngã,|em nâng.|nâng;Tiên học lễ,|hậu học văn.|văn;Tốt gỗ|hơn tốt nước sơn.|gỗ;Muốn biết phải hỏi,|muốn giỏi phải học.|học'.split(';').map(x => x.split('|'));
  const SS = 'Nhanh như|sóc;Chậm như|rùa;Khoẻ như|voi;Trắng như|tuyết;Đen như|than;Hiền như|bụt;Đỏ như|son;Dữ như|cọp'.split(';').map(x => x.split('|'));
  const YN = [['Có công mài sắt, có ngày nên kim.', 'Kiên trì thì sẽ thành công'], ['Ăn quả nhớ kẻ trồng cây.', 'Biết ơn người đã giúp mình'], ['Lá lành đùm lá rách.', 'Giúp đỡ người khó khăn'], ['Gần mực thì đen, gần đèn thì sáng.', 'Chọn bạn tốt mà chơi'], ['Đi một ngày đàng, học một sàng khôn.', 'Đi nhiều thì biết nhiều'], ['Giấy rách phải giữ lấy lề.', 'Dù nghèo vẫn giữ nếp tốt']];
  T('v-tucngu', 1, 'Thành ngữ, tục ngữ', '🎋', { long: true,
    lesson: [
      { t: 'Kiên trì', h: `${V.big('🔨🪡')}<p class="huge">Có công mài sắt,<br>có ngày nên kim.</p><p>Kiên trì thì việc khó cũng thành công.</p>`, say: 'Có công mài sắt, có ngày nên kim.' },
      { t: 'Biết ơn', h: `${V.big('🍎🌳')}<p class="huge">Ăn quả<br>nhớ kẻ trồng cây.</p><p>Nhớ ơn người đã giúp mình.</p>`, say: 'Ăn quả nhớ kẻ trồng cây.' },
      { t: 'Yêu thương', h: `${V.big('🍃🤝')}<p class="huge">Lá lành<br>đùm lá rách.</p><p>Giúp đỡ người gặp khó khăn.</p>`, say: 'Lá lành đùm lá rách.' },
      { t: 'Tất cả câu cần nhớ', h: `<div class="list">${TNG.map(x => `<p>${x[0]} ${x[1]}</p>`).join('')}</div>`, say: 'Mỗi ngày con đọc to ba câu nhé.' }],
    gen: () => pick([
      () => { const x = pick(TNG); return Q(`Câu tục ngữ: <b>${x[0]} …</b>`, x[1], TNG.map(y => y[1]), { ex: `${x[0]} ${x[1]}` }); },
      () => { const x = pick(SS); return Q(`Thành ngữ: <b>${x[0]} …</b>`, x[1], SS.map(y => y[1]), { ex: x.join(' ') + '.' }); },
      () => { const x = pick(YN); return Q(`“${x[0]}” khuyên ta điều gì?`, x[1], YN.map(y => y[1])); }])(),
    typing: () => { if (!R(0, 2)) { const x = pick(SS); return { p: `${x[0]} …`, a: x[1], h: `Bắt đầu bằng “${x[1][0]}”` }; } const x = pick(TNG), s = x[0] + ' ' + x[1]; const i = s.toLowerCase().indexOf(x[2]); return { p: s.slice(0, i) + '…' + s.slice(i + x[2].length), a: x[2] }; },
    pairs: () => sample(TNG, 6).map(x => [x[0], x[1]]),
    order: () => { const x = pick(TNG.filter(y => (y[0] + ' ' + y[1]).split(' ').length <= 8)); return { type: 'order', p: 'Xếp thành câu tục ngữ', toks: (x[0] + ' ' + x[1]).split(' ') }; }
  });

  const DO = [['Con gì mào đỏ gáy vang ò ó o, gọi mọi người thức dậy?', 'Gà trống', '🐓'], ['Con gì bờm dài, bốn vó phi nhanh như gió?', 'Con ngựa', '🐎'], ['Con gì đuôi ngắn tai dài, mắt hồng, thích ăn cà rốt?', 'Con thỏ', '🐇'], ['Con gì cõng nhà trên lưng, bò đi chậm rì?', 'Ốc sên', '🐌'], ['Con gì nhỏ xíu, đi thành hàng, chăm chỉ tha mồi về tổ?', 'Con kiến', '🐜'], ['Con gì có vòi dài, chân to như cột đình?', 'Con voi', '🐘'], ['Hoa gì cánh vàng, luôn hướng về phía mặt trời?', 'Hoa hướng dương', '🌻'], ['Quả gì vỏ xanh, ruột đỏ, hạt đen, ăn mát lịm?', 'Dưa hấu', '🍉'], ['Cái gì có kim chạy vòng quanh, tích tắc nhắc em học bài?', 'Đồng hồ', '⏰'], ['Cái gì xoè ra che nắng che mưa?', 'Cái ô', '☂️'], ['Cây gì thân có nhiều đốt, măng non mọc thẳng?', 'Cây tre', '🎋'], ['Cái gì chạy trên giấy trắng, để lại chữ xinh xinh?', 'Cây bút', '🖊️'], ['Con gì chăm chỉ tìm hoa, làm ra mật ngọt?', 'Con ong', '🐝'], ['Cái gì bảy màu, hiện trên trời sau cơn mưa?', 'Cầu vồng', '🌈']];
  T('v-cau-do', 1, 'Câu đố vui', '🕵️', {
    lesson: [{ t: 'Cách giải câu đố', h: `${V.big('🕵️🔍')}<ol><li>Đọc cả câu đố.</li><li>Tìm <b>từ khoá</b>: màu gì, hình gì, làm gì?</li><li>Nghĩ xem vật nào hợp với <b>tất cả</b> từ khoá.</li></ol>`, say: 'Con tìm các từ khoá, rồi nghĩ xem vật nào hợp với tất cả từ khoá.' }],
    gen: () => { const x = pick(DO); return Q(x[0], x[1], DO.map(y => y[1]), { say: 1, ex: `${x[2]} ${x[1]}` }); },
    typing: () => { const x = pick(DO); return { p: x[0], a: x[1].toLowerCase(), h: `Bắt đầu bằng “${x[1].slice(0, 3).toLowerCase()}…”`, e: x[2] }; },
    pairs: () => sample(DO, 6).map(x => [V.big(x[2]), x[1]])
  });

  const VT = [['Gia đình', ['ông nội', 'bà ngoại', 'cô', 'chú', 'anh trai', 'em gái']], ['Trường học', ['bảng đen', 'phấn', 'thư viện', 'cô giáo', 'cặp sách', 'thước kẻ']], ['Nghề nghiệp', ['bác sĩ', 'nông dân', 'thợ xây', 'công an', 'đầu bếp', 'phi công']], ['Thời tiết', ['nắng', 'mưa rào', 'gió', 'sấm chớp', 'sương mù', 'bão']], ['Cây cối', ['rễ', 'thân', 'cành', 'lá', 'hoa', 'quả']]];
  const NG = [['bác sĩ', 'khám bệnh', '👩‍⚕️'], ['nông dân', 'trồng lúa', '👨‍🌾'], ['thợ xây', 'xây nhà', '👷'], ['đầu bếp', 'nấu ăn', '👨‍🍳'], ['phi công', 'lái máy bay', '👨‍✈️'], ['ca sĩ', 'hát', '👩‍🎤'], ['giáo viên', 'dạy học', '👩‍🏫'], ['lính cứu hoả', 'chữa cháy', '👩‍🚒']];
  T('v-vontu', 1, 'Vốn từ: gia đình, trường, nghề', '👨‍👩‍👧', {
    lesson: [
      { t: 'Gom từ theo chủ đề', h: VT.map(x => `<p><b>${x[0]}:</b> ${x[1].join(', ')}</p>`).join(''), say: 'Con gom từ theo chủ đề để dễ nhớ.' },
      { t: 'Nghề nào, việc nấy', h: `<div class="list">${NG.map(x => `<p>${x[2]} ${x[0]} – ${x[1]}</p>`).join('')}</div>`, say: 'Bác sĩ khám bệnh, nông dân trồng lúa, thợ xây xây nhà.' }],
    gen: () => pick([
      () => { const i = R(0, 4), j = (i + R(1, 4)) % 5, a = pick(VT[j][1]); return { p: `Từ nào <b>không</b> thuộc nhóm “${VT[i][0]}”?`, a, c: shuffle([a, ...sample(VT[i][1].filter(x => !VT[j][1].includes(x) && x !== 'cô giáo'), 3)]) }; },
      () => { const x = pick(NG); return Q(`Người làm nghề <b>${x[1]}</b> là ai?`, x[0], NG.map(y => y[0]), { v: V.big(x[2]) }); }])(),
    typing: () => { const x = pick(NG); return { p: `Ai ${x[1]}?`, a: x[0], e: x[2], h: `Bắt đầu bằng “${x[0].slice(0, 2)}…”` }; },
    pairs: () => sample(NG, 6).map(x => [x[2] + ' ' + x[0], x[1]]),
    group: () => { const g = sample(VT.slice(0, 4), 3); return { type: 'group', p: 'Kéo từ về đúng nhà của nó', bins: g.map(x => x[0]), items: g.flatMap((x, i) => sample(x[1].filter(y => y !== 'cô giáo' && y !== 'cô'), 3).map(y => [y, i])) }; }
  });

  T('v-loinoi', 1, 'Lời cảm ơn, xin lỗi, chúc mừng', '🙏', { long: true,
    lesson: [{ t: 'Nói lời hay', h: `<p>🎁 Được giúp đỡ, được tặng quà → <b>cảm ơn</b></p><p>🙇 Làm phiền, làm sai → <b>xin lỗi</b></p><p>🎂 Bạn có tin vui → <b>chúc mừng</b></p><p>👏 Bạn làm tốt → <b>khen ngợi</b></p><p>Nói với người lớn nhớ thêm <b>“ạ”</b>.</p>`, say: 'Được giúp thì cảm ơn. Làm sai thì xin lỗi. Bạn có tin vui thì chúc mừng. Nói với người lớn nhớ thêm ạ.' }],
    gen: () => { const [p, a, c] = pick([['Bạn cho em mượn bút. Em nói gì?', 'Cảm ơn bạn nhé!', ['Đưa đây!', 'Chúc mừng bạn!']], ['Em lỡ làm rơi sách của bạn. Em nói gì?', 'Mình xin lỗi bạn nhé!', ['Kệ bạn!', 'Bạn giỏi quá!']], ['Hôm nay là sinh nhật bạn. Em nói gì?', 'Chúc mừng sinh nhật bạn!', ['Mình xin lỗi bạn.', 'Tạm biệt bạn!']], ['Bà tặng em chiếc áo mới. Em nói gì?', 'Cháu cảm ơn bà ạ!', ['Áo này xấu thế!', 'Bà cứ để đó.']], ['Bạn vẽ bức tranh rất đẹp. Câu nào là lời khen?', 'Bạn vẽ đẹp quá!', ['Bạn vẽ gì thế?', 'Cho mình mượn bút.']], ['Bạn đạt giải Nhất. Em nói gì?', 'Chúc mừng bạn nhé!', ['Cảm ơn bạn!', 'Xin lỗi bạn!']], ['Em đến lớp muộn. Em nói gì với cô?', 'Em xin lỗi cô ạ!', ['Em chào bạn!', 'Cô chờ em nhé!']]]); return C(p, a, c, { say: 1 }); },
    group: () => ({ type: 'group', p: 'Đây là lời gì?', bins: ['Cảm ơn', 'Xin lỗi', 'Chúc mừng, khen'], items: [['Cháu cảm ơn bà ạ!', 0], ['Mình cảm ơn cậu nhiều!', 0], ['Em xin lỗi cô ạ!', 1], ['Mình lỡ tay, đừng giận nhé!', 1], ['Chúc mừng sinh nhật bạn!', 2], ['Bạn hát hay quá!', 2]] })
  });

  /* Đoạn văn tự viết */
  const DOC = [
    ['Buổi sáng, Bống dậy sớm giúp mẹ tưới rau. Những giọt nước long lanh đọng trên lá. Mẹ xoa đầu Bống và khen: “Con gái mẹ chăm quá!”. Bống cười thật tươi.', [['Buổi sáng, Bống làm gì?', 'Tưới rau giúp mẹ', ['Quét sân giúp bà', 'Đi học sớm', 'Nấu cơm']], ['Mẹ khen Bống thế nào?', 'Chăm', ['Xinh', 'Cao', 'Khoẻ']], ['Từ nào tả giọt nước?', 'long lanh', ['thật tươi', 'sớm', 'chăm']]]],
    ['Sóc Nâu nhặt được một hạt dẻ to. Thấy Thỏ Trắng đang đói, Sóc bẻ đôi hạt dẻ, chia cho bạn một nửa. Hai bạn vừa ăn vừa trò chuyện vui vẻ.', [['Sóc Nâu nhặt được gì?', 'Một hạt dẻ', ['Một củ cà rốt', 'Một quả táo', 'Một chiếc lá']], ['Vì sao Sóc chia hạt dẻ cho Thỏ?', 'Vì thấy Thỏ đang đói', ['Vì Sóc đã no', 'Vì hạt dẻ bị hỏng', 'Vì Thỏ đòi']], ['Sóc Nâu là người bạn thế nào?', 'Biết chia sẻ', ['Lười biếng', 'Nhút nhát', 'Nóng tính']]]],
    ['Mùa xuân đến, cây bàng trước sân trường nảy lộc xanh non. Mùa hè, tán bàng xoè rộng che mát cho các bạn chơi bi, nhảy dây. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng xuống.', [['Mùa xuân, cây bàng thế nào?', 'Nảy lộc xanh non', ['Rụng hết lá', 'Lá chuyển màu đỏ', 'Có nhiều quả']], ['Mùa hè, tán bàng giúp gì cho các bạn?', 'Che mát', ['Cho quả ngọt', 'Làm củi', 'Chắn gió']], ['Cây bàng được trồng ở đâu?', 'Trước sân trường', ['Bờ sông', 'Trong rừng', 'Trên núi']]]],
    ['Chủ nhật, Minh cùng bố làm một chiếc diều giấy hình con cá. Chiều đến, hai bố con ra cánh đồng thả diều. Diều no gió, bay cao vút. Minh reo lên thích thú.', [['Chiếc diều có hình gì?', 'Con cá', ['Con chim', 'Con bướm', 'Ngôi sao']], ['Minh thả diều ở đâu?', 'Trên cánh đồng', ['Trên sân thượng', 'Ở bãi biển', 'Ở sân trường']], ['Minh làm diều cùng ai?', 'Bố', ['Mẹ', 'Ông', 'Bạn']]]]
  ];
  T('v-dochieu', 1, 'Đọc hiểu đoạn văn ngắn', '📚', { long: true, games: ['quiz'],
    lesson: [{ t: 'Đọc hiểu ba bước', h: `${V.big('👀✍️✅')}<ol><li>Đọc <b>câu hỏi</b> trước để biết cần tìm gì.</li><li>Đọc đoạn văn, dừng lại ở chỗ có câu trả lời.</li><li>Chọn đáp án, rồi đọc lại để kiểm tra.</li></ol>`, say: 'Con đọc câu hỏi trước, rồi đọc đoạn văn để tìm câu trả lời, sau đó kiểm tra lại.' }],
    gen: () => { const d = pick(DOC), q = pick(d[1]); return C(q[0], q[1], q[2], { v: `<div class="read">${d[0]}</div>`, passage: d[0] }); }
  });
})();
