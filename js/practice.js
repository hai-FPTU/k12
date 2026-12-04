/* =========================================================
   THỰC HÀNH TƯƠNG TÁC THEO 5 CHUYÊN ĐỀ (gồm cả thử thách tính điểm)
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, $$ = A.$$, esc = A.esc, I = window.ICON, P = window.PAGES;

const GROUPS = [
  { g: 'cd1', e: 'Chuyên đề 1 · Mạch A', t: 'Quyền kiểm soát của con người trong dự án AI', go: 'baihoc-1', c: '#0d9488' },
  { g: 'cd2', e: 'Chuyên đề 2 · Mạch B', t: 'Vấn đề đạo đức và mức độ rủi ro của AI', go: 'baihoc-2', c: '#16a34a' },
  { g: 'cd3', e: 'Chuyên đề 3 · Mạch C', t: 'Lựa chọn và đánh giá công cụ AI', go: 'baihoc-3', c: '#2563eb' },
  { g: 'cd4', e: 'Chuyên đề 4 · Mạch C', t: 'Dữ liệu cho hệ thống AI', go: 'baihoc-4', c: '#7c3aed' },
  { g: 'cd5', e: 'Chuyên đề 5 · Mạch D', t: 'Dự án: Giải pháp AI phục vụ học tập, cộng đồng và định hướng nghề nghiệp', go: 'baihoc-5', c: '#db2777' },
  { g: 'on', e: 'Ôn tập cả chương trình', t: 'Trò chơi ôn tập: lật thẻ, xếp chữ, ô chữ, đuổi hình, mê cung', c: '#0b1b3f' }
];
const TABS = [
  { k: 'thathaygia', g: 'arena', ic: 'check', t: 'Thật hay Giả?', d: '10 câu đúng – sai về kiểm soát, rủi ro, công cụ, dữ liệu, kiểm thử; 15 giây mỗi câu' },
  { k: 'trieuphu', g: 'arena', ic: 'flash', t: 'Leo thang AI', d: 'Leo 12 nấc câu hỏi Khối 12, 3 quyền trợ giúp' },
  { k: 'dienthoai', g: 'arena', ic: 'phone', t: 'Tình huống AI 25 giây', d: 'Tác tử AI xin duyệt, AI chấm bài, chatbot tuyển sinh, nhóm dự án: xử lí trong 25 giây' },
  { k: 'rungchuong', g: 'arena', ic: 'megaphone', t: 'Rung chuông vàng', d: 'Trình chiếu cho cả lớp, thầy cô điều khiển' },
  { k: 'vongdoi', g: 'cd1', ic: 'refresh', t: 'Vòng đời 8 giai đoạn', d: 'Chọn mô hình kiểm soát và người chịu trách nhiệm ở từng giai đoạn · Phân tích tình huống', n: 1 },
  { k: 'mohinh', g: 'cd1', ic: 'users', t: 'Ba mô hình kiểm soát', d: 'Trong vòng lặp, giám sát hay ngoài vòng lặp? · Kéo thả 9 việc', n: 1 },
  { k: 'tactu', g: 'cd1', ic: 'bot', t: 'Tác tử AI cần duyệt', d: 'Đặt chốt chặn cho 10 hành động, chạy thử tác tử · Mô phỏng', n: 1 },
  { k: 'ghephinh', g: 'cd1', ic: 'puzzle', t: 'Ghép hình sơ đồ', d: 'Ghép lại sơ đồ vòng đời AI, khung 8 ô, quy trình dữ liệu · Ghép hình', n: 1 },
  { k: 'soimanhinh', g: 'cd2', ic: 'search', t: 'Soi màn hình sản phẩm AI', d: 'Chatbot tuyển sinh, ứng dụng ôn thi, tác tử AI, video AI: chạm vào chỗ sai · Tìm điểm trong hình', n: 1 },
  { k: 'daoduc', g: 'cd2', ic: 'heart', t: 'Sáu khía cạnh đạo đức', d: 'Xếp 12 tình huống vào khía cạnh bị vi phạm · Kéo thả', n: 1 },
  { k: 'thangruiro', g: 'cd2', ic: 'radar', t: 'Ba mức rủi ro theo Luật', d: 'Cao, trung bình hay thấp theo Điều 9 · Kéo thả', n: 1 },
  { k: 'trachnhiem', g: 'cd2', ic: 'gavel', t: 'Trách nhiệm của bốn bên', d: 'Nhà phát triển, nhà cung cấp, bên triển khai, người sử dụng · Kéo thả', n: 1 },
  { k: 'phieu', g: 'cd2', ic: 'file', t: 'Phiếu phân tích tình huống', d: '4 tình huống: đạo đức, mức rủi ro, trách nhiệm, biện pháp · Tải phiếu', n: 1 },
  { k: 'khacbiet', g: 'cd2', ic: 'image', t: 'Ảnh AI sửa mà không gắn nhãn', d: 'Tìm 7 chỗ bị AI chỉnh sửa: vì sao nội dung AI phải minh bạch · Tìm điểm khác biệt' },
  { k: 'truynguyen', g: 'cd2', ic: 'link', t: 'Truy nguyên nhân sai lệch', d: 'Nối hiện tượng thiếu công bằng với nguyên nhân gốc rễ · Nối cặp' },
  { k: 'nguyentac', g: 'cd2', ic: 'heart', t: 'Đạo đức khi thiết kế AI (mở rộng)', d: 'Soạn cam kết đạo đức, đối chiếu quyết định thiết kế · Mô phỏng' },
  { k: 'chamdiem', g: 'cd3', ic: 'list', t: 'Chấm công cụ AI', d: '3 công cụ ôn thi, giải bài, hướng nghiệp theo 8 tiêu chí · Tải phiếu chấm', n: 1 },
  { k: 'kiemchung', g: 'cd3', ic: 'search', t: 'Bốn cách kiểm chứng', d: 'Nguồn chính thống, mở nguồn, hỏi chéo hay hỏi chuyên gia? · Kéo thả', n: 1 },
  { k: 'phanbien', g: 'cd3', ic: 'cap', t: 'Soi câu trả lời AI', d: 'Chạm vào câu sai về tuyển sinh, Lịch sử, Sinh học · Tìm lỗi trong văn bản', n: 1 },
  { k: 'link', g: 'cd3', ic: 'link', t: 'Trang chính thức hay giả?', d: 'Trang tuyển sinh, Bộ GD&ĐT, Teachable Machine, NotebookLM: đọc tên miền · Phân loại nhanh', n: 1 },
  { k: 'prompt', g: 'cd3', ic: 'message', t: 'Prompt Lab 5 thành phần', d: 'Ghép câu lệnh ôn thi Vật lí 12 · Ghép câu lệnh' },
  { k: 'quytrinh', g: 'cd4', ic: 'list', t: 'Quy trình dữ liệu 5 bước', d: 'Xếp 9 việc vào 5 bước · Kéo thả', n: 1 },
  { k: 'huanluyen', g: 'cd4', ic: 'camera', t: 'Huấn luyện hai vòng', d: 'Sửa dữ liệu, đo trên tập kiểm tra, so sánh 33% → 100% · Mô phỏng', n: 1 },
  { k: 'dayai', g: 'cd4', ic: 'cpu', t: 'Dạy AI phân loại câu hỏi ôn thi', d: 'Dán nhãn Nhận biết – Vận dụng, huấn luyện, kiểm tra trên tập mới · Huấn luyện thật', n: 1 },
  { k: 'laptrinh', g: 'cd4', ic: 'bot', t: 'Robot thu thập dữ liệu', d: 'Ghép lệnh: thu dữ liệu sạch, né dữ liệu cá nhân, về mô hình · Tìm đường', n: 1 },
  { k: 'dulieu', g: 'cd4', ic: 'lock', t: 'Dữ liệu nào dùng cho dự án?', d: 'Tài liệu giáo viên, ảnh tự chụp hay bảng điểm cả lớp? · Kéo thả', n: 1 },
  { k: 'nentang', g: 'cd4', ic: 'puzzle', t: 'Chọn nền tảng', d: 'Teachable Machine, Orange, Colab hay chatbot tùy biến? · Nối cặp', n: 1 },
  { k: 'thietke', g: 'cd5', ic: 'flash', t: 'Xưởng thiết kế 8 ô', d: 'Chọn đề tài, khung 8 ô, sơ đồ hệ thống, nhận xét chéo · Tải hồ sơ', n: 1 },
  { k: 'kiemthu', g: 'cd5', ic: 'check', t: 'Phòng kiểm thử chéo', d: 'Chọn ca ngoại lệ, chấm kết quả, sửa lỗi, so sánh trước – sau · Tải phiếu', n: 1 },
  { k: 'khaibao', g: 'cd5', ic: 'file', t: 'Khai báo sử dụng AI', d: 'Tìm chỗ thiếu trong 3 bản khai báo dự án, tự viết đủ 5 mục · Tải khai báo' },
  { k: 'sapxep', g: 'cd5', ic: 'list', t: 'Các bước làm dự án', d: 'Sắp xếp 6 bước dự án “Trợ lí tra cứu tuyển sinh” · Sắp thứ tự' },
  { k: 'latthe', g: 'on', ic: 'sparkle', t: 'Lật thẻ ghép đôi', d: 'Lật 16 thẻ: ghép tình huống với mô hình kiểm soát, mức rủi ro, vai trò · Trò chơi trí nhớ', n: 1 },
  { k: 'xepcau', g: 'on', ic: 'text', t: 'Xếp chữ thành câu', d: 'Ghép 6 câu cần nhớ của 5 chuyên đề · Xếp chữ', n: 1 },
  { k: 'ochu', g: 'on', ic: 'text', t: 'Giải ô chữ', d: 'Hai ô chữ: KIỂM THỬ và CHỐT CHẶN · Ô chữ', n: 1 },
  { k: 'duoihinh', g: 'on', ic: 'sparkle', t: 'Đuổi hình bắt chữ', d: 'Nhìn biểu tượng, đoán thuật ngữ Khối 12 · Đoán chữ qua hình' },
  { k: 'doantu', g: 'on', ic: 'game', t: 'Đoán chữ', d: 'Đoán thuật ngữ qua gợi ý trước khi lá chắn vỡ · Đoán chữ' },
  { k: 'chuongngai', g: 'on', ic: 'image', t: 'Vượt chướng ngại vật', d: 'Trả lời để lật 5 mảnh ghép, đoán từ khoá: GẮN NHÃN, TÁC TỬ, CHỐT CHẶN, DỮ LIỆU' },
  { k: 'mecung', g: 'on', ic: 'flag', t: 'Mê cung dự án AI', d: 'Đưa robot qua 3 cửa: thu thập, đánh giá, triển khai; tránh lối tắt sai · Tìm đường' },
  { k: 'noicap', g: 'on', ic: 'link', t: 'Nối khái niệm', d: 'Ghép 8 khái niệm Khối 12 với ý nghĩa đúng · Nối chữ' },
  { k: 'phongto', g: 'on', ic: 'search', t: 'Đoán hình phóng to', d: 'Thiết bị AI phóng to hết cỡ: đoán trước khi thu nhỏ, đọc bài học kèm theo' },
  { k: 'tinhhuong', g: 'on', ic: 'users', t: 'Xử lí tình huống', d: '5 tình huống Khối 12: tác tử, chấm bài, video AI, điểm chuẩn, kiểm thử' }
];
window.PRAC_KEYS = TABS.filter(t => t.g !== 'arena').map(t => t.k);
window.PRAC_TABS = TABS;

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); A.SND.win(); A.confetti(); } }

P.thuchanh = function(v, param){
  const cur = TABS.find(t => t.k === param);
  if (!cur) {
    const tile = (t, i) => '<a class="tile reveal" style="transition-delay:' + (i * 50) + 'ms" href="#thuchanh-' + t.k + '">' + (st.prac[t.k] ? '<span class="done-badge">✓ Đã xong</span>' : '') + (t.n && !st.prac[t.k] ? '<span class="new-badge">MỚI</span>' : '') + '<span class="ibox" style="background:' + ['#e11d48', '#2563eb', '#16a34a', '#f97316', '#7c3aed', '#0ea5e9', '#0b1b3f'][i % 7] + '">' + I(t.ic) + '</span><h3>' + t.t + '</h3><p>' + t.d + '</p>' + '<span class="go">Bắt đầu ' + I('arrow') + '</span></a>';
    v.innerHTML = P.pageHead('Thực hành', 'Hoạt động tương tác theo chuyên đề', TABS.filter(t => t.g !== 'arena').length + ' hoạt động bám 5 chuyên đề Khối 12: mô phỏng tác tử AI, soi màn hình, ghép hình, tìm đường, kéo thả, nối chữ, đoán chữ, ô chữ, lật thẻ, huấn luyện mô hình và phiếu tải về. Mỗi hoạt động 3 – 10 phút, làm trên điện thoại được.') +
    '<section class="sec"><div class="wrap">' +
    '<nav class="pg-jump">' + GROUPS.map(G => '<a href="#thuchanh" data-jump="' + G.g + '" style="--gc:' + G.c + '">' + esc(G.e.split(' · ')[0]) + '</a>').join('') + '</nav>' +
    (window.ARENA_HUB ? window.ARENA_HUB() : '') +
    GROUPS.map(G => { const L = TABS.filter(t => t.g === G.g); const dn = L.filter(t => st.prac[t.k]).length;
      return '<div class="sec-head prac-grp" id="grp-' + G.g + '" style="margin-top:44px;--gc:' + G.c + '"><div><div class="eyebrow">' + esc(G.e) + '</div><h2>' + esc(G.t) + '</h2><p>' + dn + '/' + L.length + ' hoạt động đã hoàn thành</p></div>' + (G.go ? '<a class="btn ghost" href="#' + G.go + '">' + I('cap') + ' Đọc bài</a>' : '') + '</div><div class="grid g3">' + L.map(tile).join('') + '</div>'; }).join('') +
    '</div></section>';
    v.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = $('#grp-' + j.dataset.jump, v); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); });
    if (window.ARENA_PRIZE) window.ARENA_PRIZE(v);
    return;
  }
  v.innerHTML = P.pageHead('<a href="#thuchanh">Thực hành</a> / ' + cur.t, cur.t, cur.d) +
    '<div class="wrap prac-layout"><div class="tabs" role="tablist"><a class="tab-back" href="#thuchanh">' + I('left') + ' Tất cả</a>' + TABS.filter(t => t.g === cur.g).map(t => '<button role="tab" aria-selected="' + (t.k === cur.k) + '" class="' + (t.k === cur.k ? 'on' : '') + '" data-k="' + t.k + '">' + (st.prac[t.k] ? I('check') + ' ' : '') + t.t + '</button>').join('') + '</div><div id="pbody"></div></div>';
  $('.tabs', v).onclick = e => { const b = e.target.closest('button[data-k]'); if (b) location.hash = '#thuchanh-' + b.dataset.k; };
  const body = $('#pbody', v);
  return Object.assign({ soitin, link, prompt, tinhhuong, sapxep, thathaygia: el => P.mgTF(el) }, window.GAMES)[cur.k](body);
};

/* ---------- 1. Soi tin nhắn ---------- */
function soitin(el){
  let mi = 0;
  const found = D.sms.map(() => new Set());
  function render(){
    const m = D.sms[mi], flags = m.seg.map((s, i) => s[1] ? i : -1).filter(i => i >= 0), f = found[mi];
    const all = f.size === flags.length;
    el.innerHTML = '<div class="prac-grid">' +
      '<div><div class="phone"><div class="phone-in"><div class="phone-bar"><span class="av">' + esc(m.av) + '</span><div><b>' + esc(m.from) + '</b><small>' + esc(m.app) + '</small></div></div>' +
      '<div class="phone-body"><div class="bubble">' + m.seg.map((s, i) => '<span class="seg' + (f.has(i) ? ' found' : '') + (revealAll && s[1] && !f.has(i) ? ' miss' : '') + '" data-i="' + i + '" role="button" tabindex="0">' + esc(s[0]) + '</span>').join('') + '<span class="time">' + m.time + '</span></div></div></div></div></div>' +
      '<div><div class="row between"><h3>Tin nhắn ' + (mi + 1) + '/' + D.sms.length + '</h3><span class="counter">' + I('search') + ' Đã tìm ' + f.size + '/' + flags.length + ' dấu hiệu</span></div>' +
      '<p class="muted">Chạm vào những cụm từ em thấy đáng ngờ trong tin nhắn. Chạm nhầm chỗ bình thường sẽ không bị trừ điểm.</p>' +
      '<div class="reasons">' + [...f].sort((a, b) => a - b).map(i => '<div class="reason">' + I('alert') + '<div><b>“' + esc(m.seg[i][0].trim()) + '”</b><br>' + esc(m.seg[i][1]) + '</div></div>').join('') + '</div>' +
      (all ? '<div class="fb ok">' + I('check') + '<div><b>Tìm đủ rồi!</b> ' + esc(D.smsDone || 'Tin nhắn này là lừa đảo.') + ' ' + (mi < D.sms.length - 1 ? 'Sang tin tiếp theo nhé.' : '') + '</div></div>' : '') +
      '<div class="row" style="margin-top:16px">' + (mi > 0 ? '<button class="btn ghost small" id="sPrev">' + I('left') + ' Tin trước</button>' : '') +
      (!all ? '<button class="btn ghost small" id="sShow">' + I('eye') + ' Gợi ý chỗ còn thiếu</button>' : '') +
      (mi < D.sms.length - 1 ? '<button class="btn small" id="sNext">Tin tiếp theo ' + I('right') + '</button>' : '') + '</div></div></div>';
  }
  let revealAll = false;
  el.addEventListener('click', e => {
    const s = e.target.closest('.seg');
    if (s) {
      const i = +s.dataset.i, m = D.sms[mi];
      if (m.seg[i][1]) { if (!found[mi].has(i)) { found[mi].add(i); A.SND.ok(); A.announce('Đúng: ' + m.seg[i][1]); } }
      else { A.SND.tap(); s.classList.add('nope'); setTimeout(() => s.classList.remove('nope'), 400); return; }
      check(); render(); return;
    }
    if (e.target.closest('#sNext')) { mi++; revealAll = false; render(); }
    if (e.target.closest('#sPrev')) { mi--; revealAll = false; render(); }
    if (e.target.closest('#sShow')) { revealAll = true; render(); }
  });
  el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('seg')) { e.preventDefault(); e.target.click(); } });
  function check(){
    const total = D.sms.reduce((a, m) => a + m.seg.filter(s => s[1]).length, 0);
    const got = found.reduce((a, f) => a + f.size, 0);
    if (got === total) done('soitin', 50, 'Soi đủ mọi dấu hiệu');
  }
  render();
}

