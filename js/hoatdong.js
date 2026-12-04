/* =========================================================
   HOẠT ĐỘNG DÙNG CHUNG: khaibao, phanbien, huanluyen, ytuong/thietke
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, $$ = A.$$, esc = A.esc, I = window.ICON;
const G = window.GAMES;

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); } A.SND.win(); A.confetti(); }
function saveTxt(name, text){ return A.saveFile(name, new Blob(['﻿' + text], { type: 'text/plain;charset=utf-8' })).then(ok => ok && A.toast('Đã tải tệp ' + name)); }
const stamp = () => { const d = new Date(); return d.toLocaleDateString('vi-VN') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const footer = () => '\n\n(' + D.site.name + ' – ' + D.site.year + ' · ' + stamp() + ')';

/* ---------- KHAI BÁO SỬ DỤNG AI ---------- */
G.khaibao = function(el){
  const K = D.declare, S = K.samples;
  let si = 0, marks = new Set(), checked = false, score = 0, phase = 1, vals = st.declare || K.items.map(() => '');
  function render(){
    let h = '<div class="kbo"><div class="vd-proj">' + I('file') + '<div><b>Nhiệm vụ:</b> ' + esc(K.task) + '</div></div>' +
      '<ol class="nt-steps"><li class="' + (phase === 1 ? 'on' : 'fin') + '"><span>1</span>Khai báo này thiếu gì?</li><li class="' + (phase === 2 ? 'on' : '') + '"><span>2</span>Em tự viết khai báo</li></ol>';
    if (phase === 1) {
      const sm = S[si];
      h += '<div class="kbo-wrap"><div class="kbo-paper"><div class="kbo-ph">' + esc(sm.who) + '</div>' + sm.text.map(t => '<p>' + esc(t) + '</p>').join('') + '</div>' +
        '<div><p class="vd-lab">Bản này còn THIẾU mục nào? (chọn tất cả mục thiếu; nếu đủ cả 5, không chọn gì)</p><div class="kbo-checks">' +
        K.items.map((it, k) => { let c = 'kbo-chk'; if (marks.has(k)) c += ' on'; if (checked) c += sm.miss.includes(k) ? (marks.has(k) ? ' good' : ' missed') : (marks.has(k) ? ' bad' : ''); return '<button class="' + c + '" data-k="' + k + '"' + (checked ? ' disabled' : '') + '><span class="box">' + (marks.has(k) ? '✓' : '') + '</span>' + (k + 1) + '. ' + esc(it) + '</button>'; }).join('') + '</div>' +
        (checked ? '<div class="fb ' + (ok() ? 'ok' : 'mid') + '" style="margin-top:12px">' + I(ok() ? 'check' : 'alert') + '<div><b>' + (ok() ? 'Chính xác!' : 'Chưa đúng hoàn toàn.') + '</b> ' + esc(sm.e) + '</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="kbNext">' + (si < S.length - 1 ? 'Bản tiếp theo ' + I('right') : 'Sang bước 2: tự viết ' + I('right')) + '</button></div>'
          : '<div class="row" style="margin-top:12px"><button class="btn" id="kbCheck">' + I('check') + ' Kiểm tra</button><span class="small muted">Bản ' + (si + 1) + '/' + S.length + '</span></div>') +
        '</div></div>';
    } else {
      const filled = vals.map(v => v.trim().length >= 8);
      h += '<p class="muted">Viết khai báo cho một bài tập thật của em (hoặc cho nhiệm vụ trên). Mỗi mục ít nhất một câu ngắn, cụ thể. Không ghi thông tin cá nhân, mật khẩu.</p><div class="kbo-form">' +
        K.items.map((it, k) => '<label class="kbo-f' + (filled[k] ? ' ok' : '') + '"><span>' + (filled[k] ? I('check') : (k + 1)) + '</span><div><b>' + esc(it) + '</b><textarea data-v="' + k + '" rows="2" placeholder="' + esc(K.placeholders[k]) + '">' + esc(vals[k]) + '</textarea></div></label>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn orange" id="kbDone"' + (filled.every(Boolean) ? '' : ' disabled') + '>' + I('award') + ' Hoàn thành khai báo</button><button class="btn ghost" id="kbSave"' + (filled.every(Boolean) ? '' : ' disabled') + '>' + I('download') + ' Tải khai báo (.txt)</button><button class="btn ghost small" id="kbSample">' + I('eye') + ' Điền theo bản mẫu</button></div>' +
        '<p class="small muted" id="kbHint" style="margin-top:8px">' + (filled.every(Boolean) ? 'Đủ 5 mục. Em có thể tải về để dán vào cuối sản phẩm.' : 'Còn ' + filled.filter(x => !x).length + ' mục chưa đủ nội dung.') + '</p>';
    }
    el.innerHTML = h + '</div>';
  }
  const ok = () => { const sm = S[si]; return sm.miss.length === marks.size && sm.miss.every(k => marks.has(k)); };
  const text = () => ['KHAI BÁO SỬ DỤNG AI', 'Nhiệm vụ: ' + K.task, '', ...K.items.map((it, k) => (k + 1) + '. ' + it + ': ' + vals[k].trim())].join('\n') + footer();
  el.addEventListener('input', e => {
    const t = e.target.closest('[data-v]'); if (!t) return; vals[+t.dataset.v] = t.value; st.declare = vals; A.save();
    const filled = vals.map(v => v.trim().length >= 8);
    t.closest('.kbo-f').classList.toggle('ok', filled[+t.dataset.v]); t.closest('.kbo-f').querySelector('span').innerHTML = filled[+t.dataset.v] ? I('check') : (+t.dataset.v + 1);
    $('#kbDone', el).disabled = $('#kbSave', el).disabled = !filled.every(Boolean);
    $('#kbHint', el).textContent = filled.every(Boolean) ? 'Đủ 5 mục. Em có thể tải về để dán vào cuối sản phẩm.' : 'Còn ' + filled.filter(x => !x).length + ' mục chưa đủ nội dung.';
  });
  el.addEventListener('click', e => {
    const c = e.target.closest('[data-k]');
    if (c && phase === 1 && !checked) { const k = +c.dataset.k; marks.has(k) ? marks.delete(k) : marks.add(k); A.SND.tap(); render(); return; }
    if (e.target.closest('#kbCheck')) { checked = true; if (ok()) { score++; A.SND.ok(); } else A.SND.no(); render(); return; }
    if (e.target.closest('#kbNext')) { if (si < S.length - 1) { si++; marks = new Set(); checked = false; } else phase = 2; render(); return; }
    if (e.target.closest('#kbSample')) { vals = S[2].text.map(t => t.replace(/^[^:]+:\s*/, '')); st.declare = vals; A.save(); render(); return; }
    if (e.target.closest('#kbDone')) { done('khaibao', 50, 'Viết khai báo sử dụng AI đủ 5 mục'); return; }
    if (e.target.closest('#kbSave')) return saveTxt('khai-bao-su-dung-AI.txt', text());
  });
  render();
};

/* ---------- SOI CÂU TRẢ LỜI AI ---------- */
G.phanbien = function(el){
  const T = D.aiAnswer;
  let ti = 0, found = new Set(), wrong = 0, total = 0, over = false;
  function render(){
    const t = T[ti], errs = t.segs.map((s, k) => s[1] ? k : -1).filter(k => k >= 0);
    over = errs.every(k => found.has(k));
    el.innerHTML = '<div class="pb"><div class="gtop"><span class="pill">' + esc(t.sub) + ' · ' + (ti + 1) + '/' + T.length + '</span><span class="pill">' + I('search') + ' ' + found.size + '/' + errs.length + ' chỗ sai</span><span class="pill">' + I('x') + ' ' + wrong + ' lần chạm nhầm</span></div>' +
      '<div class="pb-chat"><div class="pb-q"><span class="ar-av" style="background:#64748b">Em</span><div>' + esc(t.q) + '</div></div>' +
      '<div class="pb-a"><span class="ar-av" style="background:#0d9488">AI</span><div class="pb-text">' + t.segs.map((s, k) => '<span class="pb-s' + (found.has(k) ? ' err' : '') + (over && s[1] && !found.has(k) ? ' err' : '') + '" data-s="' + k + '">' + esc(s[0]) + '</span>').join('') + '</div></div></div>' +
      '<p class="muted small">Đọc phản biện: chạm vào câu em cho là <b>sai hoặc đáng ngờ</b>. Nguồn đối chiếu: ' + esc(t.src) + '</p>' +
      '<ol class="kb-list">' + [...found].sort((a, b) => a - b).map(k => '<li>' + esc(t.segs[k][1]) + '</li>').join('') + '</ol>' +
      (over ? '<div class="fb ok" style="margin-top:12px">' + I('check') + '<div><b>Tìm đủ ' + errs.length + ' chỗ sai!</b> Câu trả lời trôi chảy vẫn có thể sai. Sửa lại theo nguồn chính thống và ghi vào khai báo: “đã kiểm chứng, sửa … chỗ”.</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="pbNext">' + (ti < T.length - 1 ? 'Câu trả lời tiếp theo ' + I('right') : I('refresh') + ' Làm lại') + '</button></div>' : '') +
      '</div>';
  }
  el.addEventListener('click', e => {
    const s = e.target.closest('[data-s]');
    if (s && !over) {
      const k = +s.dataset.s, t = T[ti];
      if (found.has(k)) return;
      if (t.segs[k][1]) { found.add(k); A.SND.ok(); render(); if (over) { total++; if (total >= T.length) done('phanbien', 50, 'Đọc phản biện, tìm lỗi trong câu trả lời AI'); else A.SND.win(); } }
      else { wrong++; A.SND.no(); s.classList.add('okfl'); setTimeout(() => s.classList.remove('okfl'), 700); A.toast('Câu này đúng theo nguồn đối chiếu.'); render(); }
      return;
    }
    if (e.target.closest('#pbNext')) { if (ti < T.length - 1) ti++; else { ti = 0; total = 0; } found = new Set(); wrong = 0; render(); }
  });
  render();
};

/* ---------- HUẤN LUYỆN MÔ HÌNH HAI VÒNG ---------- */
G.huanluyen = function(el){
  const S = D.trainSim, C = S.classes;
  let round = 1, trained = [null, null], fixes = new Set(), training = false, timer;
  const res = applied => S.tests.map(t => ({ t, ok: t.need.every(n => applied.has(n)) }));
  const counts = r => r === 1 ? S.round1.counts : S.round1.counts.map((n, k) => fixes.has('bal') && k === 1 ? 30 : n).map(n => n + (fixes.has('div') ? 15 : 0));
  function dataHTML(r){
    const cnt = counts(r), wrong = r === 1 || !fixes.has('lab') ? S.round1.wrong : [0, 0, 0], max = Math.max(...cnt);
    return '<div class="tm-classes">' + C.map((c, k) => '<div class="tm-class" style="--cc:' + c.c + '"><div class="tm-ch"><span class="tm-e">' + c.e + '</span><b>' + esc(c.n) + '</b><span class="muted small">' + cnt[k] + ' ảnh</span></div><div class="tm-bar"><i style="width:' + (cnt[k] / max * 100) + '%"></i></div>' +
      '<div class="tm-thumbs">' + Array.from({ length: Math.min(cnt[k], 12) }, (_, j) => '<span' + (j < wrong[k] ? ' class="bad" title="Ảnh bị gán nhầm nhãn"' : '') + (r === 2 && fixes.has('div') && j % 3 === 2 ? ' style="background:#1e293b"' : '') + '>' + (j < wrong[k] ? '🥫' : c.e) + '</span>').join('') + (cnt[k] > 12 ? '<em>+' + (cnt[k] - 12) + '</em>' : '') + '</div></div>').join('') + '</div>';
  }
  function testHTML(r){
    const R = res(r === 1 ? new Set() : fixes);
    return '<div class="tm-tests">' + R.map(x => '<div class="tm-t ' + (x.ok ? 'ok' : 'no') + '"><span class="tm-img" style="background:' + x.t.bg + '">' + x.t.e + '</span><small>Thật: ' + esc(C[x.t.y].n) + '</small><b>' + (x.ok ? '✓ ' + esc(C[x.t.y].n) : '✗ ' + esc(x.t.w)) + '</b></div>').join('') + '</div>' +
      '<div class="tm-acc"><b>' + Math.round(R.filter(x => x.ok).length / R.length * 100) + '%</b> đúng (' + R.filter(x => x.ok).length + '/' + R.length + ' ảnh thử)</div>';
  }
  function render(){
    const acc1 = trained[0], acc2 = trained[1];
    let h = '<div class="tm"><div class="vd-proj">' + I('camera') + '<div><b>Nhiệm vụ:</b> ' + esc(S.task) + ' <span class="small" style="opacity:.8">Mô phỏng các bước trên Teachable Machine.</span></div></div>' +
      '<ol class="nt-steps"><li class="' + (round === 1 ? 'on' : 'fin') + '"><span>1</span>Vòng 1: dữ liệu ban đầu</li><li class="' + (round === 2 && acc2 == null ? 'on' : round === 2 ? 'fin' : '') + '"><span>2</span>Sửa dữ liệu, vòng 2</li><li class="' + (acc2 != null ? 'on' : '') + '"><span>3</span>Nhật kí huấn luyện</li></ol>';
    if (round === 1) {
      h += '<h3 class="tm-h">Bộ dữ liệu vòng 1</h3>' + dataHTML(1) + '<p class="small muted">' + esc(S.round1.note) + '</p>' +
        (acc1 == null ? '<button class="btn orange" id="tmTrain"' + (training ? ' disabled' : '') + '>' + I('play') + ' Huấn luyện mô hình</button><div class="tm-prog" id="tmProg"><i></i></div>'
          : '<h3 class="tm-h">Đo trên tập kiểm tra: 9 ảnh mô hình chưa từng thấy</h3>' + testHTML(1) +
            '<div class="fb mid">' + I('alert') + '<div><b>Mô hình nhận nhầm nhiều.</b> Nhìn lại bộ dữ liệu: nhãn nào ít ảnh? Có ảnh gán nhầm nhãn (viền đỏ) không? Ảnh có đa dạng không?</div></div><button class="btn orange" id="tmR2" style="margin-top:12px">' + I('right') + ' Sửa dữ liệu cho vòng 2</button>');
    } else {
      h += '<h3 class="tm-h">Chọn cách sửa dữ liệu (chọn tất cả cách em thấy cần)</h3><div class="tm-fixes">' + S.fixes.map(f => '<button class="kbo-chk' + (fixes.has(f.k) ? ' on' : '') + (acc2 != null ? (f.ok ? (fixes.has(f.k) ? ' good' : ' missed') : (fixes.has(f.k) ? ' bad' : '')) : '') + '" data-f="' + f.k + '"' + (acc2 != null ? ' disabled' : '') + '><span class="box">' + (fixes.has(f.k) ? '✓' : '') + '</span>' + esc(f.t) + (acc2 != null ? '<small>' + esc(f.crit) + '</small>' : '') + '</button>').join('') + '</div>' +
        '<h3 class="tm-h">Bộ dữ liệu vòng 2</h3>' + dataHTML(2) +
        (acc2 == null ? '<button class="btn orange" id="tmTrain"' + (training ? ' disabled' : '') + '>' + I('play') + ' Huấn luyện vòng 2</button><div class="tm-prog" id="tmProg"><i></i></div>'
          : '<h3 class="tm-h">Kết quả vòng 2</h3>' + testHTML(2) + logHTML());
    }
    el.innerHTML = h + '</div>';
  }
  function logHTML(){
    const a1 = trained[0], a2 = trained[1], wrong = S.fixes.filter(f => fixes.has(f.k) && !f.ok), miss = S.fixes.filter(f => f.ok && !fixes.has(f.k));
    return '<div class="card" style="margin-top:14px"><div class="eyebrow">Sản phẩm của em</div><h3 style="margin:4px 0 10px">Bảng kết quả huấn luyện hai vòng</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vòng</th><th>Dữ liệu</th><th>Độ chính xác</th></tr></thead><tbody>' +
      '<tr><td>1</td><td>' + esc(S.round1.note) + '</td><td><b>' + a1 + '%</b></td></tr><tr><td>2</td><td>' + (fixes.size ? S.fixes.filter(f => fixes.has(f.k)).map(f => esc(f.t)).join('; ') : 'Không sửa gì') + '</td><td><b>' + a2 + '%</b></td></tr></tbody></table></div>' +
      '<div class="fb ' + (a2 >= 89 && !wrong.length ? 'ok' : 'mid') + '" style="margin-top:12px">' + I(a2 >= 89 ? 'award' : 'alert') + '<div><b>Độ chính xác ' + (a2 > a1 ? 'tăng từ ' + a1 + '% lên ' + a2 + '%' : 'không tăng') + '.</b> ' + (miss.length ? 'Còn thiếu: ' + miss.map(f => f.crit.toLowerCase()).join(', ') + '. ' : 'Em đã sửa đúng các vấn đề về dữ liệu. ') + (wrong.length ? 'Không nên: ' + wrong.map(f => '“' + f.t + '” (' + f.crit.toLowerCase() + ')').join(', ') + '.' : '') + '</div></div>' +
      '<p class="small" style="margin:10px 0 0"><b>Kết luận:</b> chất lượng dữ liệu quyết định kết quả của mô hình. Ở phòng máy, em làm lại thí nghiệm này với Teachable Machine thật.</p>' +
      '<div class="row" style="margin-top:12px"><button class="btn" id="tmSave">' + I('download') + ' Tải nhật kí (.txt)</button><button class="btn ghost" id="tmAgain">' + I('refresh') + ' Làm lại</button></div></div>';
  }
  function train(){
    if (training) return; training = true; render(); const bar = $('#tmProg i', el); let p = 0;
    timer = setInterval(() => { p += 4; if (bar) bar.style.width = p + '%'; if (p % 20 === 0) A.SND.tick && A.SND.tick(); if (p >= 100) { clearInterval(timer); training = false;
      const R = res(round === 1 ? new Set() : fixes), acc = Math.round(R.filter(x => x.ok).length / R.length * 100);
      trained[round - 1] = acc; acc >= 89 && round === 2 && !S.fixes.some(f => fixes.has(f.k) && !f.ok) ? done('huanluyen', 50, 'Huấn luyện mô hình hai vòng') : A.SND.ok(); render(); } }, 60);
  }
  const log = () => ['NHẬT KÍ HUẤN LUYỆN MÔ HÌNH HAI VÒNG', S.task, '', 'Vòng 1: ' + S.round1.note, 'Độ chính xác vòng 1: ' + trained[0] + '%', '', 'Vòng 2 – cách sửa dữ liệu: ' + (S.fixes.filter(f => fixes.has(f.k)).map(f => f.t).join('; ') || 'không sửa'), 'Độ chính xác vòng 2: ' + trained[1] + '%', '', 'Nhận xét của em: ……………………………………'].join('\n') + footer();
  el.addEventListener('click', e => {
    if (e.target.closest('#tmTrain')) return train();
    if (e.target.closest('#tmR2')) { round = 2; A.SND.tap(); render(); return; }
    const f = e.target.closest('[data-f]'); if (f && trained[1] == null) { const k = f.dataset.f; fixes.has(k) ? fixes.delete(k) : fixes.add(k); A.SND.tap(); render(); return; }
    if (e.target.closest('#tmSave')) return saveTxt('nhat-ki-huan-luyen.txt', log());
    if (e.target.closest('#tmAgain')) { round = 1; trained = [null, null]; fixes = new Set(); render(); }
  });
  render();
  return () => clearInterval(timer);
};

/* ---------- XƯỞNG Ý TƯỞNG DỰ ÁN ---------- */
G.ytuong = function(el, KEY){
  KEY = typeof KEY === 'string' ? KEY : 'ytuong';
  const X = D.idea, B = X.boxes;
  const S = st.idea = st.idea || { topic: null, own: '', box: B.map(() => ''), order: [], notes: X.parts.map(() => ''), review: X.review.map(() => null), ps: '', pq: '', pd: '', fix: '' };
  let phase = S.phase || 1;
  const save = () => { S.phase = phase; A.save(); };
  const topicName = () => S.topic === -1 ? (S.own || 'Ý tưởng của nhóm em') : S.topic != null ? X.topics[S.topic].n : '';
  function render(){
    let h = '<div class="yt"><ol class="nt-steps">' + ['Chọn đề tài', 'Khung thiết kế ' + B.length + ' ô', 'Sơ đồ hệ thống', 'Nhận xét chéo'].map((t, k) => '<li class="' + (phase === k + 1 ? 'on' : phase > k + 1 ? 'fin' : '') + '"><span>' + (k + 1) + '</span>' + t + '</li>').join('') + '</ol>';
    if (phase === 1) {
      h += '<p class="muted">Chọn một đề tài gợi ý hoặc tự đặt đề tài từ vấn đề thật của lớp, trường, địa phương.</p><div class="yt-topics">' +
        X.topics.map((t, k) => '<button class="yt-topic' + (S.topic === k ? ' on' : '') + '" data-t="' + k + '">' + esc(t.n) + '</button>').join('') +
        '<button class="yt-topic' + (S.topic === -1 ? ' on' : '') + '" data-t="-1">' + I('sparkle') + ' Đề tài của nhóm em</button></div>' +
        (S.topic === -1 ? '<input class="yt-own" id="ytOwn" placeholder="Tên đề tài, ví dụ: Nhắc lịch trực nhật lớp" value="' + esc(S.own) + '">' : '') +
        '<div class="row" style="margin-top:14px"><button class="btn orange" id="ytN"' + (S.topic == null || (S.topic === -1 && S.own.trim().length < 4) ? ' disabled' : '') + '>Tiếp: khung thiết kế ' + I('right') + '</button></div>';
    } else if (phase === 2) {
      const ok = S.box.map(v => v.trim().length >= 8);
      h += '<div class="vd-proj">' + I('flash') + '<div><b>Đề tài:</b> ' + esc(topicName()) + '</div></div><div class="yt-grid' + (B.length === 8 ? ' g8' : '') + '">' + B.map((b, k) => '<label class="yt-box' + (ok[k] ? ' ok' : '') + '"><span class="yt-n">' + (k + 1) + '</span><b>' + esc(b.h) + '</b><small>' + esc(b.q) + '</small><textarea data-b="' + k + '" rows="3">' + esc(S.box[k]) + '</textarea></label>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn ghost small" id="ytBack">' + I('left') + ' Đổi đề tài</button>' + (S.topic >= 0 ? '<button class="btn ghost small" id="ytSample">' + I('eye') + ' Xem gợi ý mẫu</button>' : '') + '<button class="btn orange" id="ytN"' + (ok.every(Boolean) ? '' : ' disabled') + '>Tiếp: sơ đồ hệ thống ' + I('right') + '</button></div><p class="small muted" id="ytHint">' + (ok.every(Boolean) ? 'Đủ ' + B.length + ' ô.' : 'Còn ' + ok.filter(x => !x).length + ' ô chưa đủ nội dung (mỗi ô ít nhất một câu ngắn).') + '</p>';
    } else if (phase === 3) {
      const P = X.parts, placed = S.order, nextOk = placed.length === P.length;
      h += '<p class="muted">Chạm các thành phần theo đúng thứ tự dòng chảy của hệ thống AI, bắt đầu từ <b>Dữ liệu</b>. Sau đó ghi ngắn gọn mỗi thành phần trong đề tài của nhóm.</p>' +
        '<div class="yt-pool">' + A.shuffle(P.map((_, k) => k)).filter(k => !placed.includes(k)).map(k => '<button class="chip" data-p="' + k + '">' + esc(P[k].n) + '</button>').join('') + '</div>' +
        '<div class="yt-flow">' + P.map((_, j) => { const k = placed[j]; return '<div class="yt-node' + (k != null ? ' on' : '') + '"><span class="yt-n">' + (j + 1) + '</span>' + (k != null ? '<b>' + esc(P[k].n) + '</b><small>' + esc(P[k].d) + '</small><input data-note="' + k + '" placeholder="Trong đề tài của nhóm…" value="' + esc(S.notes[k]) + '">' : '<em>?</em>') + '</div>' + (j < P.length - 1 ? '<span class="yt-arr">→</span>' : '<span class="yt-arr back">↺ quay lại Dữ liệu</span>'); }).join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn ghost small" id="ytUndo"' + (placed.length ? '' : ' disabled') + '>' + I('left') + ' Bỏ thành phần cuối</button><button class="btn orange" id="ytN"' + (nextOk ? '' : ' disabled') + '>Tiếp: nhận xét chéo ' + I('right') + '</button></div>';
    } else {
      const L3 = ['Chưa đạt', 'Đạt', 'Tốt'], fin = S.review.every(x => x != null) && S.ps.trim() && S.pq.trim() && S.pd.trim();
      h += '<p class="muted">Đổi hồ sơ với một nhóm khác (hoặc tự rà soát), đánh giá theo 5 tiêu chí và góp ý theo công thức 1 điểm mạnh – 1 câu hỏi – 1 đề xuất.</p><div class="yt-rev">' +
        X.review.map((r, k) => '<div class="yt-rr"><span>' + esc(r) + '</span><div>' + L3.map((l, j) => '<button class="se-b l' + j + (S.review[k] === j ? ' on' : '') + '" data-rv="' + k + '" data-l="' + j + '">' + l + '</button>').join('') + '</div></div>').join('') + '</div>' +
        '<div class="yt-pq">' + [['ps', '1 điểm mạnh'], ['pq', '1 câu hỏi'], ['pd', '1 đề xuất'], ['fix', 'Điều chỉnh của nhóm sau góp ý (không bắt buộc)']].map(x => '<label><b>' + x[1] + '</b><input data-pq="' + x[0] + '" value="' + esc(S[x[0]]) + '"></label>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn ghost small" id="ytBack">' + I('left') + ' Quay lại sơ đồ</button><button class="btn orange" id="ytFin"' + (fin ? '' : ' disabled') + '>' + I('award') + ' Hoàn thành</button><button class="btn" id="ytSave">' + I('download') + ' Tải hồ sơ dự án (.txt)</button><button class="btn ghost small" id="ytReset">' + I('refresh') + ' Làm dự án mới</button></div>';
    }
    el.innerHTML = h + '</div>';
  }
  const text = () => ['HỒ SƠ THIẾT KẾ GIẢI PHÁP AI', 'Đề tài: ' + topicName(), '', 'KHUNG THIẾT KẾ ' + B.length + ' Ô', ...B.map((b, k) => (k + 1) + '. ' + b.h + ': ' + S.box[k]), '',
    'SƠ ĐỒ HỆ THỐNG', S.order.map(k => X.parts[k].n + (S.notes[k] ? ' (' + S.notes[k] + ')' : '')).join(' → ') + ' → quay lại Dữ liệu', '',
    'NHẬN XÉT CHÉO', ...X.review.map((r, k) => '- ' + r + ': ' + (S.review[k] == null ? '…' : ['Chưa đạt', 'Đạt', 'Tốt'][S.review[k]])), 'Điểm mạnh: ' + S.ps, 'Câu hỏi: ' + S.pq, 'Đề xuất: ' + S.pd, 'Điều chỉnh sau góp ý: ' + (S.fix || '…'), '', 'Đóng góp của từng thành viên: ……………………'].join('\n') + footer();
  el.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'ytOwn') { S.own = t.value; save(); $('#ytN', el).disabled = S.own.trim().length < 4; }
    if (t.dataset.b != null) { S.box[+t.dataset.b] = t.value; save(); const ok = S.box.map(v => v.trim().length >= 8); t.closest('.yt-box').classList.toggle('ok', ok[+t.dataset.b]); $('#ytN', el).disabled = !ok.every(Boolean); $('#ytHint', el).textContent = ok.every(Boolean) ? 'Đủ ' + B.length + ' ô.' : 'Còn ' + ok.filter(x => !x).length + ' ô chưa đủ nội dung (mỗi ô ít nhất một câu ngắn).'; }
    if (t.dataset.note != null) { S.notes[+t.dataset.note] = t.value; save(); }
    if (t.dataset.pq) { S[t.dataset.pq] = t.value; save(); const fin = S.review.every(x => x != null) && S.ps.trim() && S.pq.trim() && S.pd.trim(); const b = $('#ytFin', el); if (b) b.disabled = !fin; }
  });
  el.addEventListener('click', e => {
    const tp = e.target.closest('[data-t]'); if (tp) { S.topic = +tp.dataset.t; save(); A.SND.tap(); render(); return; }
    if (e.target.closest('#ytN')) { phase++; save(); A.SND.tap(); render(); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); return; }
    if (e.target.closest('#ytBack')) { phase--; save(); render(); return; }
    if (e.target.closest('#ytSample') && S.topic >= 0) { S.box = X.topics[S.topic].s.slice(); save(); A.toast('Đã điền gợi ý mẫu. Hãy sửa lại theo ý của nhóm em!'); render(); return; }
    const p = e.target.closest('[data-p]');
    if (p) { const k = +p.dataset.p, need = S.order.length; if (k === need) { S.order.push(k); save(); A.SND.ok(); } else { A.SND.no(); A.toast('Chưa đúng thứ tự. Gợi ý: sau “' + (need ? X.parts[need - 1].n : 'bắt đầu') + '” là thành phần nào?'); } render(); return; }
    if (e.target.closest('#ytUndo')) { S.order.pop(); save(); render(); return; }
    const rv = e.target.closest('[data-rv]'); if (rv) { S.review[+rv.dataset.rv] = +rv.dataset.l; save(); A.SND.tap(); render(); return; }
    if (e.target.closest('#ytFin')) { done(KEY, 60, 'Hoàn thành hồ sơ thiết kế giải pháp AI'); return; }
    if (e.target.closest('#ytSave')) return saveTxt('ho-so-thiet-ke-giai-phap-AI.txt', text());
    if (e.target.closest('#ytReset')) { Object.assign(S, { topic: null, own: '', box: B.map(() => ''), order: [], notes: X.parts.map(() => ''), review: X.review.map(() => null), ps: '', pq: '', pd: '', fix: '' }); phase = 1; save(); render(); }
  });
  render();
};
G.thietke = el => G.ytuong(el, 'thietke');

})();
