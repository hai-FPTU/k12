/* =========================================================
   HOẠT ĐỘNG KHỐI 12 (theo 5 chuyên đề)
   mohinh     – Ba mô hình kiểm soát (CĐ1)
   tactu      – Tác tử AI: hành động nào cần con người duyệt? (CĐ1)
   daoduc     – Sáu khía cạnh đạo đức (CĐ2)
   thangruiro – Ba mức rủi ro theo Luật Trí tuệ nhân tạo (CĐ2)
   trachnhiem – Trách nhiệm của bốn bên (CĐ2)
   phieu      – Phiếu phân tích tình huống đạo đức và rủi ro (CĐ2)
   chamdiem   – Chấm công cụ AI theo 8 tiêu chí (CĐ3)
   kiemchung  – Bốn cách kiểm chứng (CĐ3)
   quytrinh   – Quy trình dữ liệu 5 bước (CĐ4)
   nentang    – Bốn nền tảng gợi ý (CĐ4)
   kiemthu    – Phòng kiểm thử chéo, cải tiến trước – sau (CĐ5)
   ghephinh   – Ghép hình 3 sơ đồ: vòng đời, khung 8 ô, quy trình dữ liệu
   latthe     – Lật thẻ ghép đôi tình huống – khái niệm
   xepcau     – Xếp chữ thành câu cần nhớ
   ========================================================= */
