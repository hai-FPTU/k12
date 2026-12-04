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

## Hoạt động mới cho Khối 12

### Viết riêng cho Khối 12 (`js/k12.js`)

- **Tác tử AI cần duyệt** (CĐ1)
  - Em đặt chốt chặn cho 10 hành động của tác tử AI: tự động, dừng chờ duyệt, hoặc không cho làm.
  - Sau đó chạy thử tác tử; đến các bước cần duyệt, em phải bấm duyệt.
  - Cuối bài tải được bảng điểm kiểm soát.
- **Phiếu phân tích tình huống** (CĐ2)
  - 4 tình huống, mỗi tình huống đi qua 4 bước: khía cạnh đạo đức → mức rủi ro theo Điều 9 → bên chịu trách nhiệm chính → biện pháp.
  - Cuối bài tải được phiếu.
- **Chấm công cụ AI** (CĐ3)
  - 3 công cụ giả định: ôn thi, giải bài, hướng nghiệp.
  - Em chấm theo 8 tiêu chí, đối chiếu với gợi ý của giáo viên, rồi đưa ra khuyến nghị sử dụng.
  - Cuối bài tải được phiếu chấm.
- **Phòng kiểm thử chéo** (CĐ5)
  - Chọn ít nhất 5 ca kiểm thử, trong đó có ít nhất 2 ca ngoại lệ.
  - Chấm Đạt hoặc Không đạt cho phiên bản 1, chọn cách sửa trúng nguyên nhân, rồi chạy phiên bản 2.
  - Cuối bài có bảng so sánh trước – sau và tải được phiếu kiểm thử.
- **Kéo thả phân loại**
  - Ba mô hình kiểm soát.
  - Sáu khía cạnh đạo đức.
  - Ba mức rủi ro theo Luật.
  - Trách nhiệm của bốn bên.
  - Bốn cách kiểm chứng.
  - Quy trình dữ liệu 5 bước.
- **Nối cặp:** chọn nền tảng cho từng việc.

### Lấy từ bản chung, chỉnh cho Khối 12

- **Vòng đời 8 giai đoạn** (`js/yccd.js`).
- **Huấn luyện hai vòng**, có đo trên tập kiểm tra (`js/hoatdong.js`).
- **Soi câu trả lời AI**, có thêm tình huống tuyển sinh (`js/hoatdong.js`).
- **Khai báo AI** (`js/hoatdong.js`).
- **Xưởng thiết kế 8 ô** (`js/hoatdong.js`).
- **Prompt Lab:** đổi chủ đề sang Khí lí tưởng, Vật lí 12.

## Sửa nội dung

Toàn bộ nội dung nằm trong `js/data.js`.

- Muốn ghi tên trường: điền `site.school`.
- Muốn đổi căn cứ: sửa `program.basis`.
- Các mức rủi ro trong bài luyện là gợi ý lập luận theo Điều 9. Mức chính thức căn cứ Danh mục hệ thống rủi ro cao do Thủ tướng Chính phủ ban hành.

Tiến độ của học sinh được lưu trong trình duyệt (localStorage, khoá `giaoducai-k12-v1`).
