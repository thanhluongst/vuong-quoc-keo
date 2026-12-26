/* Phim hoạt hình bài giảng và lời giải từng bước. Mỗi cảnh: { s: lời giảng, d: hình } */
(function () {
  const { V, esc, S, el } = K, dg = (n, c) => Math.floor(n / 10 ** c) % 10, NC = ['hàng đơn vị', 'hàng chục', 'hàng trăm', 'hàng nghìn'];
  const big = h => `<div class="huge">${h}</div>`, two = (a, b) => `<div class="side">${a}${b}</div>`;
  const plates = (e, n, k, cls = '') => `<div class="arr ${cls}">${Array.from({ length: n }, (_, i) => `<div class="plate" style="--d:${i * .35}s">${`<span>${e}</span>`.repeat(k)}</div>`).join('')}</div>`;
  const F = K.F = {
    cong20: (x, y) => { const a = Math.max(x, y), b = Math.min(x, y), d = 10 - a, r = b - d, R = V.rep10; return [
      { s: `Tính ${x} + ${y}. Có ${a} viên kẹo đỏ và ${b} viên kẹo xanh.`, d: `<div class="frames">${V.frame(R('r', a))}${V.frame(R('g', b))}</div>` + big(`${x} + ${y} = ?`) },
      { s: `${a} cần thêm ${d} nữa là tròn 10. Mình tách ${b} thành ${d} và ${r}.`, d: `<div class="frames">${V.frame(R('r', a))}${V.frame(R('g', b))}</div>` + big(`${b} = <span class="c1">${d}</span> + <span class="c3">${r}</span>`) },
      { s: `Đưa ${d} viên xanh sang cho đủ 10.`, d: `<div class="frames">${V.frame([...R('r', a), ...R('g', d)], { full: 1, pop: i => i >= a })}${V.frame(R('g', r))}</div>` + big(`${a} + ${d} = 10`), f: 'pop' },
      { s: `10 thêm ${r} bằng ${a + b}. Vậy ${x} + ${y} = ${a + b}.`, d: `<div class="frames">${V.frame([...R('r', a), ...R('g', d)], { full: 1 })}${V.frame(R('g', r))}</div>` + big(`10 + ${r} = <span class="c1">${a + b}</span>`), f: 'coin' }]; },
    tru20: (a, b) => { const u = a - 10, r = b - u, c = a - b, R = V.rep10; return [
      { s: `Tính ${a} − ${b}. Có ${a} viên kẹo: 10 viên và ${u} viên lẻ.`, d: `<div class="frames">${V.frame(R('r', 10), { full: 1 })}${V.frame(R('g', u))}</div>` + big(`${a} − ${b} = ?`) },
      { s: `Bớt ${u} viên lẻ trước để về 10. Tách ${b} thành ${u} và ${r}.`, d: `<div class="frames">${V.frame(R('r', 10), { full: 1 })}${V.frame(R('x', u))}</div>` + big(`${a} − ${u} = 10`), f: 'drop' },
      { s: `Còn phải bớt ${r} viên nữa. 10 − ${r} = ${c}.`, d: `<div class="frames">${V.frame([...R('r', c), ...R('x', r)])}${V.frame(R('x', u))}</div>` + big(`10 − ${r} = <span class="c1">${c}</span>`), f: 'drop' },
      { s: `Vậy ${a} − ${b} = ${c}. Thử lại: ${c} + ${b} = ${a}. Đúng rồi!`, d: big(`${a} − ${b} = <span class="c1">${c}</span>`) + `<p>Thử lại: ${c} + ${b} = ${a} ✅</p>`, f: 'coin' }]; },
    cong: (a, b) => { const n = Math.max(String(a).length, String(b).length), out = [{ s: 'Đặt tính thẳng cột. Tính từ phải sang trái, bắt đầu từ hàng đơn vị.', d: V.cot(a, '+', b, { show: 0, hi: 0 }) }]; let k = 0; const cr = []; let nho = false;
      for (let c = 0; c < n; c++) { const x = dg(a, c), y = dg(b, c), t = x + y + k, hasB = c < String(b).length, hasA = c < String(a).length; let s = hasA && hasB ? `${x} + ${y} = ${x + y}` + (k ? `, thêm 1 nhớ bằng ${t}` : '') : `${hasA ? x : y}` + (k ? ` thêm 1 nhớ bằng ${t}` : ' hạ xuống'); const last = c === n - 1; const pre = cr.slice();
        if (t > 9 && !last) { out.push({ s: `${NC[c][0].toUpperCase() + NC[c].slice(1)}: ${s}.`, d: two(V.cot(a, '+', b, { show: c, carry: pre, hi: c, ask: c }), c === 0 ? V.ten(x, y) : ''), f: 'pick' }); cr.push(c + 1); out.push({ s: `Viết ${t % 10}, nhớ 1 sang ${NC[c + 1]}.`, d: two(V.cot(a, '+', b, { show: c + 1, carry: cr.slice(), hi: c + 1 }), c === 0 ? V.ten(x, y) + '<p>Đủ 10 thì gom thành 1 chục!</p>' : ''), f: 'whee' }); k = 1; nho = true; }
        else { out.push({ s: `${NC[c][0].toUpperCase() + NC[c].slice(1)}: ${s}. Viết ${t}.`, d: V.cot(a, '+', b, { show: c + (t > 9 ? 2 : 1), carry: pre, hi: c }), f: 'pick' }); k = 0; } }
      out.push({ s: `Vậy ${a} + ${b} = ${a + b}.` + (nho ? ' Đừng quên cộng thêm số 1 đã nhớ nhé!' : ''), d: V.cot(a, '+', b, { carry: cr }) + big(`${a} + ${b} = <span class="c1">${a + b}</span>`), f: 'coin' }); return out; },
    tru: (a, b) => { const n = String(a).length, r = a - b, L = String(r).length, out = [{ s: 'Đặt tính thẳng cột. Tính từ phải sang trái, bắt đầu từ hàng đơn vị.', d: V.cot(a, '−', b, { show: 0, hi: 0 }) }]; let k = 0, nho = false; const cr = [];
      for (let c = 0; c < n; c++) { const x = dg(a, c), y = dg(b, c), has = c < String(b).length, t = y + k, pre = has ? (k ? `${y} thêm 1 nhớ bằng ${t}. ` : '') : '', N = NC[c][0].toUpperCase() + NC[c].slice(1), show = Math.min(c + 1, L);
        if (x < t) { out.push({ s: `${N}: ${pre}${x} không trừ được ${t}. Mượn 1 chục, lấy ${x + 10} − ${t} = ${x + 10 - t}.`.replace('Mượn 1 chục', c ? 'Mượn 10' : 'Mượn 1 chục'), d: two(V.cot(a, '−', b, { show: c, carry: cr.slice(), hi: c, ask: c }), c === 0 ? (() => { const q = [...V.rep10('r', x + 10 - t), ...V.rep10('x', t)]; return `<div class="frames">${V.frame(q.slice(0, 10))}${q.length > 10 ? V.frame(q.slice(10)) : ''}</div>`; })() : ''), f: 'drop' }); cr.push(c + 1); out.push({ s: `Viết ${x + 10 - t}, nhớ 1 sang ${NC[c + 1]}.`, d: V.cot(a, '−', b, { show, carry: cr.slice(), hi: c + 1 }), f: 'whee' }); k = 1; nho = true; }
        else { const s = !has && !k ? `hạ ${x} xuống` : `${pre}${x} − ${t} = ${x - t}`; out.push({ s: `${N}: ${s}. ` + (c >= L ? 'Số 0 đứng đầu không cần viết.' : `Viết ${x - t}.`), d: V.cot(a, '−', b, { show, carry: cr.slice(), hi: c }), f: 'pick' }); k = 0; } }
      out.push({ s: `Vậy ${a} − ${b} = ${r}. Thử lại: ${r} + ${b} = ${a}.`, d: V.cot(a, '−', b, { carry: cr }) + big(`${a} − ${b} = <span class="c1">${r}</span>`), f: 'coin' }); return out; },
    chuvi: (w, h) => [
      { s: `Đây là hình chữ nhật có chiều dài ${w} cm, chiều rộng ${h} cm.`, d: V.rect(w, h, { blank: 1, side: 2 }) },
      { s: 'Chu vi là đường bao quanh bên ngoài. Bạn kiến bò đúng một vòng theo mép hình.', d: V.rect(w, h, { blank: 1, edge: 1 }), f: 'whee', min: 4600 },
      { s: `Kiến đi qua 4 cạnh. Cộng cả 4 cạnh lại: ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} cm.`, d: V.rect(w, h, { blank: 1, side: 4 }) + big(`${w} + ${h} + ${w} + ${h} = <span class="c1">${2 * (w + h)} cm</span>`) },
      { s: 'Vậy chu vi là độ dài một vòng quanh hình, giống như hàng rào quanh khu vườn.', d: V.big('🏡') + big('Chu vi = <span class="c1">một vòng bên ngoài</span>'), f: 'coin' }],
    dientich: (w, h) => [
      { s: 'Diện tích là phần nằm bên trong hình. Mình lát kín hình bằng các ô vuông nhỏ.', d: V.rect(w, h, { area: 1 }), f: 'whee' },
      { s: `Đếm lần lượt từng hàng. Mỗi hàng có ${w} ô, có ${h} hàng.`, d: V.rect(w, h, { area: 1, num: 1 }), min: 3500 },
      { s: `${Array(h).fill(w).join(' + ')} = ${w * h}. Có tất cả ${w * h} ô vuông nhỏ.`, d: V.rect(w, h, { tile: 1, num: 1 }) + big(`${Array(h).fill(w).join(' + ')} = <span class="c1">${w * h} ô</span>`) },
      { s: 'Vậy diện tích là phần bên trong, giống như gạch lát kín nền nhà.', d: V.big('🧱') + big('Diện tích = <span class="c3">phần bên trong</span>'), f: 'coin' }],
    phanbiet: (w, h) => [
      { s: 'Chu vi là đi vòng quanh bên ngoài.', d: V.rect(w, h, { blank: 1, edge: 1 }) + big('<span class="c1">Chu vi: vòng quanh</span>'), min: 4600 },
      { s: 'Diện tích là tô kín phần bên trong.', d: V.rect(w, h, { area: 1 }) + big('<span class="c3">Diện tích: bên trong</span>'), min: 3500 },
      { s: 'Con lấy ngón tay vẽ một vòng quanh quyển vở, đó là chu vi. Lấy bàn tay xoa kín mặt vở, đó là diện tích.', d: V.big('👆📒') + '<p>Vẽ một vòng quanh mép vở: <b class="c1">chu vi</b></p>' + V.big('✋📒') + '<p>Xoa kín mặt vở: <b class="c3">diện tích</b></p>', f: 'coin' }],
    timx: (k, a, b) => { const v = K.valx(k, a, b), q = K.eqx(k, a, b), e = q.replace('x', '<span class="xx">x</span>'), P = [[b, 'x', a], ['x', a, b], [a, 'x', b], [b, a, 'x']][k], calc = k === 1 ? `${b} + ${a}` : k === 2 ? `${a} − ${b}` : `${b} − ${a}`; return [
      { s: `Đề bài: ${q}. x là số bí mật trốn trong hộp quà.`, d: V.big('🎁') + big(e) },
      { s: k === 1 ? `Ban đầu có x, bớt ${a} thì còn ${b}. Vậy x là tất cả, gồm hai phần ${a} và ${b}.` : k === 2 ? `Có tất cả ${a}, bớt x thì còn ${b}. Vậy x là một phần của ${a}.` : `x và ${a} gộp lại được ${b}. Vậy x là một phần của ${b}.`, d: big(e) + V.whole(...P), f: 'pop' },
      { s: k === 1 ? `Tìm số bị trừ thì lấy hiệu cộng số trừ: ${calc} = ${v}.` : k === 2 ? `Tìm số trừ thì lấy số bị trừ, trừ đi hiệu: ${calc} = ${v}.` : `Tìm số hạng thì lấy tổng trừ số hạng kia: ${calc} = ${v}.`, d: V.whole(...P, { v }) + big(`x = ${calc} = <span class="c1">${v}</span>`), f: 'pick' },
      { s: `Thử lại: ${q.replace('x', v)}. Đúng rồi, x bằng ${v}!`, d: big(`✅ ${q.replace('x', `<span class="c1">${v}</span>`)}`) + big(`x = <span class="c1">${v}</span>`), f: 'coin' }]; },
    nhan: (a, b) => a * b > 30 ? [
      { s: `${a} × ${b} nghĩa là ${a} được lấy ${b} lần. Hình có ${b} hàng, mỗi hàng ${a} ô.`, d: V.rect(a, b, { tile: 1 }) + big(`${a} × ${b} = ?`) },
      { s: `Đếm thêm ${a}: ${Array.from({ length: b }, (_, i) => a * (i + 1)).join(', ')}.`, d: `<div class="hops">${Array.from({ length: b }, (_, i) => `<span class="popin" style="--d:${i * .4}s"><small>× ${i + 1}</small>${a * (i + 1)}</span>`).join('')}</div>`, f: 'pop' },
      { s: `Mẹo: ${K.BCC_TIP[a] || `${a} × ${b} = ${b} × ${a}.`}`, d: `<p class="mid">💡 ${K.BCC_TIP[a] || ''}</p>` + big(`${a} × ${b} = <span class="c1">${a * b}</span>`) },
      { s: `Vậy ${a} × ${b} = ${a * b}. Con đọc lại 3 lần nhé!`, d: big(`${a} × ${b} = <span class="c1">${a * b}</span>`), f: 'coin' }] : [
      { s: `${a} × ${b} nghĩa là ${a} được lấy ${b} lần.`, d: plates('🍪', 1, a) + big(`${a} × ${b} = ?`) },
      { s: `Đếm thêm ${a}: ${Array.from({ length: b }, (_, i) => a * (i + 1)).join(', ')}.`, d: `<div class="arr">${Array.from({ length: b }, (_, i) => `<div class="plate popin col" style="--d:${i * .45}s"><span>${'🍪'.repeat(a)}</span><b>${a * (i + 1)}</b></div>`).join('')}</div>`, f: 'pop' },
      { s: `Vậy ${a} × ${b} = ${a * b}.`, d: big(`${Array(b).fill(a).join(' + ')} = ${a * b}`) + big(`${a} × ${b} = <span class="c1">${a * b}</span>`), f: 'coin' }],
    chia: (n, k) => { const q = n / k; if (n > 20) return [{ s: `${n} : ${k} hỏi: ${k} nhân mấy thì bằng ${n}?`, d: big(`${n} : ${k} = ?`) + big(`${k} × ? = ${n}`) }, { s: `Đếm thêm ${k} cho tới ${n}: ${Array.from({ length: q }, (_, i) => k * (i + 1)).join(', ')}. Đếm được ${q} lần.`, d: `<div class="hops">${Array.from({ length: q }, (_, i) => `<span class="popin" style="--d:${i * .4}s"><small>lần ${i + 1}</small>${k * (i + 1)}</span>`).join('')}</div>`, f: 'pop' }, { s: `Vì ${k} × ${q} = ${n} nên ${n} : ${k} = ${q}.`, d: big(`${k} × ${q} = ${n}`) + big(`${n} : ${k} = <span class="c1">${q}</span>`), f: 'coin' }]; return [
      { s: `Có ${n} viên kẹo, chia đều cho ${k} bạn.`, d: V.rep('🍬', n) + big(`${n} : ${k} = ?`) },
      { s: 'Lần lượt chia cho mỗi bạn một viên, cho đến khi hết kẹo.', d: `<div class="arr">${Array.from({ length: k }, (_, i) => `<div class="plate col"><b>🧒</b><span>${Array.from({ length: q }, (_, j) => `<i class="popin" style="--d:${(j * k + i) * .16}s">🍬</i>`).join('')}</span></div>`).join('')}</div>`, f: 'pop', min: n * 160 + 900 },
      { s: `Mỗi bạn được ${q} viên. Vì ${k} × ${q} = ${n} nên ${n} : ${k} = ${q}.`, d: big(`${k} × ${q} = ${n}`) + big(`${n} : ${k} = <span class="c1">${q}</span>`), f: 'coin' }]; },
    gio: (h, m) => [
      { s: `Nhìn kim ngắn màu tím trước. Kim ngắn chỉ giờ${m ? ', nó vừa đi qua số ' + h : ', nó chỉ đúng số ' + h}.`, d: V.clock(h, m, { on: 1 }) + big(`<span>${h} giờ</span>`) },
      { s: m ? `Nhìn kim dài màu xanh. Kim dài chỉ số ${m / 5}. Đếm thêm 5: ${Array.from({ length: m / 5 }, (_, i) => 5 * (i + 1)).join(', ')} phút.` : 'Nhìn kim dài màu xanh. Kim dài chỉ số 12, tức là giờ đúng.', d: V.clock(h, m, { on: 2 }) + big(`<span class="c2">${m} phút</span>`) },
      { s: `Đồng hồ chỉ ${h} giờ${m ? ` ${m} phút` : ''}.`, d: V.clock(h, m) + big(`${h} giờ${m ? ` <span class="c2">${m} phút</span>` : ''}`), f: 'coin' }],
    so: n => { const p = [dg(n, 2), dg(n, 1), dg(n, 0)], N = ['trăm', 'chục', 'đơn vị'], out = []; p.forEach((k, i) => { if (k) out.push({ s: [`Có ${k} tấm lớn, mỗi tấm 100 khối. Được ${k} trăm.`, `Có ${k} thanh dài, mỗi thanh 10 khối. Được ${k} chục, là ${k * 10}.`, `Có ${k} khối lẻ. Được ${k} đơn vị.`][i], d: V.blocks(n, { on: i, lab: 1 }), f: 'pop' }); }); out.push({ s: `Gộp lại được số ${n}.`, d: V.blocks(n, { lab: 1 }) + big(p.map((k, i) => k ? k * [100, 10, 1][i] : 0).filter(Boolean).join(' + ') + ` = <span class="c1">${n}</span>`), f: 'coin' }); return out; },
    lien: (n, d) => [
      { s: d > 0 ? 'Số liền sau đứng ngay bên phải. Muốn tìm, mình thêm 1.' : 'Số liền trước đứng ngay bên trái. Muốn tìm, mình bớt 1.', d: V.line(n - 3, n + 3, 1, n) },
      { s: `${n} ${d > 0 ? '+' : '−'} 1 = ${n + d}. Số liền ${d > 0 ? 'sau' : 'trước'} của ${n} là ${n + d}.`, d: V.line(n - 3, n + 3, 1, n, [n, n + d]) + big(`${n} ${d > 0 ? '+' : '−'} 1 = <span class="c1">${n + d}</span>`), f: 'whee' }],
    sosanh: (n, m) => { const A = String(n), B = String(m), sg = n > m ? '>' : n < m ? '<' : '=', out = [], row = i => `<div class="cmp">${[A, B].map(v => `<div>${[...v].map((c, j) => `<span class="${j === i ? 'hi' : j < i ? 'eq' : ''}">${c}</span>`).join('')}</div>`).join('<b>…</b>')}</div>`;
      if (A.length !== B.length) out.push({ s: `${n > m ? n : m} có nhiều chữ số hơn nên lớn hơn.`, d: row(-1) }); else for (let i = 0; i < A.length; i++) { const N = NC[A.length - 1 - i]; if (A[i] === B[i]) out.push({ s: `So ${N}: ${A[i]} bằng ${B[i]}, ${i < A.length - 1 ? 'mình so tiếp hàng sau' : 'tất cả đều bằng nhau'}.`, d: row(i) }); else { out.push({ s: `So ${N}: ${A[i]} ${A[i] > B[i] ? 'lớn hơn' : 'bé hơn'} ${B[i]}.`, d: row(i), f: 'pick' }); break; } }
      out.push({ s: `Vậy ${n} ${sg} ${m}. Miệng cá sấu luôn há về phía số lớn!`, d: V.big('🐊') + big(`${n} <span class="c1">${esc(sg)}</span> ${m}`), f: 'coin' }); return out; },
    loivan: (k, a, b, u, x, y) => { const r = k % 2 ? a - b : a + b, op = k % 2 ? '−' : '+', T = [`${x} có ${a} ${u}, được thêm ${b} ${u}.`, `${x} có ${a} ${u}, bớt đi ${b} ${u}.`, `${y} có nhiều hơn ${x} ${b} ${u}.`, `${y} có ít hơn ${x} ${b} ${u}.`][k]; return [
      { s: `Đề bài cho biết: ${x} có ${a} ${u}.`, d: V.bar(k, a, b, u, x, y, 0) }, { s: T, d: V.bar(k, a, b, u, x, y, 1), f: 'pop' },
      { s: `Mình cần tìm phần có dấu hỏi. ${k % 2 ? 'Phần này ngắn đi nên làm phép trừ.' : 'Phần này dài ra nên làm phép cộng.'}`, d: V.bar(k, a, b, u, x, y, 2) },
      { s: `${a} ${op} ${b} = ${r}. Đáp số: ${r} ${u}.`, d: V.bar(k, a, b, u, x, y, 3) + big(`${a} ${op} ${b} = <span class="c1">${r}</span>`), f: 'coin' }]; },
    gapkhuc: (a, b, c) => [
      { s: 'Đường gấp khúc gồm nhiều đoạn thẳng nối nhau: AB, BC và CD.', d: V.shape('gapkhuc') }, { s: `Độ dài đường gấp khúc là cộng tất cả các đoạn: ${a} + ${b} + ${c}.`, d: V.shape('gapkhuc') + big(`<span class="c1">${a}</span> + <span class="c2">${b}</span> + <span class="c3">${c}</span>`) },
      { s: `${a} + ${b} = ${a + b}, rồi ${a + b} + ${c} = ${a + b + c}. Được ${a + b + c} cm.`, d: big(`${a} + ${b} + ${c} = <span class="c1">${a + b + c} cm</span>`), f: 'coin' }],
    ten: (a, op, b, c) => { const N = { '+': ['Số hạng', 'Số hạng', 'Tổng'], '−': ['Số bị trừ', 'Số trừ', 'Hiệu'], '×': ['Thừa số', 'Thừa số', 'Tích'], ':': ['Số bị chia', 'Số chia', 'Thương'] }[op], f = i => `<div class="nm">${[a, b, c].map((v, j) => `${j ? `<i>${j === 1 ? op : '='}</i>` : ''}<div class="${i === j || i > 2 ? 'on' : ''}"><b class="c${j + 1}">${v}</b><small>${i >= j ? N[j] : '&nbsp;'}</small></div>`).join('')}</div>`; return [{ s: `Số đứng đầu tiên, ${a}, gọi là ${N[0].toLowerCase()}.`, d: f(0) }, { s: `Số đứng sau dấu ${{ '+': 'cộng', '−': 'trừ', '×': 'nhân', ':': 'chia' }[op]}, ${b}, gọi là ${N[1].toLowerCase()}.`, d: f(1) }, { s: `Kết quả, ${c}, gọi là ${N[2].toLowerCase()}.`, d: f(2) }, { s: `Mình đọc lại: ${N[0].toLowerCase()}, ${N[1].toLowerCase()}, ${N[2].toLowerCase()}.`, d: f(3), f: 'coin' }]; },
    chinhta: (p, a, c, e) => { const full = p.replace('…', a), nx = (p.split('…')[1] || '')[0] || '', grp = c.slice().sort().join('/'), rule = /^(c\/k|g\/gh|ng\/ngh)$/.test(grp), soft = /[ieêéèẻẽẹíìỉĩịếềểễệ]/.test(nx), w = c.filter(x => x !== a), pc = e ? V.big(e) : '', show = h => pc + big(h), mk = `<span class="c1">${a}</span>`;
      return [{ s: `Mình nhìn hình và đọc to: ${full}.`, d: show(p.replace('…', '<span class="c1">?</span>')), say: full }, rule ? { s: `Sau chỗ trống là chữ “${nx}”. ${soft ? 'Đứng trước i, e, ê thì viết k, gh, ngh.' : 'Không phải i, e, ê thì viết c, g, ng.'}`, d: big(soft ? '<span class="c1">k · gh · ngh</span> + i, e, ê' : '<span class="c1">c · g · ng</span> + a, o, ô, u, ư…') } : { s: a.length > 2 ? 'Mình đọc chậm, nghe kĩ dấu hỏi hay dấu ngã, rồi nhớ mặt chữ.' : 'Cặp chữ này không có luật chung, nên mình nhớ bằng hình ảnh và đọc to 3 lần.', d: show(p.replace('…', mk)) }, { s: `Viết đúng là ${full}.`, d: pc + `<div class="huge"><span class="yes">✅ ${p.replace('…', mk)}</span></div>` + w.map(x => `<p class="nope">❌ <s>${p.replace('…', x)}</s></p>`).join(''), f: 'coin' }]; }
  };

  const TIPS = { 'v-bangchu': 'Mẹo: đọc nhẩm bảng chữ cái từ chữ đứng trước nó.', 'v-tuloai': 'Mẹo: gọi tên là sự vật. Hỏi “làm gì?” là hoạt động. Hỏi “thế nào?” là đặc điểm.', 'v-kieucau': 'Mẹo: có chữ “là” để giới thiệu. Đang làm gì là câu hoạt động. Trông thế nào là câu đặc điểm.', 'v-daucau': 'Mẹo: đọc to câu lên. Giọng hỏi thì dùng dấu hỏi. Reo lên thì dùng dấu chấm than. Kể chuyện thì dùng dấu chấm.', 'v-trainghia': 'Mẹo: tưởng tượng hai hình ngược nhau, như voi to và kiến nhỏ.', 'v-tucngu': 'Mẹo: đọc to cả câu 3 lần theo nhịp vỗ tay.', 'v-cau-do': 'Mẹo: tìm từ khoá về màu sắc, hình dáng, việc làm.', 'v-vontu': 'Mẹo: hỏi “các từ này cùng nói về cái gì?”.', 'v-loinoi': 'Mẹo: được giúp thì cảm ơn, làm sai thì xin lỗi, bạn vui thì chúc mừng.', 'v-dochieu': 'Mẹo: quay lại đoạn văn, tìm câu có từ giống câu hỏi.', 't-gio': 'Nhớ: 1 ngày 24 giờ, 1 giờ 60 phút, 1 tuần 7 ngày. Giờ chiều, giờ tối thì cộng thêm 12.', 't-kglit': 'Mẹo: nặng thì dùng ki-lô-gam, nước thì dùng lít.', 't-hinhphang': 'Mẹo: đếm số cạnh. Có 4 cạnh là hình tứ giác.', 't-khoi': 'Mẹo: có hai đáy tròn phẳng là khối trụ. Tròn mọi phía là khối cầu.', 't-dodai': 'Nhớ: 1 dm = 10 cm. 1 m = 10 dm = 100 cm. 1 km = 1000 m.', 't-thongke': 'Mẹo: đếm số hình ở từng hàng. Luôn xảy ra là chắc chắn, không bao giờ xảy ra là không thể.', 't-chuvi': 'Mẹo: chu vi là vòng quanh bên ngoài, diện tích là phần bên trong.', 'e-mau-cau': 'Nhớ: I am. He, she, it is. You, we, they are.' };
  /* chọn phim giải thích hợp với câu hỏi */
  K.explain = (t, it, got) => {
    const p = K.plain(it.p || ''), A = K.answerText(it), n = +A, N = (p.match(/\d+/g) || []).map(Number); let m;
    if (t.subj === 'toan' && it.type !== 'group' && it.type !== 'order') {
      const q = p.replace(/(\d) (kg|l)\b/g, '$1');
      if (t.id === 't-timx') { if ((m = p.match(/(x|\d+) ([+−]) (x|\d+) = (\d+)/))) return F.timx(m[2] === '+' ? (m[1] === 'x' ? 0 : 3) : m[1] === 'x' ? 1 : 2, +(m[1] === 'x' ? m[3] : m[1]), +m[4]); if ((m = p.match(/Lấy số đó (cộng|trừ) (\d+) thì được (\d+)/))) return F.timx(m[1] === 'cộng' ? 0 : 1, +m[2], +m[3]); }
      const add = (a, b) => a < 10 && b < 10 && a + b > 10 ? F.cong20(a, b) : F.cong(a, b), sub = (a, b) => b < 10 && a > 10 && a < 20 && a - 10 < b ? F.tru20(a, b) : F.tru(a, b);
      if ((m = p.match(/Trong phép tính (\d+) ([+−×:]) (\d+) = (\d+)/))) return F.ten(+m[1], m[2], +m[3], +m[4]);
      if (/chu vi|một vòng/i.test(p) && N.length >= 2) return F.chuvi(N[0], N[1]);
      if (it.g) return F.dientich(it.g[0], it.g[1]);
      if ((m = q.match(/^(?:Tính: )?(\d+) \+ (\d+)(?: =|$)/)) && !/đồng|dm|cm/.test(p)) return add(+m[1], +m[2]);
      if ((m = q.match(/^(?:Tính: )?(\d+) − (\d+)(?: =|$)/))) return sub(+m[1], +m[2]);
      if ((m = q.match(/^(\d+) \+ … = \d+/))) return add(+m[1], n);
      if ((m = q.match(/^… − (\d+) = \d+/))) return sub(n, +m[1]);
      if ((m = q.match(/^(\d+) × (\d+)/))) return F.nhan(+m[1], +m[2]);
      if ((m = q.match(/^(\d+) : (\d+)/))) return F.chia(+m[1], +m[2]);
      if ((m = A.match(/^(\d+) × (\d+)$/))) return F.nhan(+m[1], +m[2]);
      if (/xe đạp|bàn tay/.test(p)) return F.nhan(N[0], N[1]);
      if (/^Chia đều/.test(p)) return F.chia(N[0], N[1]);
      if ((m = p.match(/liền (sau|trước) của (\d+)/i))) return F.lien(+m[2], m[1] === 'sau' ? 1 : -1);
      if ((m = p.match(/Điền dấu: (\d+) … (\d+)/))) return F.sosanh(+m[1], +m[2]);
      if (/đơn vị là|khối vuông nhỏ|biểu diễn số|^\d+ chục \d+ đơn vị$/.test(p) || /^\d+00 \+ \d+$/.test(p)) return F.so(n);
      if (/^Đồng hồ/.test(p) && (m = A.match(/(\d+) giờ(?: (\d+))?/))) return F.gio(+m[1], +(m[2] || 0));
      if (/số hạng là/.test(p)) return add(N[0], N[1]);
      if (/Số bị trừ là/.test(p)) return sub(N[0], N[1]);
      if (/gấp khúc ABCD/.test(p)) return F.gapkhuc(N[0], N[1], N[2]);
      if ((m = p.match(/^(\S+) có (\d+) (.+?)(?:,|\.)(?:.*? (\S+) có (nhiều|ít) hơn)?.*? (\d+) .*Hỏi/)) && N.length === 2) return F.loivan(m[5] === 'nhiều' ? 2 : m[5] === 'ít' ? 3 : /cho thêm/.test(p) ? 0 : 1, N[0], N[1], m[3], m[1], m[4] || '');
      if ((m = p.match(/^(Nhiều|Ít) hơn (\d+) là (\d+)/))) return m[1] === 'Ít' ? sub(+m[2], +m[3]) : add(+m[2], +m[3]);
      if ((m = p.match(/^Can to có (\d+) l.*? (\d+) l/))) return sub(+m[1], +m[2]);
      if ((m = p.match(/^Có (\d+) con gà và (\d+) con ếch/))) return [{ s: 'Xếp gà và ếch thành hai hàng thẳng nhau.', d: V.rep('🐥', +m[1]) + V.rep('🐸', +m[2]) }, { s: `Lấy số lớn trừ số bé: ${m[1]} − ${m[2]} = ${n}. Gà hơn ếch ${n} con.`, d: V.rep('🐥', +m[1]) + V.rep('🐸', +m[2]) + big(`${m[1]} − ${m[2]} = <span class="c1">${n}</span>`), f: 'coin' }];
      if (/thứ mấy/.test(p)) return [{ s: 'Một tuần có 7 ngày. Cứ sau đúng 7 ngày thì lặp lại thứ cũ.', d: V.big('📅') + big('+7 ngày = cùng thứ') }, { s: `Vậy đáp án là ${A}.`, d: big(`<span class="c1">${A}</span>`), f: 'coin' }];
    }
    if (it.sp) return F.chinhta(...it.sp);
    if (it.type === 'group' || it.type === 'match' || it.type === 'order') {
      const d = it.type === 'group' ? `<div class="sol">${it.bins.map((b, i) => `<div><b>${b}</b>${it.items.filter(x => x[1] === i).map(x => `<span>${x[0]}</span>`).join('')}</div>`).join('')}</div>` : it.type === 'match' ? `<div class="sol m">${it.pairs.map(x => `<div><span>${x[0]}</span><b>→</b><span>${x[1]}</span></div>`).join('')}</div>` : big(it.toks.map(x => `<span class="tk">${esc(x)}</span>`).join(' '));
      const out = [{ s: it.type === 'order' ? (/số/.test(p) ? 'Tìm số đứng đầu trước, rồi lần lượt tìm số tiếp theo.' : /tên/.test(p) ? 'Nhìn chữ cái đầu của mỗi tên, xem chữ nào đứng trước trong bảng.' : t.lang ? 'Tìm từ viết hoa để đứng đầu, từ có dấu câu đứng cuối.' : 'Tìm từ viết hoa đứng đầu, từ có dấu chấm đứng cuối, rồi đọc thử cả câu.') : 'Mình xem lại cách xếp đúng nhé.', d }]; if (TIPS[t.id]) out.push({ s: TIPS[t.id], d }); if (it.type === 'order') out.push({ s: 'Đọc lại cả câu:', say: A, lang: t.lang, d, f: 'coin' }); return out;
    }
    const out = [], v = it.passage || /class="(pict|bigemo)/.test(it.v || '') ? it.v : it.e ? V.big(it.e) : '';
    if (t.lang && it.en) { const w = K.words && Object.values(K.words).flat().find(x => x.en === it.en); if (w) return [{ s: `Từ “${w.vi}”, tiếng Anh là:`, say2: w.en, d: V.big(w.e) + big(`<span class="c1">${w.en}</span>`) + `<p>${w.vi}</p>` }, { s: `Đánh vần từng chữ rồi đọc lại 3 lần nhé.`, say2: w.en + '. ' + w.en, d: V.big(w.e) + `<div class="huge spell">${[...w.en].map((c, i) => `<span class="popin" style="--d:${i * .25}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div>`, f: 'coin' }]; }
    out.push({ s: 'Mình đọc lại câu hỏi thật chậm nhé.', d: v + `<div class="mid">${it.p}</div>` });
    out.push({ s: `Đáp án đúng là: ${t.lang ? '' : A}`, say2: t.lang ? A : '', d: v + `<div class="mid">${it.p}</div>` + big(`<span class="yes">✅ ${esc(A)}</span>`), f: 'pick' });
    if (it.ex && K.plain(it.ex) !== A) out.push({ s: K.plain(it.ex), nosay: !!t.lang, d: v + big(`<span class="c1">${esc(A)}</span>`) + `<p>💡 ${it.ex}</p>` });
    if (TIPS[t.id]) out.push({ s: TIPS[t.id], nosay: !!t.lang, d: big(`<span class="c1">${esc(A)}</span>`) + `<p>💡 ${TIPS[t.id]}</p>`, f: 'coin' });
    return out;
  };

  /* câu có đơn vị thì nhắc đáp số kèm đơn vị */
  const ex0 = K.explain; K.explain = (t, it, got) => { const l = ex0(t, it, got), A = K.answerText(it), z = l[l.length - 1]; if (/^\d+ (kg|l|cm|dm|m|km)$/.test(A) && !l.some(x => x.s.includes(A))) z.s += ` Đáp số: ${A}.`; return l; };

  // ---------- máy chiếu phim ----------
  K.player = (host, steps, o = {}) => {
    const b = el(`<div class="film ${o.small ? 'small' : ''}"><div class="screen"><div class="frame"></div></div><p class="cap" aria-live="polite"></p><div class="ctl"><button data-a="prev" aria-label="Cảnh trước">⏮️</button><button data-a="play" aria-label="Dừng hoặc chạy">⏸️</button><button data-a="next" aria-label="Cảnh sau">⏭️</button><div class="segs">${steps.map((_, i) => `<button data-i="${i}" aria-label="Cảnh ${i + 1}"><i></i></button>`).join('')}</div><button data-a="re" aria-label="Xem lại từ đầu">🔁</button></div></div>`); host.replaceChildren(b);
    const fr = b.querySelector('.frame'), cap = b.querySelector('.cap'), pb = b.querySelector('[data-a=play]'), segs = b.querySelectorAll('.segs button'); let i = 0, on = true, tk = 0, dead = false;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const show = async k => { i = k; const me = ++tk, s = steps[i], t0 = Date.now(); K.hush(); fr.innerHTML = s.d; fr.classList.remove('in'); void fr.offsetWidth; fr.classList.add('in'); cap.textContent = s.s; segs.forEach((x, j) => x.className = j < i ? 'done' : j === i ? 'now' : ''); if (s.f) K.fx(s.f);
      if (s.s && !s.nosay) await K.speak(s.s, s.lang ? 'vi' : s.l || 'vi', () => me === tk && !dead); else await wait(700 + s.s.length * 55); if (me !== tk || dead) return; if (s.say) await K.speak(s.say, s.lang || 'vi', () => me === tk && !dead); if (s.say2) await K.speak(s.say2, 'en', () => me === tk && !dead); if (me !== tk || dead) return;
      const left = (s.min || 1200) - (Date.now() - t0); await wait(Math.max(550, left)); if (me !== tk || dead || !on) return; if (i < steps.length - 1) show(i + 1); else { on = false; icon(); segs[i].className = 'done'; o.end && o.end(); } };
    const icon = () => { pb.textContent = on ? '⏸️' : '▶️'; };
    b.querySelector('.ctl').onclick = e => { const x = e.target.closest('button'); if (!x) return; const a = x.dataset.a; if (x.dataset.i) { on = true; icon(); show(+x.dataset.i); } else if (a === 'play') { on = !on; icon(); if (on) show(i === steps.length - 1 ? 0 : i); else { tk++; K.hush(); } } else { on = true; icon(); show(a === 're' ? 0 : Math.max(0, Math.min(steps.length - 1, i + (a === 'prev' ? -1 : 1)))); } };
    const stop = () => { dead = true; tk++; K.hush(); }; K.leave(stop); icon(); show(0); return { stop };
  };

  // ---------- rạp phim ----------
  const CLIPS = [['t-timx', 'Tìm x là gì?', '🎁', () => [...F.timx(0, 2, 10), ...F.timx(1, 6, 8), ...F.timx(2, 15, 9)]], ['t-cuuchuong', 'Mẹo nhớ bảng cửu chương', '🏅', () => [...F.nhan(9, 7), ...F.nhan(6, 7)]], ['t-cong20', 'Cộng qua 10', '➕', () => [...F.cong20(9, 4), ...F.cong20(7, 5)]], ['t-tru20', 'Trừ qua 10', '➖', () => [...F.tru20(13, 5), ...F.tru20(15, 8)]], ['t-congtru100', 'Cộng có nhớ', '🚀', () => [...F.cong(36, 27), ...CHANT[0]]], ['t-congtru100', 'Trừ có nhớ', '🎢', () => [...F.tru(52, 28), ...CHANT[1]]], ['t-chuvi', 'Chu vi là gì?', '🐜', () => F.chuvi(5, 3)], ['t-chuvi', 'Diện tích là gì?', '🧱', () => [...F.dientich(5, 3), ...F.phanbiet(4, 2)]], ['t-so100', 'Chục và đơn vị', '🧊', () => F.so(35)], ['t-so100', 'So sánh hai số', '🐊', () => [...F.sosanh(52, 48), ...F.sosanh(36, 39)]], ['t-loivan', 'Giải toán có lời văn', '📝', () => [...F.loivan(2, 24, 6, 'nhãn vở', 'Mai', 'Nam'), ...F.loivan(3, 24, 6, 'nhãn vở', 'Mai', 'Hoa')]], ['t-gio', 'Xem đồng hồ', '⏰', () => [...F.gio(3, 0), ...F.gio(8, 30)]], ['t-hinhphang', 'Đường gấp khúc', '📐', () => F.gapkhuc(4, 3, 5)], ['t-nhan', 'Phép nhân', '🍪', () => [...F.nhan(2, 4), ...F.nhan(5, 3)]], ['t-chia', 'Phép chia', '🍬', () => F.chia(10, 2)], ['t-so1000', 'Số có ba chữ số', '🏰', () => F.so(243)], ['t-congtru1000', 'Cộng trừ số lớn', '🛸', () => [...F.cong(346, 229), ...F.tru(452, 136)]], ['v-cgng', 'Khi nào viết k, gh, ngh?', '✏️', () => [...F.chinhta('con …iến', 'k', ['c', 'k'], '🐜'), ...F.chinhta('con …á', 'c', ['c', 'k'], '🐟'), ...F.chinhta('…e nhạc', 'ngh', ['ng', 'ngh'], '🎧')]]];
  const poem = (i, l) => `<div class="poem">${l.map((x, k) => `<p class="${k === i ? 'on' : ''}">${x}</p>`).join('')}</div>`;
  const ch = l => [{ s: 'Đọc câu thần chú cùng mình nào!', d: poem(-1, l), f: 'whee' }, ...l.map((x, i) => ({ s: x, d: poem(i, l) }))];
  const CHANT = K.CHANT = [ch(['Cộng từ phải sang,', 'đủ mười thì nhớ,', 'một bay sang hàng,', 'đừng quên cộng vào!']), ch(['Trên bé hơn dưới,', 'mượn mười mà trừ,', 'nhớ một sang bên,', 'thêm vào số trừ!'])];
  K.clipsOf = t => CLIPS.map((c, i) => [i, c]).filter(x => x[1][0] === t.id);
  /* phim bài giảng: các trang lý thuyết nối với phim minh hoạ */
  K.lessonFilm = t => [...t.lesson.map(l => ({ s: l.sayEn ? l.t : l.say, say2: l.sayEn, d: `<h2>${l.t}</h2><div class="les">${l.h}</div>` })), ...K.clipsOf(t).flatMap(x => x[1][3]())];
  const page = (title, back, steps, t) => { const p = el(`<section class="page">${K.bar(title, back)}<div class="cine"></div><div class="row"><a class="btn big" href="#/bai/${t.id}">Chơi để luyện tập 🎮</a></div>${K.voice('vi') ? '' : '<p class="hint">Máy chưa có giọng đọc tiếng Việt. Mở trang bằng Microsoft Edge để nghe cô giảng nhé!</p>'}</section>`); document.getElementById('app').replaceChildren(p); K.player(p.querySelector('.cine'), steps, { end: () => { S.lessons[t.id] = K.day(); K.save(); K.fx('win'); } }); };
  K.cinema = (id, x) => {
    if (id === 'bai' && K.byId[x]) return page('🎬 ' + K.byId[x].name, '#/bai/' + x, K.lessonFilm(K.byId[x]), K.byId[x]);
    if (CLIPS[id]) { const c = CLIPS[id]; return page('🎬 ' + c[1], '#/rap', c[3](), K.byId[c[0]]); }
    document.getElementById('app').replaceChildren(el(`<section class="page">${K.bar('🎬 Rạp phim học', '#/')}<p class="lead">Phim ngắn có hình động và lời giảng. Xem xong thì vào chơi để nhớ lâu.</p><div class="grid">${CLIPS.map((c, i) => `<a class="lvl clip" href="#/rap/${i}"><span class="ic">${c[2]}</span><b>${c[1]}</b><small>▶ Xem phim</small></a>`).join('')}</div><h2>Bài giảng Tiếng Việt và Tiếng Anh</h2><div class="grid">${K.topics.filter(t => t.subj !== 'toan').map(t => `<a class="lvl clip" href="#/rap/bai/${t.id}"><span class="ic">${t.icon}</span><b>${t.name}</b><small>▶ Xem phim</small></a>`).join('')}</div></section>`));
  };

  // ---------- bảng cửu chương ----------
  const app = () => document.getElementById('app'), best = n => K.S.bcc[n] || 0;
  const ask = (n, b, d) => ({ type: 'type', p: d ? `${n * b} : ${n} = ?` : `${n} × ${b} = ?`, a: '' + (d ? b : n * b), ask: d ? `${n * b} chia ${n} bằng mấy?` : `${n} nhân ${b} bằng mấy?` });
  const quiz = (title, back, mk, end) => { const t = K.byId['t-cuuchuong'], go = () => K.series(title, t, back, mk().map(x => [t, x]), go, { end }); go(); };
  K.times = (x, mode) => {
    const T = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    if (x === 'tron') return quiz('🎲 Hỏi lẫn các bảng', '#/cuuchuong', () => { const all = K.bccPool().flatMap(n => T.map(b => [n, b])); return K.sample(all, 10).map(([n, b]) => ask(n, b, Math.random() < .3)); });
    const n = +x;
    if (!K.BCC.includes(n)) { const next = K.BCC.find(k => best(k) < 8); return app().replaceChildren(el(`<section class="page">${K.bar('🏅 Bảng cửu chương', '#/')}<p class="lead">Học lần lượt từng bảng. Trả lời đúng từ 8 trên 10 câu là được huy chương.</p><div class="grid">${K.BCC.map(k => `<a class="lvl ${k === next ? 'nextb' : ''}" href="#/cuuchuong/${k}"><span class="ic">${best(k) >= 8 ? '🏅' : k === next ? '👉' : '📘'}</span><b>Bảng ${k}</b><small>${best(k) ? `Cao nhất ${best(k)}/10` : k === next ? 'Học bảng này nhé!' : k === 2 || k === 5 ? 'Lớp 2' : 'Chuẩn bị lên lớp 3'}</small></a>`).join('')}</div><div class="row"><a class="btn big" href="#/cuuchuong/tron">🎲 Hỏi lẫn các bảng</a><a class="btn big alt" href="#/bai/t-cuuchuong">🎮 Chơi trò chơi</a></div></section>`)); }
    if (mode) return quiz(`${mode === 'chia' ? 'Bảng chia' : 'Bảng nhân'} ${n}`, '#/cuuchuong/' + n, () => K.shuffle(T).map(b => ask(n, b, mode === 'chia')), g => { if (mode !== 'chia' && g.good > best(n)) { K.S.bcc[n] = g.good; K.save(); if (g.good >= 8) setTimeout(() => K.toast(`🏅 Con được huy chương bảng ${n}!`), 700); } });
    const p = el(`<section class="page">${K.bar('Bảng nhân ' + n, '#/cuuchuong')}<div class="times">${T.map(b => `<button data-b="${b}"><span>${n} × ${b} =</span> <b>${n * b}</b></button>`).join('')}</div><p class="tipb">💡 ${K.BCC_TIP[n]}</p><div class="row"><button class="btn big" id="rd">🔊 1. Đọc cả bảng</button><button class="btn big alt" id="hd">🙈 2. Che kết quả</button><a class="btn big" href="#/cuuchuong/${n}/nhan">❓ 3. Hỏi con trả lời</a></div><p class="alt"><a href="#/cuuchuong/${n}/chia">Hỏi bảng chia ${n}</a></p></section>`); app().replaceChildren(p);
    const box = p.querySelector('.times'), bs = [...box.children], rd = p.querySelector('#rd'), hd = p.querySelector('#hd'); let run = 0; const off = () => { run++; K.hush(); bs.forEach(b => b.classList.remove('on')); rd.textContent = '🔊 1. Đọc cả bảng'; rd.dataset.on = ''; }; K.leave(off);
    rd.onclick = async () => { if (rd.dataset.on) return off(); off(); rd.dataset.on = 1; rd.textContent = '⏹️ Dừng đọc'; const me = run; for (const b of bs) { bs.forEach(y => y.classList.toggle('on', y === b)); await K.speak(`${n} nhân ${b.dataset.b} bằng ${n * b.dataset.b}`, 'vi', () => me === run); if (me !== run) return; } off(); };
    hd.onclick = () => { const h = box.classList.toggle('hide'); bs.forEach(b => b.classList.remove('open')); hd.textContent = h ? '👀 Hiện kết quả' : '🙈 2. Che kết quả'; K.fx('click'); };
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (rd.dataset.on) off(); b.classList.add('open'); K.fx('pop'); K.hush(); K.say(`${n} nhân ${b.dataset.b} bằng ${n * b.dataset.b}`, 'vi'); };
  };
})();