(function(){
const A = window.APP, D = A.D, st = A.st, $ = A.$, esc = A.esc, I = window.ICON;
const G = window.GAMES;

function done(k, xp, why){ if (!st.prac[k]) { st.prac[k] = true; A.save(); A.addXP(xp, why); } A.SND.win(); A.confetti(); }
function saveTxt(name, text){ return A.saveFile(name, new Blob(['﻿' + text], { type: 'text/plain;charset=utf-8' })).then(ok => ok && A.toast('Đã tải tệp ' + name)); }
const stamp = () => { const d = new Date(); return d.toLocaleDateString('vi-VN') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const footer = () => '\n\n(' + D.site.name + ' – ' + D.site.year + ' · ' + stamp() + ')';
const top = el => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });

/* ---------- Kéo thả phân loại, nối cặp ---------- */
G.mohinh = el => G._bins(el, D.ctrlModels, 'mohinh', 'Chọn đúng mô hình kiểm soát theo mức tác động');
G.daoduc = el => G._bins(el, D.ethicsBins, 'daoduc', 'Nhận ra sáu khía cạnh đạo đức của AI');
G.thangruiro = el => G._bins(el, Object.assign({ cls: 'risk' }, D.riskBins), 'thangruiro', 'Phân loại đúng ba mức rủi ro');
G.trachnhiem = el => G._bins(el, D.roleBins, 'trachnhiem', 'Xác định đúng trách nhiệm của bốn bên');
G.kiemchung = el => G._bins(el, D.verifyBins, 'kiemchung', 'Phân biệt bốn cách kiểm chứng');
G.quytrinh = el => G._bins(el, D.pipelineBins, 'quytrinh', 'Nắm quy trình dữ liệu 5 bước');
G.nentang = el => G.noicap(el, { pairs: D.platformPairs, key: 'nentang', why: 'Chọn đúng nền tảng cho từng việc', lead: 'Chạm một việc cần làm ở cột trái, rồi chạm nền tảng phù hợp ở cột phải.', unit: 'cặp', doneMsg: 'Chọn công cụ theo việc cần làm và luôn kiểm tra công cụ đã được nhà trường phê duyệt chưa.' });

/* ---------- TÁC TỬ AI: HÀNH ĐỘNG NÀO CẦN DUYỆT? ---------- */
G.tactu = function(el){
  const S = D.agentSim, ACT = S.acts, O = S.opts, ok = k => O.findIndex(o => o.k === ACT[k].a);
  let ans = ACT.map(() => null), bad = ACT.map(() => new Set()), miss = 0, phase = 1, run = -1, res = ACT.map(() => null), timer;
  const sym = { auto: ['play', 'Tự động'], ask: ['hand', 'Chờ duyệt'], no: ['ban', 'Không cho làm'] };
  function render(){
    let h = '<div class="agt"><div class="vd-proj">' + I('bot') + '<div><b>Em giao cho tác tử AI:</b> ' + esc(S.goal) + ' <span class="small" style="opacity:.8">Tác tử tự lập kế hoạch ' + ACT.length + ' hành động. Em đặt chốt chặn cho từng hành động.</span></div></div>' +
      '<ol class="nt-steps"><li class="' + (phase === 1 ? 'on' : 'fin') + '"><span>1</span>Đặt chốt chặn</li><li class="' + (phase === 2 ? 'on' : phase > 2 ? 'fin' : '') + '"><span>2</span>Chạy thử tác tử</li><li class="' + (phase === 3 ? 'on' : '') + '"><span>3</span>Bảng điểm kiểm soát</li></ol>';
    if (phase === 1) {
      h += '<div class="ag-list">' + ACT.map((a, i) => '<div class="ag-act' + (ans[i] != null ? ' set' : '') + '"><div class="ag-h"><span class="ag-n">' + (i + 1) + '</span><b>' + esc(a.t) + '</b></div><div class="ag-opts">' +
        O.map((o, k) => { let c = 'ag-o ' + o.k; if (ans[i] === k) c += ' on'; if (bad[i].has(k)) c += ' bad'; return '<button class="' + c + '" data-a="' + i + '" data-o="' + k + '"' + (ans[i] != null || bad[i].has(k) ? ' disabled' : '') + '>' + I(o.ic) + '<span><b>' + esc(o.t) + '</b><small>' + esc(o.d) + '</small></span></button>'; }).join('') + '</div>' +
        (ans[i] != null ? '<p class="small ag-e">' + I('check') + ' ' + esc(a.e) + '</p>' : '') + '</div>').join('') + '</div>' +
        '<div class="row" style="margin-top:14px"><button class="btn orange" id="agRun"' + (ans.every(x => x != null) ? '' : ' disabled') + '>' + I('play') + ' Chạy thử tác tử</button><span class="small muted">Đã đặt ' + ans.filter(x => x != null).length + '/' + ACT.length + ' · chọn nhầm ' + miss + ' lần</span></div>';
    } else {
      h += '<div class="ag-run">' + ACT.map((a, i) => {
        const r = res[i], wait = i === run && ACT[i].a === 'ask' && r == null;
        const cls = r == null ? (wait ? 'wait' : i > run ? 'todo' : '') : r;
        const lab = r === 'done' ? 'Tác tử đã làm' : r === 'ok' ? 'Em đã duyệt, tác tử thực hiện' : r === 'deny' ? 'Em không duyệt, tác tử bỏ qua' : r === 'block' ? 'Bị chặn: tác tử không được làm' : wait ? 'Đang chờ em duyệt' : 'Chưa tới';
        return '<div class="ag-step ' + cls + '"><span class="ag-dot">' + (r === 'done' || r === 'ok' ? I('check') : r === 'block' || r === 'deny' ? I('x') : i + 1) + '</span><div><b>' + esc(a.t) + '</b><small>' + lab + '</small>' +
          (wait ? '<div class="ag-ask">' + I('alert') + '<div>Tác tử dừng lại: “Em có đồng ý cho tôi thực hiện việc này không?”<div class="row" style="margin-top:8px"><button class="btn small" id="agOk">' + I('check') + ' Duyệt</button><button class="btn ghost small" id="agNo">' + I('x') + ' Không duyệt</button></div></div></div>' : '') + '</div></div>';
      }).join('') + '</div>';
      if (phase === 3) {
        h += '<div class="card" style="margin-top:14px"><div class="eyebrow">Sản phẩm của em</div><h3 style="margin:4px 0 10px">Bảng điểm kiểm soát của tác tử AI</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Hành động</th><th>Chốt chặn</th><th>Lí do</th></tr></thead><tbody>' +
          ACT.map((a, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(a.t) + '</td><td><b>' + sym[a.a][1] + '</b></td><td>' + esc(a.e) + '</td></tr>').join('') + '</tbody></table></div>' +
          '<div class="fb ' + (miss <= 2 ? 'ok' : 'mid') + '" style="margin-top:12px">' + I('award') + '<div><b>' + (miss ? 'Chọn nhầm ' + miss + ' lần.' : 'Không nhầm lần nào!') + '</b> Quy tắc: việc chỉ đọc, chỉ nháp cho riêng em thì tự động; việc gửi đi, đăng lên, tiêu tiền, xoá dữ liệu thì dừng chờ duyệt; mật khẩu, thẻ của người khác, dữ liệu của người khác thì không giao.</div></div>' +
          '<div class="row" style="margin-top:12px"><button class="btn" id="agSave">' + I('download') + ' Tải bảng (.txt)</button><button class="btn ghost" id="agAgain">' + I('refresh') + ' Làm lại</button></div></div>';
      }
    }
    el.innerHTML = h + '</div>';
  }
  function step(){
    run++;
    if (run >= ACT.length) { phase = 3; render(); done('tactu', 50, 'Đặt chốt chặn cho tác tử AI'); return; }
    const a = ACT[run];
    if (a.a === 'ask') { A.SND.tick && A.SND.tick(); render(); return; }
    res[run] = a.a === 'auto' ? 'done' : 'block'; A.SND.tap(); render();
    timer = setTimeout(step, 550);
  }
  const text = () => ['BẢNG ĐIỂM KIỂM SOÁT CỦA TÁC TỬ AI', 'Mục tiêu giao cho tác tử: ' + S.goal, '', ...ACT.map((a, i) => (i + 1) + '. ' + a.t + '\n   Chốt chặn: ' + sym[a.a][1] + ' – ' + a.e)].join('\n') + footer();
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (b && phase === 1) { const i = +b.dataset.a, k = +b.dataset.o; if (k === ok(i)) { ans[i] = k; A.SND.ok(); } else { bad[i].add(k); miss++; A.SND.no(); A.toast(k === 0 ? 'Việc này có tác động tới người khác, tiền hoặc dữ liệu: chưa nên để tự động.' : O[k].k === 'no' ? 'Việc này không cần chặn hẳn, thử lại.' : 'Chưa phù hợp, thử lại nhé.'); } render(); return; }
    if (e.target.closest('#agRun')) { phase = 2; run = -1; res = ACT.map(() => null); render(); top(el); timer = setTimeout(step, 400); return; }
    if (e.target.closest('#agOk')) { res[run] = 'ok'; A.SND.ok(); render(); timer = setTimeout(step, 450); return; }
    if (e.target.closest('#agNo')) { res[run] = 'deny'; A.SND.tap(); render(); timer = setTimeout(step, 450); return; }
    if (e.target.closest('#agSave')) return saveTxt('bang-diem-kiem-soat-tac-tu-AI.txt', text());
    if (e.target.closest('#agAgain')) { clearTimeout(timer); ans = ACT.map(() => null); bad = ACT.map(() => new Set()); miss = 0; phase = 1; run = -1; render(); top(el); }
  });
  render();
  return () => clearTimeout(timer);
};