/* ---------- 2 & 4. Phân loại (link thật – giả; dữ liệu nên / không nên đưa cho AI) ---------- */
function classify(el, src, o){
  const list = A.shuffle(src), res = {};
  function render(){
    const n = Object.keys(res).length, right = Object.keys(res).filter(k => res[k] === list[k].ok).length;
    el.innerHTML = '<div style="max-width:860px"><div class="row between"><p class="muted" style="margin:0">' + o.lead + '</p><span class="counter">' + right + '/' + list.length + ' đúng</span></div>' +
      list.map((u, i) => {
        const r = res[i]; const cls = r == null ? '' : (r === u.ok ? ' r-ok' : ' r-no');
        return '<div class="urlrow' + cls + '">' + (o.code ? '<code>' + esc(u.u) + '</code>' : '<span style="font-weight:600">' + esc(u.u) + '</span>') +
          (r == null ? '<div class="ub"><button class="ok-b" data-i="' + i + '" data-v="1">' + I('check') + ' ' + o.yes + '</button><button class="no-b" data-i="' + i + '" data-v="0">' + I('x') + ' ' + o.no + '</button></div>' : '<b style="color:' + (u.ok ? 'var(--green)' : 'var(--red)') + '">' + (u.ok ? o.yesTag : o.noTag) + '</b>') +
          (r != null ? '<div class="ue">' + (r === u.ok ? '✅ ' : '❌ ') + esc(u.e) + '</div>' : '') + '</div>';
      }).join('') +
      (n === list.length ? '<div class="fb ' + (right >= list.length - 1 ? 'ok' : 'mid') + '">' + I('award') + '<div><b>Em đúng ' + right + '/' + list.length + '.</b> ' + o.tip + '</div></div><div class="row" style="margin-top:12px"><button class="btn ghost" id="uAgain">' + I('refresh') + ' Làm lại</button></div>' : '') + '</div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-v]');
    if (b) { const i = +b.dataset.i, val = b.dataset.v === '1'; res[i] = val; if (val === list[i].ok) A.SND.ok(); else A.SND.no(); render(); if (Object.keys(res).length === list.length) done(o.key, 40, o.doneMsg); }
    if (e.target.closest('#uAgain')) { Object.keys(res).forEach(k => delete res[k]); render(); }
  });
  render();
}
function link(el){
  classify(el, D.urls, { key: 'link', code: true, yes: 'Thật', no: 'Giả', yesTag: 'LINK THẬT', noTag: 'LINK GIẢ', doneMsg: 'Hoàn thành Link thật – giả',
    lead: 'Đọc kỹ tên miền (phần ngay trước dấu “/” đầu tiên). Link nào là trang chính thức, link nào là giả?',
    tip: 'Mẹo: tự gõ địa chỉ trang chính thức hoặc dùng ứng dụng từ kho chính thức, đừng bấm link được gửi tới.' });
}

