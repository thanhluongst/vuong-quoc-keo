/* TIẾNG ANH LỚP 2 – ôn IOE. Từ vựng: "tiếng Anh|nghĩa|hình" */
(function () {
  const { R, pick, shuffle, V } = K, sample = K.sample;
  const W = s => s.split(';').map(x => { const [en, vi, e] = x.split('|'); return { en, vi, e }; });
  const say = en => `<button class="say" data-say="${en}" data-lang="en" aria-label="Nghe từ ${en}">🔊</button>`;
  K.words = {};
  const word = (id, name, icon, list, extra = {}) => {
    const w = K.words[id] = W(list), ens = w.map(x => x.en);
    const opt = a => shuffle([a, ...sample(ens.filter(x => x !== a), 3)]);
    const chunks = []; for (let i = 0; i < w.length; i += 4) chunks.push(w.slice(i, i + 4));
    K.topic(Object.assign({ id, subj: 'ta', hk: 1, name, icon, lang: 'en',
      lesson: chunks.map((c, i) => ({ t: `Từ mới ${i + 1}`, h: `<div class="cards">${c.map(x => `<div class="wcard"><div class="bigemo">${x.e}</div><b>${x.en}</b><i>${x.vi}</i>${say(x.en)}</div>`).join('')}</div>`, sayEn: c.map(x => x.en).join('. ') })).concat(extra.lesson || []),
      gen: () => { if (extra.q && R(0, 2) === 0) return extra.q(); const x = pick(w); return pick([
        () => ({ p: 'What is it? <small>(Đây là gì?)</small>', v: V.big(x.e), a: x.en, c: opt(x.en), en: x.en, ex: `${x.en}: ${x.vi}` }),
        () => ({ p: `“<b>${x.vi}</b>” tiếng Anh là gì?`, a: x.en, c: opt(x.en), en: x.en, ex: `${x.en}: ${x.vi}` }),
        () => K.voice('en') ? { p: '🔊 Nghe và chọn từ đúng', a: x.en, c: opt(x.en), en: x.en, listen: x.en, ex: `${x.en}: ${x.vi}` } : { p: `<b>${x.en}</b> nghĩa là gì?`, a: x.vi, c: shuffle([x.vi, ...sample(w.filter(y => y !== x).map(y => y.vi), 3)]), en: x.en },
        () => { const ok = [...x.en].map((c, i) => /[a-z]/.test(c) ? i : -1).filter(i => i >= 0), i = pick(ok), a = x.en[i]; return { p: `Chữ cái còn thiếu: <b class="sp">${x.en.slice(0, i)}_${x.en.slice(i + 1)}</b>`, v: V.big(x.e), a, c: shuffle([a, ...sample([...'aeioubcdghklmnprst'].filter(y => y !== a), 3)]), en: x.en, ex: x.en }; }])(); },
      typing: () => { const x = pick(w); return { p: x.vi, e: x.e, h: `${x.en[0]}${x.en.slice(1).replace(/[a-z]/g, ' _')}`, a: x.en, en: x.en }; },
      pairs: () => sample(w, 6).map(x => [V.big(x.e), x.en]),
      order: () => { if (extra.sent && R(0, 1)) return Object.assign({ type: 'order', p: 'Xếp thành câu tiếng Anh', toks: pick(extra.sent).split(' ') }); const x = pick(w.filter(y => /^[a-z]{3,8}$/.test(y.en))); return { type: 'order', p: `Xếp chữ cái thành từ: <b>${x.vi}</b> ${x.e}`, toks: [...x.en], sep: '' }; }
    }, extra.o || {}));
  };
  const mk = rows => () => { const [p, a, c, v] = pick(rows); return { p, a, c: shuffle([a, ...c]), v: v ? V.big(v) : '' }; };

  word('e-mau', 'Màu sắc và số đếm', '🌈', 'red|màu đỏ|🔴;blue|màu xanh dương|🔵;green|màu xanh lá|🟢;yellow|màu vàng|🟡;orange|màu cam|🟠;purple|màu tím|🟣;brown|màu nâu|🟤;black|màu đen|⚫;white|màu trắng|⚪;one|số một|1️⃣;three|số ba|3️⃣;five|số năm|5️⃣;eight|số tám|8️⃣;ten|số mười|🔟;eleven|số mười một|1️⃣1️⃣;twelve|số mười hai|1️⃣2️⃣;fifteen|số mười lăm|1️⃣5️⃣;twenty|số hai mươi|2️⃣0️⃣', {
    sent: ['What number is it?', "It's number eleven.", 'What colour is it?', 'My ball is red.'],
    q: mk([['What number is it?', 'thirteen', ['three', 'thirty', 'twelve'], '1️⃣3️⃣'], ['What colour is the banana?', 'yellow', ['blue', 'purple', 'black'], '🍌'], ['ten + five = ?', 'fifteen', ['five', 'fifty', 'fourteen']], ['seven + four = ?', 'eleven', ['twelve', 'ten', 'three']], ['How many apples?', 'four', ['five', 'three', 'fourteen'], '🍎🍎🍎🍎']]) });
  word('e-convat', 'Con vật (farm, zoo)', '🦓', 'cat|con mèo|🐱;dog|con chó|🐶;cow|con bò|🐄;duck|con vịt|🦆;pig|con lợn|🐷;goat|con dê|🐐;horse|con ngựa|🐴;fox|con cáo|🦊;ox|con bò đực|🐂;zebra|con ngựa vằn|🦓;tiger|con hổ|🐯;elephant|con voi|🐘;monkey|con khỉ|🐵;rabbit|con thỏ|🐰;bird|con chim|🐦;fish|con cá|🐟', {
    sent: ['I like the zoo.', 'Do you like the zoo?', 'Is there a fox?', 'The cat is black.'],
    q: mk([['Which animal can fly?', 'bird', ['cow', 'pig', 'horse']], ['Which one is different? <small>(khác nhóm)</small>', 'table', ['cat', 'dog', 'cow']], ['Do you like the zoo?', 'Yes, I do.', ['Yes, I am.', "It's a zoo.", 'Fine, thanks.']], ['It has a long nose. What is it?', 'elephant', ['cat', 'duck', 'rabbit']]]) });
  word('e-giadinh', 'Gia đình và cơ thể', '👨‍👩‍👧‍👦', 'father|bố|👨;mother|mẹ|👩;brother|anh/em trai|👦;sister|chị/em gái|👧;grandmother|bà|👵;grandfather|ông|👴;baby|em bé|👶;eye|mắt|👁️;ear|tai|👂;nose|mũi|👃;mouth|miệng|👄;hand|bàn tay|✋;foot|bàn chân|🦶', {
    sent: ['This is my mother.', 'How old is your brother?', 'He is nineteen years old.', 'I have two hands.'],
    q: mk([['How old is your sister?', "She's twenty.", ["He's a boy.", "It's red.", 'Yes, she is.']], ['I see with my …', 'eyes', ['ears', 'hands', 'feet'], '👀'], ['This is my mother. … name is Hoa.', 'Her', ['His', 'My', 'He']], ['Which one is different? <small>(khác nhóm)</small>', 'nose', ['father', 'sister', 'mother']]]) });
  word('e-truong', 'Trường lớp', '🎒', 'book|quyển sách|📕;pencil|bút chì|✏️;pen|bút mực|🖊️;bag|cái cặp|🎒;ruler|thước kẻ|📏;school|trường học|🏫;teacher|giáo viên|👩‍🏫;chair|cái ghế|🪑;question|câu hỏi|❓;square|hình vuông|🟥;computer|máy tính|💻;clock|đồng hồ|🕒', {
    sent: ['This is my school.', 'I have a pencil.', "He's answering the question.", 'Open your book, please.'],
    q: mk([["What's he doing?", "He's answering the question.", ["It's a question.", 'Yes, he is.', 'He is nine.']], ['… is it? – It is a pen.', 'What', ['Who', 'How', 'Where'], '🖊️'], ['I have … apple.', 'an', ['a', 'two', 'am'], '🍎'], ['Which one is different? <small>(khác nhóm)</small>', 'banana', ['pen', 'ruler', 'book']]]) });
  word('e-doan', 'Đồ ăn, đồ uống', '🍕', 'pizza|bánh pizza|🍕;popcorn|bỏng ngô|🍿;pasta|mì Ý|🍝;cake|bánh ngọt|🎂;grapes|quả nho|🍇;apple|quả táo|🍎;banana|quả chuối|🍌;orange|quả cam|🍊;juice|nước ép|🧃;milk|sữa|🥛;bread|bánh mì|🍞;egg|quả trứng|🥚;rice|cơm|🍚;jam|mứt|🫙', {
    sent: ['The popcorn is yummy.', 'Pass me the jam, please.', 'I want some milk.', 'What do you want?', 'The grapes are on the table.'],
    q: mk([['What do you want?', 'I want some yogurt.', ['Yes, I do.', "I'm fine.", "It's yellow."]], ['The pizza is …', 'yummy', ['happy', 'Monday', 'seven'], '🍕'], ['Pass me the juice, …', 'please', ['yes', 'hello', 'sorry'], '🧃'], ['Where are the grapes?', "They're on the table.", ['They are yummy.', 'Yes, they are.', "It's a grape."], '🍇']]) });
  word('e-quanao', 'Quần áo, đồ chơi', '👕', 'shirt|áo sơ mi|👔;shorts|quần đùi|🩳;shoes|đôi giày|👟;hat|cái mũ|👒;dress|váy liền|👗;socks|đôi tất|🧦;ball|quả bóng|⚽;kite|con diều|🪁;bike|xe đạp|🚲;doll|búp bê|🪆;robot|người máy|🤖;teddy bear|gấu bông|🧸', {
    sent: ['Where are the shoes?', 'Is she flying a kite?', 'I like my bike.', 'The hat is blue.'],
    q: mk([['Where are the shoes?', 'Over there.', ['Yes, they are.', "It's a shoe.", 'Thank you.'], '👟'], ['She is … a kite.', 'flying', ['eating', 'reading', 'fly'], '🪁'], ['Is she riding a bike?', 'Yes, she is.', ['Yes, he is.', 'Yes, she does.', "It's a bike."], '🚲'], ['The shoes … red.', 'are', ['is', 'am', 'a'], '👟']]) });
  word('e-noichon', 'Thiên nhiên, nơi chốn', '🏖️', 'sun|mặt trời|☀️;moon|mặt trăng|🌙;star|ngôi sao|⭐;sea|biển|🌊;river|dòng sông|🏞️;rainbow|cầu vồng|🌈;tree|cái cây|🌳;flower|bông hoa|🌸;house|ngôi nhà|🏠;tent|cái lều|⛺;van|xe tải nhỏ|🚐;boat|con thuyền|⛵', {
    sent: ["Let's look at the sea!", 'What can you see?', 'I can see a rainbow.', 'Is he near the tent?', 'Can you draw a van?'],
    q: mk([['What can you see?', 'I can see a rainbow.', ['Yes, I can.', 'I am seven.', 'No, thanks.'], '🌈'], ['Can you draw a van?', 'Yes, I can.', ['Yes, I am.', "It's a van.", 'I see a van.'], '🚐'], ["Let's look … the sea!", 'at', ['in', 'on', 'under'], '🌊'], ['We see the moon at …', 'night', ['noon', 'morning', 'school'], '🌙']]) });
  const SEN = ['My name is Nam.', 'How are you today?', "I'm fine, thank you.", 'How old are you?', 'I am seven years old.', 'What is your name?', 'I like ice cream.', 'She is my sister.', 'They are playing football.', 'I can ride a bike.', 'This is my new bag.', 'Where is the cat?', 'It is under the table.'];
  K.topic({ id: 'e-mau-cau', subj: 'ta', hk: 1, name: 'Mẫu câu hỏi – đáp', icon: '🗨️', lang: 'en', long: true,
    lesson: [
      { t: 'Chào hỏi', h: `<p class="huge">How are you?</p><p>– I'm fine, thank you.</p><p class="huge">What's your name?</p><p>– My name is Nam.</p><p class="huge">How old are you?</p><p>– I'm seven years old.</p>`, sayEn: "How are you? I'm fine, thank you. What's your name? My name is Nam. How old are you? I'm seven years old." },
      { t: 'am, is hay are?', h: `<p>I <b class="c1">am</b> · I'm</p><p>He, She, It <b class="c2">is</b></p><p>You, We, They <b class="c3">are</b></p>`, sayEn: 'I am. He is. She is. It is. You are. We are. They are.' },
      { t: 'in, on, under', h: `<p>📦🐱 <b>in</b>: ở trong · <b>on</b>: ở trên · <b>under</b>: ở dưới</p><p class="huge">The cat is under the table.</p>`, sayEn: 'In. On. Under. The cat is under the table.' },
      { t: 'a hay an?', h: `<p><b>an</b> trước âm <b>a, e, i, o, u</b>: an apple, an egg, an orange</p><p><b>a</b> trước các âm còn lại: a cat, a book</p>`, sayEn: 'An apple. An egg. An orange. A cat. A book.' }],
    gen: mk([['How are you?', "I'm fine, thank you.", ["I'm seven.", 'My name is Lan.', 'Goodbye.']], ["What's your name?", 'My name is Lan.', ["I'm fine.", "It's a cat.", 'Yes, I am.']], ['How old are you?', "I'm seven years old.", ["I'm fine.", "It's old.", 'Yes, please.']], ['She … my sister.', 'is', ['am', 'are', 'be']], ['They … happy.', 'are', ['is', 'am', 'a']], ['I … a student.', 'am', ['is', 'are', 'be']], ['The ball is … the box. <small>(ở trong)</small>', 'in', ['on', 'under', 'at']], ['The cat is … the table. <small>(ở dưới)</small>', 'under', ['on', 'in', 'at']], ['This is … egg.', 'an', ['a', 'two', 'am'], '🥚'], ['This is … dog.', 'a', ['an', 'two', 'are'], '🐶'], ['I can … a bike.', 'ride', ['eat', 'read', 'sing'], '🚲'], ['Good … ! I go to bed.', 'night', ['morning', 'hello', 'afternoon'], '🌙'], ['Thank you! – …', "You're welcome.", ['Good night.', "I'm sorry.", 'How are you?']]]),
    order: () => ({ type: 'order', p: 'Xếp thành câu tiếng Anh', toks: pick(SEN).split(' ') }),
    pairs: () => [['How are you?', "I'm fine."], ["What's your name?", "I'm Nam."], ['How old are you?', "I'm seven."], ['Thank you!', "You're welcome."], ['Can you swim?', 'Yes, I can.'], ['Is it a cat?', 'Yes, it is.']],
    typing: () => { const [p, a] = pick([['I … a student.', 'am'], ['She … my sister.', 'is'], ['They … happy.', 'are'], ['… are you? – I\'m fine.', 'how'], ['… is your name?', 'what'], ['This is … apple.', 'an'], ['I can ride … bike.', 'a'], ['How … are you? – I\'m seven.', 'old'], ['My … is Nam.', 'name'], ['Thank …!', 'you']]); return { p, a, h: `${a.length} chữ cái`, en: p.replace('…', a) }; }
  });
})();