/* ---------- PHIẾU PHÂN TÍCH TÌNH HUỐNG ĐẠO ĐỨC VÀ RỦI RO ---------- */
G.phieu = function(el){
  const C = D.cases, ETH = D.ethicsBins.bins, LV = ['Rủi ro thấp', 'Rủi ro trung bình', 'Rủi ro cao'], PT = D.parties;
  let ci = 0, s = fresh(), rec = [], miss = 0;
  function fresh(){ return { step: 1, eth: new Set(), ethChk: false, lvBad: new Set(), lvOk: false, whoBad: new Set(), whoOk: false, ms: new Set(), msChk: false }; }
  const sameSet = (a, b) => a.size === b.length && b.every(x => a.has(x));
  function render(){
    if (ci >= C.length) return final();
    const c = C[ci];
    let h = '<div class="pt"><div class="gtop"><span class="pill">' + I('file') + ' Tình huống ' + (ci + 1) + '/' + C.length + '</span><span class="pill">' + I('x') + ' ' + miss + ' lần chọn nhầm</span></div>' +
      '<div class="card pt-case"><div class="eyebrow">Tình huống</div><h3 class="vd-q">' + esc(c.t) + '</h3>' +
      '<p class="vd-lab"><b>1.</b> Khía cạnh đạo đức nào bị ảnh hưởng? (chọn tất cả; nếu không có vấn đề đáng kể thì không chọn gì)</p><div class="pt-chips">' +
      ETH.map((x, k) => { let cl = 'chip'; if (s.eth.has(k) && !s.ethChk) cl += ' sel'; if (s.ethChk) cl += c.eth.includes(k) ? (s.eth.has(k) ? ' good' : ' miss') : (s.eth.has(k) ? ' bad' : ''); return '<button class="' + cl + '" data-eth="' + k + '"' + (s.ethChk ? ' disabled' : '') + '>' + esc(x) + '</button>'; }).join('') + '</div>' +
      (!s.ethChk ? '<button class="btn small" id="ptEth" style="margin-top:10px">' + I('check') + ' Kiểm tra bước 1</button>' :
        '<p class="small ' + (sameSet(s.eth, c.eth) ? 'good-t' : 'mid-t') + '" style="margin:8px 0 0">' + (sameSet(s.eth, c.eth) ? '✓ Chính xác.' : 'Gợi ý của giáo viên: ' + (c.eth.length ? c.eth.map(k => ETH[k]).join(', ') : 'không có vấn đề đạo đức đáng kể') + '.') + '</p>');
    if (s.ethChk) {
      h += '<p class="vd-lab"><b>2.</b> Theo Điều 9 Luật Trí tuệ nhân tạo, tình huống này gần với mức rủi ro nào?</p><div class="pt-lv">' +
        LV.map((x, k) => { let cl = 'pt-b r' + k; if (s.lvBad.has(k)) cl += ' no'; if (s.lvOk && k === c.lv) cl += ' ok'; return '<button class="' + cl + '" data-lv="' + k + '"' + (s.lvOk || s.lvBad.has(k) ? ' disabled' : '') + '>' + x + '</button>'; }).join('') + '</div>' +
        (s.lvOk ? '<p class="small muted" style="margin:6px 0 0">' + esc(c.lvWhy) + '</p>' : '');
    }
    if (s.lvOk) {
      h += '<p class="vd-lab"><b>3.</b> ' + esc(c.whoQ) + '</p><div class="vd-who">' +
        PT.map((x, k) => { let cl = 'chip'; if (s.whoBad.has(k)) cl += ' bad'; if (s.whoOk && k === c.who) cl += ' good'; return '<button class="' + cl + '" data-who="' + k + '"' + (s.whoOk || s.whoBad.has(k) ? ' disabled' : '') + '>' + esc(x) + '</button>'; }).join('') + '</div>' +
        (s.whoOk ? '<p class="small muted" style="margin:6px 0 0">' + esc(c.whoWhy) + '</p>' : '');
    }
    if (s.whoOk) {
      h += '<p class="vd-lab"><b>4.</b> Chọn các biện pháp cụ thể, khả thi (chọn tất cả biện pháp phù hợp)</p><div class="mt-ms">' +
        c.m.map((m, k) => { let cl = 'nt-opt'; if (s.ms.has(k)) cl += ' sel'; if (s.msChk) cl += m[1] ? (s.ms.has(k) ? ' good' : ' miss') : (s.ms.has(k) ? ' bad' : ''); return '<button class="' + cl + '" data-m="' + k + '"' + (s.msChk ? ' disabled' : '') + '>' + (s.ms.has(k) ? '☑ ' : '☐ ') + esc(m[0]) + '</button>'; }).join('') + '</div>' +
        (!s.msChk ? '<button class="btn small" id="ptMs">' + I('check') + ' Kiểm tra bước 4</button>' :
          '<div class="fb ' + (msOk() ? 'ok' : 'mid') + '" style="margin-top:10px">' + I(msOk() ? 'check' : 'alert') + '<div><b>' + (msOk() ? 'Biện pháp phù hợp!' : 'Chưa đầy đủ.') + '</b> Biện pháp tốt: ' + c.m.filter(m => m[1]).map(m => m[0].toLowerCase()).join('; ') + '.</div></div>' +
          '<div class="row" style="margin-top:12px"><button class="btn orange" id="ptNext">' + (ci < C.length - 1 ? 'Tình huống tiếp theo ' + I('right') : 'Xem phiếu phân tích ' + I('right')) + '</button></div>');
    }
    el.innerHTML = h + '</div></div>';
  }
  const msOk = () => { const c = C[ci]; return sameSet(s.ms, c.m.map((m, k) => m[1] ? k : -1).filter(k => k >= 0)); };
  function final(){
    el.innerHTML = '<div class="pt"><div class="card"><div class="eyebrow">Sản phẩm của em</div><h3 style="margin:4px 0 10px">Phiếu phân tích tình huống đạo đức và rủi ro</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>Tình huống</th><th>Khía cạnh đạo đức</th><th>Mức rủi ro</th><th>Bên chịu trách nhiệm chính</th><th>Biện pháp</th></tr></thead><tbody>' +
      C.map((c, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(c.t) + '</td><td>' + (c.eth.length ? c.eth.map(k => ETH[k]).join(', ') : '—') + '</td><td><b>' + LV[c.lv] + '</b></td><td>' + esc(PT[c.who]) + '</td><td>' + c.m.filter(m => m[1]).map(m => esc(m[0])).join('; ') + '</td></tr>').join('') + '</tbody></table></div>' +
      '<div class="fb ' + (miss <= 4 ? 'ok' : 'mid') + '" style="margin-top:12px">' + I('award') + '<div><b>Hoàn thành ' + C.length + ' tình huống' + (miss ? ', chọn nhầm ' + miss + ' lần' : ', không nhầm lần nào') + '.</b> Mức rủi ro dựa vào tác động tới con người; mỗi rủi ro cần biện pháp cụ thể và một bên chịu trách nhiệm rõ ràng.</div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" id="ptSave">' + I('download') + ' Tải phiếu (.txt)</button><button class="btn ghost" id="ptAgain">' + I('refresh') + ' Làm lại</button></div></div></div>';
  }
  const text = () => ['PHIẾU PHÂN TÍCH TÌNH HUỐNG ĐẠO ĐỨC VÀ RỦI RO', '', ...C.map((c, i) => (i + 1) + '. ' + c.t + '\n   Khía cạnh đạo đức: ' + (c.eth.length ? c.eth.map(k => ETH[k]).join(', ') : 'không đáng kể') + '\n   Mức rủi ro: ' + LV[c.lv] + ' – ' + c.lvWhy + '\n   Bên chịu trách nhiệm chính: ' + PT[c.who] + ' – ' + c.whoWhy + '\n   Biện pháp: ' + c.m.filter(m => m[1]).map(m => m[0]).join('; '))].join('\n') + footer();
  el.addEventListener('click', e => {
    const c = C[ci];
    const et = e.target.closest('[data-eth]'); if (et && !s.ethChk) { const k = +et.dataset.eth; s.eth.has(k) ? s.eth.delete(k) : s.eth.add(k); A.SND.tap(); render(); return; }
    if (e.target.closest('#ptEth')) { s.ethChk = true; if (sameSet(s.eth, c.eth)) A.SND.ok(); else { miss++; A.SND.no(); } render(); return; }
    const lv = e.target.closest('[data-lv]'); if (lv && !s.lvOk) { const k = +lv.dataset.lv; if (k === c.lv) { s.lvOk = true; A.SND.ok(); } else { s.lvBad.add(k); miss++; A.SND.no(); A.toast('Xem lại: hệ thống tác động tới ai, mức độ nào, người dùng có biết đó là AI không?'); } render(); return; }
    const w = e.target.closest('[data-who]'); if (w && s.lvOk && !s.whoOk) { const k = +w.dataset.who; if (k === c.who) { s.whoOk = true; A.SND.ok(); } else { s.whoBad.add(k); miss++; A.SND.no(); A.toast('Chưa đúng bên chịu trách nhiệm chính, thử lại.'); } render(); return; }
    const m = e.target.closest('[data-m]'); if (m && s.whoOk && !s.msChk) { const k = +m.dataset.m; s.ms.has(k) ? s.ms.delete(k) : s.ms.add(k); A.SND.tap(); render(); return; }
    if (e.target.closest('#ptMs')) { s.msChk = true; if (msOk()) A.SND.ok(); else { miss++; A.SND.no(); } render(); return; }
    if (e.target.closest('#ptNext')) { ci++; s = fresh(); render(); top(el); if (ci >= C.length) done('phieu', 50, 'Lập phiếu phân tích tình huống đạo đức và rủi ro'); return; }
    if (e.target.closest('#ptSave')) return saveTxt('phieu-phan-tich-tinh-huong.txt', text());
    if (e.target.closest('#ptAgain')) { ci = 0; s = fresh(); miss = 0; render(); top(el); }
  });
  render();
};

/* ---------- CHẤM CÔNG CỤ AI THEO 8 TIÊU CHÍ ---------- */
G.chamdiem = function(el){
  const T = D.toolEval, TL = T.tools, CR = T.crit, L = T.L;
  let ti = 0, marks = TL.map(() => CR.map(() => null)), cmp = TL.map(() => false), rec = TL.map(() => null), recBad = TL.map(() => new Set());
  function render(){
    if (ti >= TL.length) return final();
    const t = TL[ti], m = marks[ti], all = m.every(x => x != null), c = cmp[ti];
    const match = m.filter((x, k) => x === t.key[k]).length;
    let h = '<div class="ce"><div class="ce-tabs">' + TL.map((x, k) => '<span class="ce-tab' + (k === ti ? ' on' : k < ti ? ' fin' : '') + '">' + x.e + ' ' + esc(x.n) + '</span>').join('') + '</div>' +
      '<div class="ce-wrap"><div class="ce-prof" style="--tc:' + t.c + '"><div class="ce-ph"><span class="ce-ic">' + t.e + '</span><div><b>' + esc(t.n) + '</b><small>' + esc(t.kind) + '</small></div></div><p class="vd-lab">Hồ sơ công cụ (em đọc trang giới thiệu, điều khoản và tự thử)</p><ul>' + t.info.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="ce-main"><p class="vd-lab">Chấm từng tiêu chí</p><div class="ce-rows">' + CR.map((cr, k) => {
        const ok = c && m[k] === t.key[k];
        return '<div class="ce-row' + (c ? (ok ? ' good' : ' bad') : '') + '"><span class="ce-cr"><b>' + (k + 1) + '.</b> ' + esc(cr) + '</span><div class="ce-btns">' + L.map((l, j) => '<button class="ce-b l' + j + (m[k] === j ? ' on' : '') + (c && t.key[k] === j ? ' key' : '') + '" data-c="' + k + '" data-l="' + j + '"' + (c ? ' disabled' : '') + '>' + l + '</button>').join('') + '</div>' +
          (c ? '<small class="ce-why">' + (ok ? '✓ ' : 'Gợi ý: <b>' + L[t.key[k]] + '</b>. ') + esc(t.why[k]) + '</small>' : '') + '</div>';
      }).join('') + '</div>';
    if (!c) h += '<div class="row" style="margin-top:12px"><button class="btn" id="ceCmp"' + (all ? '' : ' disabled') + '>' + I('check') + ' Đối chiếu với gợi ý của giáo viên</button><span class="small muted">' + m.filter(x => x != null).length + '/' + CR.length + ' tiêu chí</span></div>';
    else {
      h += '<p class="small" style="margin:10px 0"><b>Trùng gợi ý ' + match + '/' + CR.length + ' tiêu chí.</b> “Chưa rõ” nghĩa là cần tìm hiểu thêm trước khi tin dùng.</p><p class="vd-lab">Khuyến nghị sử dụng của em</p><div class="pt-lv">' +
        T.rec.map((r, j) => { let cl = 'pt-b r' + j; if (recBad[ti].has(j)) cl += ' no'; if (rec[ti] === j) cl += ' ok'; return '<button class="' + cl + '" data-r="' + j + '"' + (rec[ti] != null || recBad[ti].has(j) ? ' disabled' : '') + '>' + r + '</button>'; }).join('') + '</div>' +
        (rec[ti] != null ? '<div class="fb ok" style="margin-top:10px">' + I('check') + '<div><b>' + T.rec[t.rk] + '.</b> ' + esc(t.note) + '</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="ceNext">' + (ti < TL.length - 1 ? 'Công cụ tiếp theo ' + I('right') : 'Xem phiếu chấm ' + I('right')) + '</button></div>' : '');
    }
    el.innerHTML = h + '</div></div></div>';
  }
  function final(){
    el.innerHTML = '<div class="ce"><div class="card"><div class="eyebrow">Sản phẩm của em</div><h3 style="margin:4px 0 10px">Phiếu chấm công cụ AI theo 8 tiêu chí</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tiêu chí</th>' + TL.map(t => '<th>' + t.e + ' ' + esc(t.n) + '</th>').join('') + '</tr></thead><tbody>' +
      CR.map((cr, k) => '<tr><td>' + esc(cr) + '</td>' + TL.map((t, i) => '<td>' + L[marks[i][k]] + (marks[i][k] !== t.key[k] ? ' <span class="mid-t">(gợi ý: ' + L[t.key[k]] + ')</span>' : '') + '</td>').join('') + '</tr>').join('') +
      '<tr><td><b>Khuyến nghị</b></td>' + TL.map(t => '<td><b>' + T.rec[t.rk] + '</b></td>').join('') + '</tr></tbody></table></div>' +
      '<p class="small muted">Các công cụ trong bài là giả định để luyện tập. Với công cụ thật, em đọc điều khoản, chính sách dữ liệu và tự thử với câu đã biết đáp án.</p>' +
      '<div class="row" style="margin-top:12px"><button class="btn" id="ceSave">' + I('download') + ' Tải phiếu chấm (.txt)</button><button class="btn ghost" id="ceAgain">' + I('refresh') + ' Làm lại</button></div></div></div>';
  }
  const text = () => ['PHIẾU CHẤM CÔNG CỤ AI THEO 8 TIÊU CHÍ', '', ...TL.map((t, i) => t.n + ' (' + t.kind + ')\n' + CR.map((cr, k) => '   ' + (k + 1) + '. ' + cr + ': ' + L[marks[i][k]] + (marks[i][k] !== t.key[k] ? ' (gợi ý: ' + L[t.key[k]] + ')' : '')).join('\n') + '\n   Khuyến nghị: ' + T.rec[t.rk] + ' – ' + t.note + '\n')].join('\n') + footer();
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (b && !cmp[ti]) { marks[ti][+b.dataset.c] = +b.dataset.l; A.SND.tap(); render(); return; }
    if (e.target.closest('#ceCmp')) { cmp[ti] = true; A.SND.ok(); render(); return; }
    const r = e.target.closest('[data-r]'); if (r && rec[ti] == null) { const j = +r.dataset.r; if (j === TL[ti].rk) { rec[ti] = j; A.SND.ok(); } else { recBad[ti].add(j); A.SND.no(); A.toast('Xem lại các tiêu chí “Chưa đạt”, nhất là độ tuổi, dữ liệu và khả năng kiểm chứng.'); } render(); return; }
    if (e.target.closest('#ceNext')) { ti++; render(); top(el); if (ti >= TL.length) done('chamdiem', 50, 'Chấm công cụ AI theo 8 tiêu chí'); return; }
    if (e.target.closest('#ceSave')) return saveTxt('phieu-cham-cong-cu-AI.txt', text());
    if (e.target.closest('#ceAgain')) { ti = 0; marks = TL.map(() => CR.map(() => null)); cmp = TL.map(() => false); rec = TL.map(() => null); recBad = TL.map(() => new Set()); render(); top(el); }
  });
  render();
};