/* ---------- 3. Prompt Lab ---------- */
function prompt(el){
  const L = D.promptLab, pick = L.parts.map(() => null);
  const NP = L.parts.length, W = { good: 100 / NP, mid: 40 / NP, bad: 0 };
  function render(){
    const chosen = pick.filter(x => x != null).length;
    const score = Math.round(pick.reduce((a, j, i) => a + (j == null ? 0 : W[L.parts[i].o[j].r]), 0));
    const text = pick.map((j, i) => j == null ? '' : L.parts[i].o[j].t).filter(Boolean).join(' ');
    const lvl = score >= 100 ? ['Xuất sắc', 'var(--green)'] : score >= 70 ? ['Khá tốt', 'var(--amber)'] : ['Cần cải thiện', 'var(--red)'];
    const privacy = pick.some((j, i) => j != null && L.parts[i].o[j].r === 'bad' && L.parts[i].k === 'Bối cảnh');
    el.innerHTML = '<div class="grid g2" style="gap:24px;align-items:start"><div>' +
      '<div class="card" style="margin-bottom:14px"><b>Tình huống:</b> ' + esc(L.topic) + '<br><span class="muted small">Chọn 1 lựa chọn cho mỗi phần. Prompt sẽ tự ghép ở bên cạnh.</span></div>' +
      L.parts.map((p, i) => '<div class="q" style="margin:10px 0"><h4><span class="qn">' + (i + 1) + '</span>' + esc(p.k) + '</h4><div class="opts">' + p.o.map((o, j) => {
        let c = 'opt'; if (pick[i] === j) c += o.r === 'good' ? ' right' : o.r === 'bad' ? ' wrong' : ' sel';
        return '<button class="' + c + '" data-p="' + i + '" data-j="' + j + '"><span class="lt">' + A.L[j] + '</span><span>' + esc(o.label) + '</span></button>';
      }).join('') + '</div>' + (pick[i] != null ? '<div class="fb ' + ({ good: 'ok', mid: 'mid', bad: 'no' })[p.o[pick[i]].r] + '">' + I(p.o[pick[i]].r === 'good' ? 'check' : 'alert') + '<div>' + esc(p.o[pick[i]].e) + '</div></div>' : '') + '</div>').join('') +
      '</div><div><div class="card" style="position:sticky;top:86px"><h3>' + I('message') + ' Prompt của em</h3>' +
      '<div class="urlrow" style="grid-template-columns:1fr;min-height:120px;align-items:start"><code style="white-space:pre-wrap">' + (text ? esc(text) : '<span class="muted">Chưa có nội dung…</span>') + '</code></div>' +
      '<div class="pwinfo"><span>Chất lượng prompt</span><span style="color:' + lvl[1] + '">' + (chosen ? lvl[0] + ' · ' + score + '/100' : '') + '</span></div>' +
      '<div class="meter"><i style="width:' + score + '%;background:' + lvl[1] + '"></i></div>' +
      (privacy ? '<div class="fb no">' + I('lock') + '<div><b>Cảnh báo riêng tư:</b> prompt đang chứa thông tin cá nhân. Hãy bỏ đi.</div></div>' : '') +
      (score === 100 ? '<div class="fb ok">' + I('award') + '<div><b>Câu lệnh chuẩn ' + NP + ' thành phần!</b> Có vai trò, nhiệm vụ học tập, bối cảnh không lộ thông tin cá nhân, định dạng rõ ràng' + (NP === 5 ? ' và giới hạn để AI hỗ trợ đúng cách' : '') + '.</div></div>' : '') +
      '<div class="row" style="margin-top:12px"><button class="btn small" id="pCopy"' + (text ? '' : ' disabled') + '>' + I('file') + ' Sao chép prompt</button><button class="btn ghost small" id="pReset">' + I('refresh') + ' Làm lại</button></div>' +
      '<p class="small muted" style="margin-top:10px">Dán prompt vào công cụ AI nhà trường cho phép để thử. So sánh với câu lệnh sơ sài “' + esc(L.weak || 'Nói về quang hợp') + '” để thấy khác biệt, rồi lưu cả hai làm bản so sánh trước và sau cải tiến.</p></div></div></div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-p]');
    if (b) { const i = +b.dataset.p, j = +b.dataset.j; pick[i] = j; const r = L.parts[i].o[j].r; if (r === 'good') A.SND.ok(); else if (r === 'bad') A.SND.no(); else A.SND.tap(); render(); if (pick.every((j, k) => j != null && L.parts[k].o[j].r === 'good')) done('prompt', 40, 'Viết câu lệnh chuẩn ' + L.parts.length + ' thành phần'); return; }
    if (e.target.closest('#pReset')) { pick.fill(null); render(); }
    if (e.target.closest('#pCopy')) {
      const text = pick.map((j, i) => j == null ? '' : L.parts[i].o[j].t).filter(Boolean).join(' ');
      const ok = () => A.toast('Đã sao chép prompt'), no = () => A.toast('Không sao chép được, hãy bôi đen và sao chép thủ công');
      try { navigator.clipboard.writeText(text).then(ok, no); } catch(err) { no(); }
    }
  });
  render();
}

