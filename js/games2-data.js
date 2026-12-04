/* =========================================================
   DỮ LIỆU CHO 4 TRÒ CHƠI MỚI (sửa trực tiếp tại đây)
   - obstacle : Vượt chướng ngại vật (đoán hình + từ khoá)
   - crossword: Giải ô chữ
   - rebus    : Đuổi hình bắt chữ (biểu tượng cảm xúc)
   - robot    : Lập trình robot tìm đường
   ========================================================= */
window.G2 = {

/* ---------- VƯỢT CHƯỚNG NGẠI VẬT ----------
   5 mảnh ghép (4 góc + trung tâm) che một bức hình. Trả lời đúng câu hỏi để mở mảnh.
   Đoán từ khoá càng sớm càng nhiều điểm. */
obstacle: [
  { key: 'GANNHAN', show: 'GẮN NHÃN', note: 'Việc bắt buộc với ảnh, âm thanh, video do AI mô phỏng người thật, sự kiện thật.',
    svg: '<rect width="400" height="300" fill="#0b1736"/><g opacity=".25" stroke="#38bdf8"><path d="M0 60h400M0 120h400M0 180h400M0 240h400M80 0v300M160 0v300M240 0v300M320 0v300"/></g>' +
      '<rect x="20" y="18" width="360" height="264" rx="14" fill="none" stroke="#f43f5e" stroke-width="4" stroke-dasharray="14 10"/><circle cx="46" cy="42" r="8" fill="#f43f5e"/><text x="60" y="48" fill="#fda4af" font-family="Arial" font-weight="700" font-size="16">REC</text>' +
      '<path d="M200 62c-52 0-80 38-80 86 0 56 34 98 80 98z" fill="#fcd9b6"/><path d="M200 62c52 0 80 38 80 86 0 56-34 98-80 98z" fill="#0e7490"/>' +
      '<g stroke="#67e8f9" stroke-width="2" fill="none"><path d="M200 62l40 30 40 56-40 42-40 56M240 92l-40 56 40 42M200 148h80M240 190l40-42"/></g>' +
      '<g fill="#67e8f9"><rect x="252" y="112" width="10" height="10"/><rect x="266" y="126" width="10" height="10"/><rect x="246" y="208" width="10" height="10"/><rect x="214" y="226" width="8" height="8"/></g>' +
      '<ellipse cx="172" cy="138" rx="12" ry="8" fill="#1e293b"/><ellipse cx="230" cy="138" rx="12" ry="8" fill="#22d3ee"/><path d="M160 196q20 18 40 4" stroke="#9f1239" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M200 200q18 12 38-6" stroke="#22d3ee" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(300 200)"><path d="M0 30c0-24 16-34 34-34s34 10 34 34c0 22-16 38-34 38S0 52 0 30z" fill="#fde68a"/><circle cx="22" cy="24" r="6" fill="#0b1736"/><circle cx="46" cy="24" r="6" fill="#0b1736"/><path d="M20 48q14 10 28 0" stroke="#0b1736" stroke-width="4" fill="none"/></g>' +
      '<g transform="translate(40 210)" stroke="#a78bfa" stroke-width="5" stroke-linecap="round"><path d="M0 30v-8M14 38v-24M28 44v-36M42 36v-20M56 30v-8M70 40v-28"/></g>',
    q: [
      { q: 'Video AI mô phỏng thầy hiệu trưởng phát biểu thuộc khía cạnh đạo đức nào cần chú ý?', o: ['Minh bạch', 'Tốc độ', 'Giải trí'], a: 0, e: 'Người xem phải biết đó là nội dung do AI tạo.' },
      { q: 'Chatbot không cho biết là AI có thể xếp vào mức rủi ro nào?', o: ['Trung bình', 'Thấp', 'Không có rủi ro'], a: 0, e: 'Điều 9: gây nhầm lẫn, thao túng do người dùng không nhận biết là AI.' },
      { q: 'Ai có nghĩa vụ chính bảo đảm người dùng biết đang tương tác với AI?', o: ['Nhà cung cấp', 'Người xem', 'Không ai'], a: 0, e: 'Nhà cung cấp phải thiết kế để người dùng nhận biết.' },
      { q: 'Âm thanh, hình ảnh, video do AI tạo phải được…', o: ['Đánh dấu ở định dạng máy đọc được', 'Xoá sau một ngày', 'Đăng ẩn danh'], a: 0, e: 'Nghĩa vụ minh bạch theo Luật Trí tuệ nhân tạo.' },
      { q: 'Từ khoá gồm 2 tiếng: dán một tấm ___ để người xem nhận biết nội dung AI.', o: ['nhãn', 'ảnh', 'tem giá'], a: 0, e: 'GẮN NHÃN.' }
    ] },
  { key: 'TACTU', show: 'TÁC TỬ', note: 'Hệ thống AI tự lập kế hoạch và thực hiện chuỗi hành động, cần chốt chặn của con người.',
    svg: '<rect width="400" height="300" fill="#ecfeff"/><circle cx="330" cy="50" r="70" fill="#cffafe"/><circle cx="60" cy="260" r="80" fill="#e0e7ff"/>' +
      '<line x1="150" y1="40" x2="150" y2="70" stroke="#334155" stroke-width="6"/><circle cx="150" cy="34" r="10" fill="#f97316"/>' +
      '<rect x="80" y="70" width="140" height="120" rx="28" fill="#2563eb"/><rect x="98" y="92" width="104" height="66" rx="16" fill="#0b1736"/><circle cx="128" cy="124" r="11" fill="#67e8f9"/><circle cx="172" cy="124" r="11" fill="#67e8f9"/><path d="M132 146q18 10 36 0" stroke="#67e8f9" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<rect x="66" y="112" width="14" height="40" rx="6" fill="#1d4ed8"/><rect x="220" y="112" width="14" height="40" rx="6" fill="#1d4ed8"/><rect x="100" y="196" width="100" height="64" rx="16" fill="#3b82f6"/><circle cx="150" cy="228" r="12" fill="#fde68a"/>' +
      '<path d="M250 60h110a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16h-70l-24 20v-20h-16a16 16 0 0 1-16-16V76a16 16 0 0 1 16-16z" fill="#fff" stroke="#94a3b8" stroke-width="2"/><text x="268" y="102" font-family="Arial" font-weight="700" font-size="20" fill="#0f172a">Xin chào!</text>' +
      '<path d="M262 170h96a14 14 0 0 1 14 14v32a14 14 0 0 1-14 14h-60l-20 18v-18h-16a14 14 0 0 1-14-14v-32a14 14 0 0 1 14-14z" fill="#f97316"/><circle cx="290" cy="200" r="7" fill="#fff"/><circle cx="312" cy="200" r="7" fill="#fff"/><circle cx="334" cy="200" r="7" fill="#fff"/>' +
      '<g transform="translate(250 252)" fill="#cbd5e1"><rect width="22" height="16" rx="3"/><rect x="26" width="22" height="16" rx="3"/><rect x="52" width="22" height="16" rx="3"/><rect x="78" width="22" height="16" rx="3"/><rect x="104" width="22" height="16" rx="3"/></g>',
    q: [
      { q: 'Tác tử AI muốn gửi email cho thầy thay em. Em chọn:', o: ['Dừng chờ em duyệt', 'Cho tự động', 'Không giao'], a: 0, e: 'Hành động tác động tới người khác phải được duyệt.' },
      { q: 'Việc nào có thể cho tác tử chạy tự động?', o: ['Tạo lịch ôn bản nháp cho riêng em', 'Thanh toán khoá học', 'Đăng bài lên nhóm lớp'], a: 0, e: 'Chỉ nháp cho riêng em: tác động thấp, dễ sửa.' },
      { q: 'Việc nào không giao cho tác tử AI dù có duyệt?', o: ['Đọc mã OTP', 'Tìm đề minh hoạ', 'Tóm tắt tài liệu'], a: 0, e: 'Mật khẩu, OTP, thẻ của người khác: không giao.' },
      { q: '“Do máy quyết định” có phải câu trả lời chấp nhận được không?', o: ['Không', 'Có', 'Tuỳ trường hợp'], a: 0, e: 'AI không thay thế trách nhiệm của con người.' },
      { q: 'Tên tiếng Anh của tác tử AI là AI ___.', o: ['Agent', 'Apple', 'Album'], a: 0, e: 'AI Agent.' }
    ] },
  { key: 'CHOTCHAN', show: 'CHỐT CHẶN', note: 'Điểm dừng con người đặt trước hành động có tác động của hệ thống AI.',
    svg: '<rect width="400" height="300" fill="#fff7ed"/><circle cx="70" cy="70" r="60" fill="#ffedd5"/><circle cx="340" cy="250" r="70" fill="#fee2e2"/>' +
      '<path d="M140 120v-30a60 60 0 0 1 120 0v30" stroke="#64748b" stroke-width="18" fill="none"/><rect x="110" y="118" width="180" height="140" rx="22" fill="#f59e0b"/><circle cx="200" cy="176" r="18" fill="#7c2d12"/><rect x="193" y="186" width="14" height="40" rx="5" fill="#7c2d12"/>' +
      '<rect x="24" y="24" width="190" height="44" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><text x="40" y="56" font-family="Arial" font-size="30" fill="#0f172a" letter-spacing="4">••••••••</text>' +
      '<g transform="translate(300 40) rotate(35)"><circle cx="0" cy="0" r="22" fill="none" stroke="#0d9488" stroke-width="10"/><rect x="18" y="-6" width="70" height="12" rx="4" fill="#0d9488"/><rect x="66" y="6" width="10" height="16" fill="#0d9488"/><rect x="80" y="6" width="8" height="12" fill="#0d9488"/></g>' +
      '<g transform="translate(36 190)"><path d="M40 0l40 14v30c0 26-18 44-40 52C18 88 0 70 0 44V14z" fill="#16a34a"/><path d="M22 46l13 13 24-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>' +
      '<g transform="translate(310 150)"><rect width="60" height="96" rx="12" fill="#1e293b"/><rect x="8" y="12" width="44" height="60" rx="4" fill="#38bdf8"/><text x="13" y="50" font-family="Arial" font-weight="700" font-size="15" fill="#0b1736">OK?</text></g>',
    q: [
      { q: 'Tác động càng lớn, con người càng phải…', o: ['Ở gần quyết định', 'Đứng ngoài', 'Để AI tự làm'], a: 0, e: 'Trong vòng lặp với việc tác động lớn.' },
      { q: 'Mô hình nào AI tự làm nhưng người dừng được bất cứ lúc nào?', o: ['Con người giám sát', 'Ngoài vòng lặp', 'Trong vòng lặp'], a: 0, e: 'Giám sát: theo dõi liên tục, can thiệp khi cần.' },
      { q: 'Phụ huynh phản ánh AI cảnh báo sai nhiều lần. Ai có quyền tạm dừng hệ thống?', o: ['Ban giám hiệu', 'Hệ thống AI', 'Không ai'], a: 0, e: 'Con người giữ quyền can thiệp, thu hồi.' },
      { q: 'Luật Trí tuệ nhân tạo nghiêm cấm cản trở, vô hiệu hoá cơ chế…', o: ['Giám sát, can thiệp của con người', 'Sạc pin', 'Đổi giao diện'], a: 0, e: 'Con người phải duy trì khả năng kiểm soát.' },
      { q: 'Ô 7 trong khung thiết kế 8 ô là ___ kiểm soát của con người.', o: ['Điểm', 'Màu', 'Tiền'], a: 0, e: 'Điểm kiểm soát: ai duyệt, ai có quyền dừng.' }
    ] },
  { key: 'DULIEU', show: 'DỮ LIỆU', note: 'Nguyên liệu để AI học. Dữ liệu kém thì mô hình kém.',
    svg: '<rect width="400" height="300" fill="#f0fdf4"/><g font-family="Courier New" font-size="16" fill="#86efac"><text x="14" y="30">0101 1100 0110</text><text x="250" y="290">1011 0010</text><text x="290" y="40">0110</text></g>' +
      '<g transform="translate(140 60)"><ellipse cx="60" cy="20" rx="60" ry="20" fill="#0d9488"/><path d="M0 20v40c0 11 27 20 60 20s60-9 60-20V20c0 11-27 20-60 20S0 31 0 20z" fill="#14b8a6"/><path d="M0 70v40c0 11 27 20 60 20s60-9 60-20V70c0 11-27 20-60 20S0 81 0 70z" fill="#0d9488"/><path d="M0 120v40c0 11 27 20 60 20s60-9 60-20v-40c0 11-27 20-60 20S0 131 0 120z" fill="#14b8a6"/></g>' +
      '<g transform="translate(24 120)"><rect width="96" height="80" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="14" y="50" width="12" height="20" fill="#f97316"/><rect x="32" y="34" width="12" height="36" fill="#2563eb"/><rect x="50" y="20" width="12" height="50" fill="#16a34a"/><rect x="68" y="40" width="12" height="30" fill="#db2777"/></g>' +
      '<g transform="translate(290 90)"><rect width="88" height="70" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><circle cx="26" cy="26" r="10" fill="#facc15"/><path d="M8 62l24-24 18 16 14-12 18 20z" fill="#22c55e"/></g>' +
      '<g transform="translate(296 186)"><path d="M10 0h50l16 16v56H10z" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><path d="M22 28h40M22 42h40M22 56h28" stroke="#94a3b8" stroke-width="4"/></g>' +
      '<g transform="translate(150 250)" fill="#a7f3d0"><rect width="16" height="16" rx="3"/><rect x="24" width="16" height="16" rx="3"/><rect x="48" width="16" height="16" rx="3"/><rect x="72" width="16" height="16" rx="3"/></g>',
    q: [
      { q: 'Bước đầu tiên của quy trình dữ liệu 5 bước là:', o: ['Thu thập', 'Chia tập', 'Cải thiện'], a: 0, e: 'Thu thập – làm sạch – cân bằng, đa dạng – chia tập – cải thiện.' },
      { q: 'Sửa các ảnh bị gắn nhầm nhãn thuộc bước:', o: ['Làm sạch', 'Thu thập', 'Chia tập'], a: 0, e: 'Làm sạch: bỏ trùng, sửa nhãn sai.' },
      { q: 'Giữ riêng khoảng 20% dữ liệu để…', o: ['Kiểm tra mô hình', 'Trang trí', 'Bán đi'], a: 0, e: 'Tập kiểm tra là dữ liệu mô hình chưa từng thấy.' },
      { q: 'Bộ ảnh toàn nền trắng thiếu điều gì?', o: ['Đa dạng', 'Số lượng', 'Tên tệp'], a: 0, e: 'Gặp nền tối mô hình sẽ đoán sai.' },
      { q: 'Bảng điểm cả lớp có nên đưa vào dữ liệu dự án?', o: ['Không', 'Có', 'Chỉ khi nhiều'], a: 0, e: 'Dữ liệu cá nhân, không cần thiết.' }
    ] }
],

/* ---------- GIẢI Ô CHỮ ----------
   a: đáp án viết liền, không dấu; p: vị trí (tính từ 0) của chữ thuộc hàng từ khoá */
crossword: [
  { key: 'KIEMTHU', show: 'KIỂM THỬ', clue: 'Việc nhóm bạn làm với sản phẩm mẫu của nhóm em ở tiết 11 (2 tiếng).',
    rows: [
      { a: 'KIEMCHUNG', show: 'KIỂM CHỨNG', p: 0, c: 'Đối chiếu kết quả AI với nguồn chính thống (9 chữ cái).' },
      { a: 'MINHBACH', show: 'MINH BẠCH', p: 1, c: 'Khía cạnh đạo đức: người dùng biết đang tương tác với AI (8 chữ cái).' },
      { a: 'DEAN', show: 'ĐỀ ÁN', p: 1, c: 'Tài liệu tuyển sinh chính thức của cơ sở đào tạo (4 chữ cái).' },
      { a: 'MOHINH', show: 'MÔ HÌNH', p: 0, c: 'Thứ được tạo ra sau khi huấn luyện, dùng để dự đoán (6 chữ cái).' },
      { a: 'TACTU', show: 'TÁC TỬ', p: 0, c: 'Hệ thống AI tự lập kế hoạch và làm chuỗi hành động (5 chữ cái).' },
      { a: 'HUANLUYEN', show: 'HUẤN LUYỆN', p: 0, c: 'Việc làm hai vòng trên Teachable Machine ở CĐ4 (9 chữ cái).' },
      { a: 'DULIEU', show: 'DỮ LIỆU', p: 1, c: 'Nguyên liệu để AI học (6 chữ cái).' }
    ] },
  { key: 'CHOTCHAN', show: 'CHỐT CHẶN', clue: 'Thứ em đặt trước những hành động có tác động của tác tử AI (2 tiếng).',
    rows: [
      { a: 'CONGBANG', show: 'CÔNG BẰNG', p: 0, c: 'Khía cạnh đạo đức: không thiên lệch với nhóm người nào (8 chữ cái).' },
      { a: 'CHAMDIEM', show: 'CHẤM ĐIỂM', p: 1, c: 'Việc em làm với công cụ AI theo 8 tiêu chí ở CĐ3 (8 chữ cái).' },
      { a: 'BONBEN', show: 'BỐN BÊN', p: 1, c: 'Phát triển, cung cấp, triển khai, sử dụng: trách nhiệm của ___ (6 chữ cái).' },
      { a: 'TRIENKHAI', show: 'TRIỂN KHAI', p: 0, c: 'Bên ___: dùng hệ thống AI trong công việc, ví dụ nhà trường (9 chữ cái).' },
      { a: 'CANBANG', show: 'CÂN BẰNG', p: 0, c: 'Bước 3 của quy trình dữ liệu: ___ và đa dạng hoá (7 chữ cái).' },
      { a: 'PHEDUYET', show: 'PHÊ DUYỆT', p: 1, c: 'Con người làm việc này trước khi tác tử AI gửi thư thay em (8 chữ cái).' },
      { a: 'NGOAILE', show: 'NGOẠI LỆ', p: 3, c: 'Loại ca kiểm thử khó: không dấu, ngoài phạm vi, lách quy tắc (7 chữ cái).' },
      { a: 'ANTOAN', show: 'AN TOÀN', p: 1, c: 'Khía cạnh đạo đức: không gây hại, có phương án khi AI sai (6 chữ cái).' }
    ] }
],

/* ---------- ĐUỔI HÌNH BẮT CHỮ ---------- */
rebus: [
  { e: ['🤖', '📋', '▶️'], a: 'TÁC TỬ AI', h: 'AI tự lập kế hoạch rồi tự làm chuỗi việc.' },
  { e: ['🚧', '✋'], a: 'CHỐT CHẶN', h: 'Điểm dừng chờ con người duyệt.' },
  { e: ['🏷️', '🎞️'], a: 'GẮN NHÃN', h: 'Việc bắt buộc với video AI mô phỏng người thật.' },
  { e: ['🧪', '✅', '❌'], a: 'KIỂM THỬ', h: 'Chạy thử nhiều ca để tìm lỗi.' },
  { e: ['🔍', '📄', '✅'], a: 'KIỂM CHỨNG', h: 'Đối chiếu kết quả AI với nguồn chính thống.' },
  { e: ['⚖️', '📊'], a: 'CÂN BẰNG', h: 'Số mẫu các nhãn tương đương nhau.' },
  { e: ['📄', '🎓'], a: 'ĐỀ ÁN', h: 'Nguồn tuyển sinh chính thức của trường.' },
  { e: ['🪟', '🔎'], a: 'MINH BẠCH', h: 'Người dùng biết đang dùng AI, biết giới hạn.' },
  { e: ['⚠️', '⬆️'], a: 'RỦI RO CAO', h: 'Có thể gây thiệt hại đáng kể tới quyền, lợi ích hợp pháp.' },
  { e: ['👤', '🔁'], a: 'TRONG VÒNG LẶP', h: 'Con người ___: duyệt từng quyết định.' },
  { e: ['✂️', '📊', '🧪'], a: 'TẬP KIỂM TRA', h: 'Phần dữ liệu giữ riêng, mô hình chưa từng thấy.' },
  { e: ['📝', '🤖', '5️⃣'], a: 'KHAI BÁO', h: '5 mục bắt buộc kèm sản phẩm có dùng AI.' },
  { e: ['🎯', '❓', '🌀'], a: 'NGOẠI LỆ', h: 'Ca kiểm thử khó: không dấu, ngoài phạm vi.' },
  { e: ['🏫', '🛠️'], a: 'TRIỂN KHAI', h: 'Bên ___: nhà trường dùng AI trong công việc.' }
],

/* ---------- LẬP TRÌNH ROBOT ----------
   S: xuất phát · G: mô hình (đích) · #: tường · x: dữ liệu cá nhân (không thu) · *: dữ liệu sạch cần thu */
robot: [
  { t: 'Thu thập dữ liệu sạch', tip: 'Bước 1 · Thu thập: chỉ nhặt dữ liệu đúng mục đích, tránh ô dữ liệu cá nhân.', map: ['S..#.', '##.#.', '...*.', '.#x#.', '...#G'] },
  { t: 'Ba loại dữ liệu', tip: 'Bước 3 · Cân bằng: lấy đủ từng loại dữ liệu rồi mới mang về huấn luyện mô hình.', map: ['S.#...', '..#.#*', '.*....', '#.x.#.', '..#.#.', '*...xG'] },
  { t: 'Né dữ liệu cá nhân', tip: 'Bước 4 · Kiểm thử trước khi chạy thật: một bước sai là nhặt phải dữ liệu cá nhân.', map: ['S...#...', '.##.#.*.', '..*...#.', '#.##.x..', '..x.#.#.', '*.#.....', '.#...x.G'] },
  { t: 'Về tới mô hình', tip: 'Con người đặt mục tiêu và duyệt kết quả; robot chỉ làm đúng chuỗi lệnh em ghép.', map: ['S.x..*.', '#...#..', '.*#.#x.', '..#....', 'x...#*.', '*.#.x..', '..#...G'] }
]
};