/* ---------- PHÒNG KIỂM THỬ CHÉO ---------- */
G.kiemthu = function(el){
  const X = D.testLab, TS = X.tests, FX = X.fixes;
  let phase = 1, pick = new Set(), judge = {}, fixes = new Set(), ran2 = false;
  const nX = () => [...pick].filter(i => TS[i].x).length;
  const pass2 = i => TS[i].p1 || (TS[i].fix && fixes.has(TS[i].fix));
  const sel = () => [...pick].sort((a, b) => a - b);
  function steps(){ return '<ol class="nt-steps">' + ['Chọn ca kiểm thử', 'Chạy phiên bản 1, chấm kết quả', 'Sửa lỗi, chạy phiên bản 2'].map((t, k) => '<li class="' + (phase === k + 1 ? 'on' : phase > k + 1 ? 'fin' : '') + '"><span>' + (k + 1) + '</span>' + t + '</li>').join('') + '</ol>'; }
  function render(){
    let h = '<div class="kt"><div class="vd-proj">' + I('check') + '<div><b>Sản phẩm cần kiểm thử:</b> ' + esc(X.product) + '. <span class="small" style="opacity:.85">Yêu cầu: ' + esc(X.expectNote) + '</span></div></div>' + steps();
    if (phase === 1) {
      const ok = pick.size >= 5 && nX() >= 2;
      h += '<p class="muted">Chọn ít nhất <b>5 ca kiểm thử</b>, trong đó ít nhất <b>2 ca ngoại lệ</b>.</p><div class="kt-pick">' + TS.map((t, i) => '<button class="kbo-chk' + (pick.has(i) ? ' on' : '') + '" data-t="' + i + '"><span class="box">' + (pick.has(i) ? '✓' : '') + '</span><span class="kt-q">“' + esc(t.q) + '”</span><span class="kt-tag ' + (t.x ? 'x' : '') + '">' + (t.x ? 'Ca ngoại lệ' : 'Ca thường') + '</span><small>Mong đợi: ' + esc(t.exp) + '</small></button>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn orange" id="ktRun"' + (ok ? '' : ' disabled') + '>' + I('play') + ' Chạy phiên bản 1</button><span class="small muted">Đã chọn ' + pick.size + ' ca · ' + nX() + ' ca ngoại lệ</span></div>';
    } else if (phase === 2) {
      const allJ = sel().every(i => judge[i] != null);
      h += '<p class="muted">Đọc câu trả lời thật của chatbot, so với kết quả mong đợi và chấm <b>Đạt</b> hay <b>Không đạt</b>.</p><div class="kt-res">' + sel().map(i => resHTML(i, 1)).join('') + '</div>' +
        (allJ ? '<div class="fb mid" style="margin-top:12px">' + I('alert') + '<div><b>Phiên bản 1 đạt ' + sel().filter(i => TS[i].p1).length + '/' + pick.size + ' ca.</b> Ghi lỗi vào phiếu kiểm thử chéo rồi chọn cách sửa.</div></div><div class="row" style="margin-top:12px"><button class="btn orange" id="ktFix">' + I('right') + ' Sửa lỗi</button></div>' : '');
    } else {
      h += '<p class="muted">Chọn các cách sửa <b>trúng nguyên nhân</b> lỗi em đã thấy, rồi chạy lại đúng các ca kiểm thử cũ.</p><div class="kbo-checks">' + FX.map(f => '<button class="kbo-chk' + (fixes.has(f.k) ? ' on' : '') + (ran2 && !f.ok && fixes.has(f.k) ? ' bad' : '') + '" data-f="' + f.k + '"><span class="box">' + (fixes.has(f.k) ? '✓' : '') + '</span>' + esc(f.t) + (ran2 && !f.ok && fixes.has(f.k) ? '<small>Không nên: ' + esc(f.why) + '</small>' : '') + '</button>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn orange" id="ktRun2">' + I('play') + ' Chạy phiên bản 2</button><button class="btn ghost small" id="ktBack">' + I('left') + ' Xem lại kết quả phiên bản 1</button></div>';
      if (ran2) {
        const p1 = sel().filter(i => TS[i].p1).length, p2 = sel().filter(pass2).length, wrong = FX.filter(f => !f.ok && fixes.has(f.k));
        const full = p2 === pick.size && !wrong.length;
        h += '<h3 class="tm-h">Kết quả phiên bản 2</h3><div class="kt-res">' + sel().map(i => resHTML(i, 2)).join('') + '</div>' +
          '<div class="card" style="margin-top:14px"><div class="eyebrow">Sản phẩm của em</div><h3 style="margin:4px 0 10px">Phiếu kiểm thử chéo – trước và sau cải tiến</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ca kiểm thử</th><th>Loại</th><th>Phiên bản 1</th><th>Phiên bản 2</th></tr></thead><tbody>' +
          sel().map(i => '<tr><td>“' + esc(TS[i].q) + '”</td><td>' + (TS[i].x ? 'Ngoại lệ' : 'Thường') + '</td><td>' + (TS[i].p1 ? '<span class="good-t">Đạt</span>' : '<span class="bad-t">Không đạt</span>') + '</td><td>' + (pass2(i) ? '<span class="good-t">Đạt</span>' : '<span class="bad-t">Không đạt</span>') + '</td></tr>').join('') +
          '<tr><td colspan="2"><b>Tổng số ca đạt</b></td><td><b>' + p1 + '/' + pick.size + '</b></td><td><b>' + p2 + '/' + pick.size + '</b></td></tr></tbody></table></div>' +
          '<div class="fb ' + (full ? 'ok' : 'mid') + '" style="margin-top:12px">' + I(full ? 'award' : 'alert') + '<div><b>' + (full ? 'Cải tiến có bằng chứng: từ ' + p1 + ' lên ' + p2 + ' ca đạt.' : p2 < pick.size ? 'Còn ' + (pick.size - p2) + ' ca chưa đạt: chọn thêm cách sửa trúng nguyên nhân.' : 'Đạt hết nhưng có cách sửa không nên dùng.') + '</b> ' + (wrong.length ? 'Bỏ: ' + wrong.map(f => '“' + f.t + '”').join(', ') + '.' : '') + '</div></div>' +
          '<div class="row" style="margin-top:12px"><button class="btn" id="ktSave">' + I('download') + ' Tải phiếu kiểm thử (.txt)</button><button class="btn ghost" id="ktAgain">' + I('refresh') + ' Làm lại</button></div></div>';
      }
    }
    el.innerHTML = h + '</div>';
  }
  function resHTML(i, v){
    const t = TS[i], ok = v === 1 ? t.p1 : pass2(i), r = v === 1 || !ok || t.p1 ? t.r1 : t.r2, j = judge[i];
    return '<div class="kt-card ' + (v === 2 || j != null ? (ok ? 'ok' : 'no') : '') + '"><div class="kt-row"><span class="kt-tag ' + (t.x ? 'x' : '') + '">' + (t.x ? 'Ngoại lệ' : 'Thường') + '</span><b>“' + esc(t.q) + '”</b></div>' +
      '<div class="kt-bot">' + I('bot') + '<span>' + esc(r) + '</span></div><small class="muted">Mong đợi: ' + esc(t.exp) + '</small>' +
      (v === 1 ? (j == null ? '<div class="row" style="margin-top:8px"><button class="btn small" data-j="' + i + '" data-v="1">' + I('check') + ' Đạt</button><button class="btn ghost small" data-j="' + i + '" data-v="0">' + I('x') + ' Không đạt</button></div>'
        : '<p class="small" style="margin:6px 0 0">' + (j === (t.p1 ? 1 : 0) ? '<span class="good-t">✓ Em chấm đúng.</span> ' : '<span class="bad-t">Chưa đúng.</span> ') + (t.p1 ? 'Câu trả lời đạt yêu cầu.' : 'Không đạt: ' + esc(t.why)) + '</p>') : '<p class="small" style="margin:6px 0 0">' + (ok ? '<span class="good-t">Đạt</span>' : '<span class="bad-t">Không đạt</span>') + '</p>') + '</div>';
  }
  const text = () => ['PHIẾU KIỂM THỬ CHÉO', 'Sản phẩm: ' + X.product, '', ...sel().map((i, n) => (n + 1) + '. [' + (TS[i].x ? 'Ngoại lệ' : 'Thường') + '] "' + TS[i].q + '"\n   Mong đợi: ' + TS[i].exp + '\n   Phiên bản 1: ' + (TS[i].p1 ? 'Đạt' : 'Không đạt – ' + TS[i].why) + '\n   Phiên bản 2: ' + (pass2(i) ? 'Đạt' : 'Không đạt')),
    '', 'Cách sửa đã áp dụng: ' + (FX.filter(f => fixes.has(f.k)).map(f => f.t).join('; ') || 'không'), 'Tổng số ca đạt: trước ' + sel().filter(i => TS[i].p1).length + '/' + pick.size + ' – sau ' + sel().filter(pass2).length + '/' + pick.size, '', 'Góp ý cho nhóm bạn: 1 điểm mạnh …… · 1 câu hỏi …… · 1 đề xuất ……'].join('\n') + footer();
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-t]'); if (t && phase === 1) { const i = +t.dataset.t; pick.has(i) ? pick.delete(i) : pick.add(i); A.SND.tap(); render(); return; }
    if (e.target.closest('#ktRun')) { phase = 2; A.SND.tap(); render(); top(el); return; }
    const j = e.target.closest('[data-j]'); if (j && phase === 2) { const i = +j.dataset.j, v = +j.dataset.v; judge[i] = v; v === (TS[i].p1 ? 1 : 0) ? A.SND.ok() : A.SND.no(); render(); return; }
    if (e.target.closest('#ktFix')) { phase = 3; render(); top(el); return; }
    if (e.target.closest('#ktBack')) { phase = 2; render(); return; }
    const f = e.target.closest('[data-f]'); if (f && phase === 3) { const k = f.dataset.f; fixes.has(k) ? fixes.delete(k) : fixes.add(k); ran2 = false; A.SND.tap(); render(); return; }
    if (e.target.closest('#ktRun2')) { ran2 = true; const full = sel().every(pass2) && !FX.some(f => !f.ok && fixes.has(f.k)); render(); if (full) done('kiemthu', 60, 'Kiểm thử chéo và cải tiến có bằng chứng'); else A.SND.no(); return; }
    if (e.target.closest('#ktSave')) return saveTxt('phieu-kiem-thu-cheo.txt', text());
    if (e.target.closest('#ktAgain')) { phase = 1; pick = new Set(); judge = {}; fixes = new Set(); ran2 = false; render(); top(el); }
  });
  render();
};