/* ---------- 5. Tình huống ---------- */
function tinhhuong(el){
  let i = 0; const pick = {};
  function render(){
    const s = D.scenarios[i], p = pick[i];
    el.innerHTML = '<div class="scen"><div class="row between" style="margin-bottom:10px"><span class="pill">Tình huống ' + (i + 1) + '/' + D.scenarios.length + '</span><span class="counter">' + Object.keys(pick).filter(k => D.scenarios[k].o[pick[k]].r === 'good').length + ' lựa chọn đúng</span></div>' +
      '<div class="story"><h3>' + esc(s.t) + '</h3><p>' + esc(s.s) + '</p><p class="muted small" style="margin-bottom:0">Em sẽ làm gì?</p></div>' +
      '<div class="opts" style="margin-top:14px">' + s.o.map((o, j) => { let c = 'opt'; if (p != null) { if (o.r === 'good') c += ' right'; else if (j === p) c += ' wrong'; } return '<button class="' + c + '" data-j="' + j + '"' + (p != null ? ' disabled' : '') + '><span class="lt">' + A.L[j] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>' +
      (p != null ? '<div class="fb ' + (s.o[p].r === 'good' ? 'ok' : s.o[p].r === 'mid' ? 'mid' : 'no') + '">' + I(s.o[p].r === 'good' ? 'check' : 'alert') + '<div>' + esc(s.o[p].e) + (s.o[p].r !== 'good' ? '<br><b>Cách tốt nhất:</b> ' + esc(s.o.find(o => o.r === 'good').t) + '.' : '') + '</div></div>' : '') +
      '<div class="row" style="margin-top:16px">' + (i > 0 ? '<button class="btn ghost small" id="tPrev">' + I('left') + ' Trước</button>' : '') + (p != null && i < D.scenarios.length - 1 ? '<button class="btn small" id="tNext">Tình huống tiếp ' + I('right') + '</button>' : '') + (p != null && i === D.scenarios.length - 1 ? '<a class="btn orange small" href="#thuchanh-sapxep">Sang bài tiếp ' + I('right') + '</a>' : '') + '</div></div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('.opt');
    if (b && !b.disabled) { const j = +b.dataset.j; pick[i] = j; const r = D.scenarios[i].o[j].r; if (r === 'good') { A.SND.ok(); A.addXP(10); } else A.SND.no(); render(); if (Object.keys(pick).length === D.scenarios.length) done('tinhhuong', 40, 'Xử lý xong 5 tình huống'); return; }
    if (e.target.closest('#tNext')) { i++; render(); }
    if (e.target.closest('#tPrev')) { i--; render(); }
  });
  render();
}

/* ---------- 6. Sắp xếp ---------- */
function sapxep(el){
  const items = D.order.items; let mix = A.shuffle(items.map((_, i) => i)); while (mix.every((x, i) => x === i)) mix = A.shuffle(mix);
  let seq = [], checked = false;
  function render(){
    el.innerHTML = '<div style="max-width:780px"><div class="story card"><p style="margin:0">' + esc(D.order.t) + '</p></div><p class="muted small">Chạm lần lượt theo thứ tự em cho là đúng. Chạm lại để bỏ chọn.</p><div class="sortlist">' +
      mix.map(i => { const pos = seq.indexOf(i); let c = 'sortitem'; if (pos >= 0) c += ' picked'; if (checked) c = 'sortitem ' + (pos === i ? 'okp' : 'badp'); return '<button class="' + c + '" data-i="' + i + '"' + (checked ? ' disabled' : '') + '><span class="bn">' + (pos >= 0 ? pos + 1 : '·') + '</span><span>' + esc(items[i]) + (checked && pos !== i ? ' <b class="small" style="color:var(--green)">(đúng: bước ' + (i + 1) + ')</b>' : '') + '</span></button>'; }).join('') + '</div>' +
      (checked ? '<div class="fb ' + (seq.every((x, k) => x === k) ? 'ok' : 'mid') + '">' + I('lifebuoy') + '<div><b>Vì sao thứ tự này?</b> ' + esc(D.order.why || '') + '</div></div>' : '') +
      '<div class="row" style="margin-top:14px">' + (checked ? '<button class="btn ghost" id="oAgain">' + I('refresh') + ' Làm lại</button>' : '<button class="btn" id="oCheck"' + (seq.length < items.length ? ' disabled' : '') + '>' + I('check') + ' Kiểm tra</button>') + '</div></div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('.sortitem');
    if (b && !checked) { const i = +b.dataset.i, p = seq.indexOf(i); if (p >= 0) seq.splice(p, 1); else seq.push(i); A.SND.tap(); render(); return; }
    if (e.target.closest('#oCheck')) { checked = true; if (seq.every((x, k) => x === k)) done('sapxep', 30, 'Sắp xếp chính xác'); else A.SND.no(); render(); }
    if (e.target.closest('#oAgain')) { checked = false; seq = []; mix = A.shuffle(mix); render(); }
  });
  render();
}

