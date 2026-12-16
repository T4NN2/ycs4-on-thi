# YCS4 — Công cụ Ôn thi Kết thúc Học phần (Răng Hàm Mặt — ĐH Phenikaa)

Nền tảng web ôn tập kết thúc học phần **Y cơ sở 4 (YCS4)** dành cho sinh viên **Khoa Răng Hàm Mặt — Trường Đại học Phenikaa**, chạy hoàn toàn độc lập (offline-ready, không phụ thuộc CDN bên ngoài, hoạt động mượt mà cả qua `http://localhost` lẫn mở trực tiếp `file://`).

- **Thư mục tài liệu gốc Google Drive**: [Mở thư mục bài giảng YCS4](https://drive.google.com/drive/folders/1sYW-DbtcJARX3aT5vOegoEIXF5xtFukt)

---

## 1. Cấu trúc 4 Phân môn YCS4

| Mã (`id`) | Phân môn | Tệp dữ liệu | Nội dung cốt lõi |
| :--- | :--- | :--- | :--- |
| `slb` | **Sinh lý bệnh** | `data/slb.js` | Cơ chế bệnh sinh tạo hồng cầu, tuần hoàn, hô hấp, tiêu hóa và gan mật. |
| `hsls` | **Hóa sinh lâm sàng** | `data/hsls.js` | Tổng quan HSLS, hóa sinh gan mật, rối loạn lipid máu, tim mạch, đái tháo đường, thận, chuyển hóa acid amin và sinh tổng hợp protein. |
| `duocly` | **Dược lý** | `data/duocly.js` | Kháng sinh, kháng nấm, thuốc TKTV, thuốc tăng huyết áp, giảm đau opioid, thuốc gây mê - gây tê, thuốc ngủ & RLTT, rối loạn chuyển hóa và đông máu. |
| `gpb` | **Bệnh học & Giải phẫu bệnh** | `data/gpb.js` | Bệnh học hạch bạch huyết, ung thư dạ dày, viêm - loét dạ dày, viêm khớp dạng thấp, bệnh Basedow, viêm phổi và xơ vữa động mạch. |

---

## 2. Cách khởi chạy nhanh

### Cách 1: Mở trực tiếp không cần cài đặt (`file://`)
Nháy đúp mở trực tiếp tệp `index.html` bằng bất kỳ trình duyệt hiện đại nào (Chrome, Safari, Edge, Firefox). Toàn bộ dữ liệu được nạp qua `<script src="data/*.js">` nên không gặp lỗi chặn CORS khi dùng ngoại tuyến.

### Cách 2: Chạy qua máy chủ HTTP nội bộ (`localhost`)
```bash
cd /Users/tann/.gemini/antigravity/scratch/ycs4-on-thi
python3 -m http.server 8765
```
Sau đó mở trình duyệt tại địa chỉ: `http://127.0.0.1:8765/index.html`

---

## 3. Các tính năng chính

1. **Tổng quan (Dashboard)**:
   - Theo dõi tiến độ đọc đề cương, số Flashcards đã thuộc, độ chính xác trắc nghiệm, số câu trong Ngân hàng câu sai và lịch sử điểm thi thử.
   - Đề xuất tự động **"Bài cần ưu tiên ôn lại"** dựa trên tỷ lệ sai và tiến độ đọc bài.
   - Sao lưu & Khôi phục tiến độ học tập ra tệp `.json` (`Xuất / Nhập tiến độ`).
2. **Đề cương Trọng tâm (Study Guide)**:
   - Lọc theo phân môn và tìm nhanh tên bài giảng.
   - Trình bày mục tiêu học tập, tổng quan cốt lõi, các mục kiến thức có bảng so sánh / ngưỡng xét nghiệm, hộp **Trọng tâm thi & Liên hệ lâm sàng** và liên kết mở trực tiếp tệp PDF/DOCX/PPTX gốc trên Google Drive.
3. **Flashcards Thông minh (Active Recall / SRS)**:
   - Lật thẻ 3D mượt mà, lọc theo Phân môn, Bài học, Tag hoặc trạng thái nhớ (`Tất cả`, `Chưa học`, `Cần ôn lại`, `Đã thuộc`), hỗ trợ trộn thẻ ngẫu nhiên (`Shuffle`).
4. **Luyện tập Trắc nghiệm (Practice Quiz — Phản hồi tức thì)**:
   - Tùy chỉnh phân môn, bài học, loại câu (`Lý thuyết` / `Ca lâm sàng`), độ khó, số câu và đảo câu/đáp án (tự động ánh xạ chính xác `answerIndex`).
   - Chấm đáp án tức thì, hiện giải thích chi tiết, gắn sao đánh dấu (`★`) và tự động đưa câu làm sai vào **Ngân hàng câu sai**.
5. **Thi thử Kết thúc Học phần (Timed Mock Exam Simulator)**:
   - **Đề chuẩn YCS4**: `60 câu — 45 phút` (rút phân tầng cân bằng ~15 câu/phân môn, rải đều qua tất cả các bài giảng).
   - **Đề tổng hợp chuyên sâu**: `100 câu — 75 phút` (~25 câu/phân môn).
   - **Đề kiểm tra theo phân môn**: `30 câu — 25 phút`.
   - Đồng hồ đếm ngược thời gian thực, bảng điều hướng câu hỏi, đặt cờ xem lại (`⚑`), tự động nộp khi hết giờ, chấm điểm **thang 10**, phân tích chi tiết theo từng phân môn & từng bài giảng (cảnh báo các bài `< 60%` cần ôn lại ngay).
6. **Ngân hàng câu sai & Đánh dấu**:
   - Ôn tập chuyên sâu các câu từng làm sai hoặc các câu đã gắn sao (`★`), cho phép thử chọn lại đáp án trực tiếp hoặc gom thành đề luyện tập riêng đến khi thuộc vững.
7. **Tìm kiếm toàn học phần tức thì (`⌘K` / `Ctrl + K`)**:
   - Hỗ trợ tìm cả tiếng Việt **có dấu và không dấu** trên toàn bộ tên bài, đề cương, bảng biểu, trọng tâm lâm sàng, flashcards và câu hỏi trắc nghiệm.

---

## 4. Hệ thống phím tắt

| Ngữ cảnh | Phím tắt | Tác dụng |
| :--- | :--- | :--- |
| **Toàn cục** | `⌘K` / `Ctrl + K` | Mở nhanh hộp thoại Tìm kiếm toàn học phần |
| **Tìm kiếm** | `↑` / `↓` / `Enter` / `Esc` | Di chuyển kết quả, mở ngay ngữ cảnh hoặc đóng hộp thoại |
| **Flashcards** | `Space` / `Enter` | Lật mặt trước / mặt sau của thẻ |
| **Flashcards** | `1` / `2` / `3` | Đánh giá: `1` Chưa thuộc · `2` Nhớ mang máng · `3` Đã thuộc |
| **Flashcards** | `←` / `→` | Chuyển thẻ trước / thẻ tiếp theo |
| **Trắc nghiệm** | `1-4` hoặc `A-D` | Chọn đáp án A / B / C / D |
| **Trắc nghiệm** | `S` · `←` / `→` / `Enter` | Gắn sao `★` · Chuyển câu trước / câu tiếp theo |
| **Phòng Thi thử** | `1-4` hoặc `A-D` | Chọn / đổi phương án trả lời |
| **Phòng Thi thử** | `F` · `←` / `→` | Đặt cờ xem lại `⚑` · Chuyển câu trước / câu tiếp theo |

---

## 5. Kiến trúc tệp tin

```text
ycs4-on-thi/
├── index.html      # Giao diện khung HTML5, nạp data/*.js trước app.js
├── styles.css      # Hệ thống giao diện Y khoa hiện đại (Light & Dark mode, responsive)
├── app.js          # Logic chuẩn hóa dữ liệu, SRS, Trắc nghiệm, Thi thử, Tìm kiếm & localStorage
├── README.md       # Tài liệu hướng dẫn sử dụng
└── data/
    ├── slb.js      # Học liệu Sinh lý bệnh
    ├── hsls.js     # Học liệu Hóa sinh lâm sàng
    ├── duocly.js   # Học liệu Dược lý
    └── gpb.js      # Học liệu Bệnh học & Giải phẫu bệnh
```