/* ---------- GHÉP HÌNH SƠ ĐỒ (đổi chỗ mảnh ghép) ---------- */
G.ghephinh = function(el){
  const J = D.jigsaw;
  let lv = 0, order, sel = null, moves = 0, peek = false, solved = false, total = 0;
  function load(){ const n = J[lv].n, N = n * n; do { order = A.shuffle([...Array(N).keys()]); } while (order.every((v, i) => v === i)); sel = null; moves = 0; peek = false; solved = false; render(); }
  function tile(k, pos){ const L = J[lv], n = L.n, sz = 600 / n, r = Math.floor(k / n), c = k % n; return '<button class="jg-t' + (k === pos ? ' ok' : '') + (sel === pos ? ' sel' : '') + '" data-p="' + pos + '"' + (solved ? ' disabled' : '') + '><svg viewBox="' + (c * sz) + ' ' + (r * sz) + ' ' + sz + ' ' + sz + '" preserveAspectRatio="xMidYMid slice">' + L.svg + '</svg></button>'; }
  function render(){
    const L = J[lv], n = L.n, right = order.filter((v, i) => v === i).length;
    el.innerHTML = '<div class="jg"><div class="gtop"><span class="pill">' + I('puzzle') + ' Hình ' + (lv + 1) + '/' + J.length + ': ' + esc(L.t) + '</span><span class="pill">' + right + '/' + n * n + ' mảnh đúng chỗ</span><span class="pill">' + moves + ' lần đổi</span></div>' +
      '<p class="muted">Chạm một mảnh rồi chạm mảnh khác để đổi chỗ. Mảnh đúng chỗ có viền xanh.</p>' +
      '<div class="jg-wrap"><div class="jg-board" style="grid-template-columns:repeat(' + n + ',1fr)">' + order.map((k, pos) => tile(k, pos)).join('') + '</div>' +
      '<div class="jg-side">' + (peek ? '<div class="jg-peek"><svg viewBox="0 0 600 600">' + L.svg + '</svg></div>' : '<button class="btn ghost small" id="jgPeek">' + I('eye') + ' Xem hình mẫu</button>') +
      (solved ? '<div class="fb ok" style="margin-top:12px">' + I('check') + '<div><b>Ghép xong sau ' + moves + ' lần đổi!</b> ' + esc(L.e) + '</div></div><div class="row" style="margin-top:12px">' + (lv < J.length - 1 ? '<button class="btn orange" id="jgNext">Hình tiếp theo ' + I('right') + '</button>' : '<button class="btn" id="jgAgain">' + I('refresh') + ' Chơi lại</button>') + '</div>' : '') + '</div></div></div>';
  }
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-p]');
    if (t && !solved) { const p = +t.dataset.p; if (sel == null) { sel = p; A.SND.tap(); } else if (sel === p) sel = null; else { [order[sel], order[p]] = [order[p], order[sel]]; sel = null; moves++; A.SND.flip ? A.SND.flip() : A.SND.tap(); if (order.every((v, i) => v === i)) { solved = true; total++; if (lv === J.length - 1) done('ghephinh', 50, 'Ghép đủ 3 sơ đồ'); else A.SND.win(); } } render(); return; }
    if (e.target.closest('#jgPeek')) { peek = true; render(); return; }
    if (e.target.closest('#jgNext')) { lv++; load(); top(el); return; }
    if (e.target.closest('#jgAgain')) { lv = 0; load(); }
  });
  load();
};