/* =========================================================
   MINIGAME THẬT HAY GIẢ?
   ========================================================= */
P.mgTF = function(v){
  const N = 10, T = 15;
  let qs = [], i = 0, score = 0, timer = null, t0 = 0, answered = false, log = [];
  v.innerHTML = '<div class="game"><p class="muted" style="text-align:center;margin:0 0 12px">' + N + ' câu ngẫu nhiên từ ngân hàng ' + D.tf.length + ' câu. Mỗi câu ' + T + ' giây. Chọn THẬT (đúng) hoặc GIẢ (sai).</p><div id="g"></div></div>';
  const g = $('#g', v);
  function start(){ qs = A.shuffle(D.tf).slice(0, N); i = 0; score = 0; log = []; ask(); }
  function intro(){
    g.innerHTML = '<div class="gcard gstart"><span class="pill">' + I('timer') + ' ' + N + ' câu · ' + T + ' giây/câu</span><h2 style="margin:16px 0 6px">Thật hay Giả?</h2><p>Kiểm tra phản xạ an toàn số của em. Có thể dùng bàn phím: phím ← chọn THẬT, phím → chọn GIẢ.</p>' +
      (st.game.best ? '<p><b>Điểm cao nhất của em: ' + st.game.best + '/' + N + '</b></p>' : '') +
      '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn orange" id="gGo">' + I('play') + ' Bắt đầu</button></div>' + boardHTML() + '</div>';
    $('#gGo', g).onclick = start;
  }
  function boardHTML(){ if (!st.game.board.length) return ''; return '<h4 style="color:#fff;margin-top:22px">Lịch sử trên máy này</h4><ul class="board" style="color:var(--ink)">' + st.game.board.slice(0, 5).map(b => '<li><span>' + esc(b.n || 'Em') + ' · ' + b.d + '</span><b>' + b.s + '/' + N + '</b></li>').join('') + '</ul>'; }
  function ask(){
    answered = false; const q = qs[i];
    g.innerHTML = '<div class="gcard"><div class="gtop"><span class="pill">Câu ' + (i + 1) + '/' + N + '</span><span class="pill" id="gT">' + I('clock') + ' ' + T + 's</span><span class="pill">' + I('star') + ' ' + score + ' điểm</span></div>' +
      '<div class="gtimer"><i id="gBar"></i></div><div class="gq" aria-live="polite">' + esc(q.q) + '</div><div id="gFb"></div>' +
      '<div class="gbtns" id="gB"><button class="gbtn t" data-v="1">' + I('check') + ' THẬT</button><button class="gbtn f" data-v="0">' + I('x') + ' GIẢ</button></div></div>';
    $('#gB', g).onclick = e => { const b = e.target.closest('[data-v]'); if (b) answer(b.dataset.v === '1'); };
    t0 = performance.now(); clearInterval(timer);
    timer = setInterval(() => {
      const left = T - (performance.now() - t0) / 1000;
      const bar = $('#gBar', g); if (!bar) { clearInterval(timer); return; }
      bar.style.transform = 'scaleX(' + Math.max(left / T, 0) + ')';
      $('#gT', g).innerHTML = I('clock') + ' ' + Math.ceil(Math.max(left, 0)) + 's';
      if (left <= 0) answer(null);
    }, 100);
  }
  function answer(val){
    if (answered) return; answered = true; clearInterval(timer);
    const q = qs[i], ok = val === q.a;
    if (ok) { score++; A.SND.ok(); } else A.SND.no();
    log.push(ok);
    $('#gB', g).outerHTML = '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn" id="gN">' + (i < N - 1 ? 'Câu tiếp ' + I('right') : 'Xem kết quả ' + I('award')) + '</button></div>';
    $('#gFb', g).innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '" style="text-align:left">' + I(ok ? 'check' : 'alert') + '<div><b>' + (val === null ? 'Hết giờ! ' : ok ? 'Chính xác! ' : 'Chưa đúng! ') + 'Đáp án: ' + (q.a ? 'THẬT' : 'GIẢ') + '.</b> ' + esc(q.e) + '</div></div>';
    A.announce((ok ? 'Chính xác. ' : 'Chưa đúng. ') + q.e);
    $('#gN', g).onclick = () => { i++; if (i < N) ask(); else finish(); };
    $('#gN', g).focus();
  }
  function finish(){
    const prevBest = st.game.best || 0;
    st.game.plays++; st.game.best = Math.max(prevBest, score);
    const d = new Date(); st.game.board.unshift({ n: st.name, s: score, d: d.getDate() + '/' + (d.getMonth() + 1) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') });
    st.game.board = st.game.board.slice(0, 10);
    A.save();
    A.addXP(score * 5, 'Thật hay Giả ' + score + '/' + N);
    if (score >= 7) { st.prac.game = true; A.save(); }
    if (score >= 8) { A.SND.win(); A.confetti(); }
    const msg = score === N ? 'Tuyệt đối! Em là “chuyên gia AI” của lớp.' : score >= 8 ? 'Xuất sắc! Phản xạ an toàn số rất tốt.' : score >= 6 ? 'Khá tốt. Đọc lại phần giải thích các câu sai nhé.' : 'Cần ôn thêm. Hãy xem lại Cẩm nang và Bài học.';
    g.innerHTML = '<div class="gcard"><div class="eyebrow">Kết quả</div><div class="gres">' + score + '/' + N + '</div><p style="font-weight:700">' + msg + '</p>' +
      '<div class="row" style="justify-content:center;gap:6px;margin:12px 0">' + log.map(x => '<span style="width:18px;height:18px;border-radius:50%;background:' + (x ? 'var(--green)' : 'var(--red)') + '"></span>').join('') + '</div>' +
      (score > prevBest && prevBest ? '<p class="pill">' + I('star') + ' Kỷ lục mới!</p>' : '') +
      (score >= 7 ? '<p class="small muted">Đạt từ 7/10: đã tính là hoàn thành thử thách cho giấy chứng nhận.</p>' : '<p class="small muted">Đạt từ 7/10 để tính hoàn thành Minigame cho giấy chứng nhận.</p>') +
      '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn orange" id="gAgain">' + I('refresh') + ' Chơi lại</button><a class="btn ghost" href="#thuchanh">' + I('award') + ' Xem phiếu nhận thưởng</a></div></div>';
    $('#gAgain', g).onclick = start;
  }
  const key = e => {
    if (!document.body.contains(g)) { document.removeEventListener('keydown', key); return; }
    if (answered || !$('#gB', g)) return;
    if (e.key === 'ArrowLeft') answer(true); if (e.key === 'ArrowRight') answer(false);
  };
  document.addEventListener('keydown', key);
  intro();
  return () => { clearInterval(timer); document.removeEventListener('keydown', key); };
};
})();
