# Giáo dục trí tuệ nhân tạo – Khối 12

Tài liệu tương tác (HTML, CSS, JavaScript thuần, không cần máy chủ, chạy offline) cho chương trình
**Giáo dục AI – Khối 12: Đánh giá và thiết kế giải pháp AI có trách nhiệm**. Chương trình có 12 tiết, chia 3 buổi và 5 chuyên đề, bám 4 mạch của Khung nội dung giáo dục AI (QĐ 2422/QĐ-BGDĐT).
Đây là bản chung, không gắn tên trường.

## Các mục

| Mục | Đường dẫn | Nội dung |
|---|---|---|
| Trang chủ | `#home` | 5 chuyên đề theo 4 mạch, lối tắt tới các hoạt động chính, quy trình 4 bước, 5 bước khi gặp sự cố, cẩm nang, kênh hỗ trợ |
| Chương trình | `#yccd` | Mục tiêu, lộ trình 3 buổi, bảng chuyên đề × chủ đề theo Khung × sản phẩm minh chứng. Học sinh **tự đánh giá 4 mạch**. Kèm mẫu khai báo AI 5 mục và phần cho giáo viên (căn cứ, tổ chức, 7 công cụ, an toàn, xử lí sự cố, công bằng tiếp cận, đánh giá) |
| Bài học | `#baihoc` | 6 bài: CĐ1, CĐ2, CĐ3, CĐ4 và CĐ5 (chia 2 phần) |
| Thực hành | `#thuchanh` | 34 hoạt động xếp theo 5 chuyên đề và nhóm ôn tập. Có thêm 3 thử thách tính điểm với phiếu nhận thưởng và Rung chuông vàng |
| Cẩm nang | `#camnang` | Sách lật 18 trang |
| Pháp luật | `#phapluat` | Thẻ luật và đề luyện, có thêm câu hỏi về Điều 9 (ba mức rủi ro) và khái niệm bên triển khai |
| Chứng nhận | `#chungnhan` | Giấy xác nhận (cần 5/6 bài học và 8 hoạt động) kèm 5 cam kết cá nhân |

## Thực hành: 37 hoạt động bám 5 chuyên đề

Mọi hoạt động đều dùng nội dung chương trình Khối 12. Các bài an toàn thông tin chung của lớp 10 (soi tin nhắn lừa đảo, soi ảnh deepfake, đoán từ tiếp theo, có AI hay không) đã được bỏ.

| Nhóm | Hoạt động (kiểu chơi) |
|---|---|
| Thử thách tính điểm | Thật hay Giả (28 câu Khối 12) · Leo thang AI (30 câu, 12 nấc) · Tình huống AI 25 giây (thay cho Điện thoại báo động: tác tử AI, chấm bài, tuyển sinh, dự án) · Rung chuông vàng |
| CĐ1 | Vòng đời 8 giai đoạn (phân tích) · Ba mô hình kiểm soát (kéo thả) · Tác tử AI cần duyệt (mô phỏng) · **Ghép hình sơ đồ** (ghép hình 3 màn) |
| CĐ2 | **Soi màn hình sản phẩm AI** (tìm điểm trong hình: chatbot tuyển sinh, ứng dụng ôn thi, nhật kí tác tử, video AI) · Sáu khía cạnh, Ba mức rủi ro, Bốn bên (kéo thả) · Phiếu phân tích tình huống · Ảnh AI sửa mà không gắn nhãn (tìm điểm khác biệt) · Truy nguyên nhân sai lệch (nối cặp) · Đạo đức khi thiết kế |
| CĐ3 | Chấm công cụ AI (8 tiêu chí) · Bốn cách kiểm chứng (kéo thả) · Soi câu trả lời AI · Trang chính thức hay giả? (trang tuyển sinh, công cụ) · Prompt Lab (Vật lí 12) |
| CĐ4 | Quy trình dữ liệu 5 bước (kéo thả) · Huấn luyện hai vòng · **Dạy AI phân loại câu hỏi ôn thi** (huấn luyện thật Nhận biết – Vận dụng) · **Robot thu thập dữ liệu** (tìm đường) · Dữ liệu nào dùng cho dự án? · Chọn nền tảng (nối cặp) |
| CĐ5 | Xưởng thiết kế 8 ô · Phòng kiểm thử chéo · Khai báo AI · Các bước làm dự án (sắp thứ tự) |
| Ôn tập | **Lật thẻ ghép đôi** · **Xếp chữ thành câu** · Ô chữ KIỂM THỬ, CHỐT CHẶN · Đuổi hình bắt chữ · Đoán chữ · Vượt chướng ngại vật · **Mê cung dự án AI** · Nối khái niệm · Đoán hình phóng to · Xử lí tình huống |

Mã nguồn: hoạt động riêng Khối 12 ở `js/k12.js`; hoạt động dùng chung (khai báo, soi câu trả lời, huấn luyện, xưởng thiết kế) ở `js/hoatdong.js`; dữ liệu trò chơi ở `js/data.js`, `js/arena-data.js`, `js/games2-data.js`, `js/games3-data.js`.

## Sửa nội dung

Toàn bộ nội dung nằm trong `js/data.js`.

- Muốn ghi tên trường: điền `site.school`.
- Muốn đổi căn cứ: sửa `program.basis`.
- Các mức rủi ro trong bài luyện là gợi ý lập luận theo Điều 9. Mức chính thức căn cứ Danh mục hệ thống rủi ro cao do Thủ tướng Chính phủ ban hành.

Tiến độ của học sinh được lưu trong trình duyệt (localStorage, khoá `giaoducai-k12-v1`).