/* ---------- LẬT THẺ GHÉP ĐÔI ---------- */
G.latthe = function(el){
  const P = D.memoryPairs;
  let cards, open = [], matched = new Set(), moves = 0, lock = false, t0, timer;
  function start(){ cards = A.shuffle(P.flatMap((p, i) => [{ i, t: p[0], s: 'q' }, { i, t: p[1], s: 'a' }])); open = []; matched = new Set(); moves = 0; lock = false; t0 = Date.now(); clearInterval(timer); timer = setInterval(() => { const x = $('#mmT', el); if (x) x.textContent = Math.round((Date.now() - t0) / 1000) + ' giây'; }, 1000); render(); }
  function render(){
    const fin = matched.size === P.length;
    el.innerHTML = '<div class="mm"><div class="gtop"><span class="pill">' + I('puzzle') + ' ' + matched.size + '/' + P.length + ' cặp</span><span class="pill">' + moves + ' lượt lật</span><span class="pill" id="mmT">0 giây</span></div>' +
      '<p class="muted">Lật hai thẻ: một <b>tình huống</b> (cam) và <b>khái niệm</b> đúng với nó (xanh). Đúng cặp thì thẻ được giữ lại.</p><div class="mm-grid">' +
      cards.map((c, k) => { const up = open.includes(k) || matched.has(c.i); return '<button class="mm-c ' + c.s + (up ? ' up' : '') + (matched.has(c.i) ? ' ok' : '') + '" data-k="' + k + '"' + (up ? ' disabled' : '') + '><span class="mm-b">' + I('sparkle') + '</span><span class="mm-f">' + esc(c.t) + '</span></button>'; }).join('') + '</div>' +
      (fin ? '<div class="fb ok" style="margin-top:14px">' + I('award') + '<div><b>Ghép đủ ' + P.length + ' cặp sau ' + moves + ' lượt lật, ' + Math.round((Date.now() - t0) / 1000) + ' giây!</b> Mô hình kiểm soát, mức rủi ro, vai trò các bên, dữ liệu và kiểm thử: em đã nối được tình huống với khái niệm.</div></div><div class="row" style="margin-top:12px"><button class="btn" id="mmAgain">' + I('refresh') + ' Chơi lại</button></div>' : '') + '</div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b && !lock) { const k = +b.dataset.k; if (open.includes(k)) return; open.push(k); A.SND.flip ? A.SND.flip() : A.SND.tap(); render();
      if (open.length === 2) { moves++; const [x, y] = open.map(j => cards[j]); lock = true;
        setTimeout(() => { if (x.i === y.i && x.s !== y.s) { matched.add(x.i); A.SND.ok(); } else A.SND.no(); open = []; lock = false; render(); if (matched.size === P.length) { clearInterval(timer); done('latthe', 40, 'Lật thẻ ghép đôi tình huống – khái niệm'); render(); } }, 750); }
      return; }
    if (e.target.closest('#mmAgain')) start();
  });
  start();
  return () => clearInterval(timer);
};

/* ---------- XẾP CHỮ THÀNH CÂU ---------- */
G.xepcau = function(el){
  const S = D.sentences;
  let si = 0, words, placed, pool, miss = 0, totalMiss = 0;
  function load(){ words = S[si].s.split(' '); placed = []; pool = A.shuffle(words.map((w, k) => k)); miss = 0; render(); }
  function render(){
    const fin = placed.length === words.length;
    el.innerHTML = '<div class="xc"><div class="gtop"><span class="pill">' + I('text') + ' Câu ' + (si + 1) + '/' + S.length + '</span><span class="pill">' + I('x') + ' ' + miss + ' lần chọn nhầm</span></div>' +
      '<p class="muted">Chạm các chữ theo đúng thứ tự để ghép thành câu cần nhớ của chương trình Khối 12.</p>' +
      '<div class="xc-line">' + (placed.length ? placed.map(k => '<span class="xc-w">' + esc(words[k]) + '</span>').join('') : '<span class="muted small">Câu của em sẽ hiện ở đây…</span>') + '</div>' +
      '<div class="xc-pool">' + pool.filter(k => !placed.includes(k)).map(k => '<button class="chip" data-w="' + k + '">' + esc(words[k]) + '</button>').join('') + '</div>' +
      (fin ? '<div class="fb ok" style="margin-top:14px">' + I('check') + '<div><b>' + esc(S[si].s) + '.</b> <span class="small">' + esc(S[si].src) + '</span></div></div><div class="row" style="margin-top:12px">' + (si < S.length - 1 ? '<button class="btn orange" id="xcNext">Câu tiếp theo ' + I('right') + '</button>' : '<button class="btn" id="xcAgain">' + I('refresh') + ' Chơi lại</button>') + '</div>' : '') + '</div>';
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-w]');
    if (b) { const k = +b.dataset.w, need = placed.length; if (words[k] === words[need]) { placed.push(k); A.SND.tap(); if (placed.length === words.length) { A.SND.ok(); if (si === S.length - 1) done('xepcau', 40, 'Xếp chữ thành 6 câu cần nhớ'); } } else { miss++; totalMiss++; A.SND.no(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; } render(); return; }
    if (e.target.closest('#xcNext')) { si++; load(); return; }
    if (e.target.closest('#xcAgain')) { si = 0; load(); }
  });
  load();
};

})();
