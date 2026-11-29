# Phòng đọc: Nghệ thuật quyến rũ

Trang web một file (`index.html`) giúp đọc cuốn *Nghệ thuật quyến rũ* (Robert Greene, bản dịch Nguyễn Thị Kim Anh) hiệu quả hơn.

- **Văn bản gốc giữ nguyên**: người đọc chọn file PDF của mình; trang tách 46 phần (Mở đầu, 9 kiểu người quyến rũ, 18 loại nạn nhân, 4 giai đoạn, 24 bước, 2 phụ lục) ngay trong trình duyệt và lưu vào IndexedDB. Repo **không** chứa văn bản sách.
- Mục lục có lọc không dấu, tiến độ từng chương, nhớ vị trí đọc.
- Tìm kiếm Ctrl/⌘ K: nhảy đến chương theo tên hoặc số bước, tìm toàn văn (gõ không dấu cũng được).
- Bôi đen để đánh dấu, ghi chú, hoặc hỏi Claude về đoạn đó; Sổ tay gom mọi ghi chú.
- Cuối mỗi phần: Tóm tắt, Đàm đạo (câu hỏi suy ngẫm, tự lưu), Phản biện, Câu đố, Trò chuyện với Claude (khi mở trong claude.ai).
- Trắc nghiệm "Bạn là chiếc bóng nào?".

## Sửa nội dung

- `src/guide.js`: tóm tắt, ý chính, câu hỏi, phản biện, câu đố cho từng phần.
- `src/app.html`: giao diện và trình tách PDF.
- Chạy `python3 build.py` để tạo lại `index.html`.

Mở `index.html` trực tiếp bằng trình duyệt là dùng được (cần mạng để tải pdf.js và font). Riêng tính năng trò chuyện với Claude chỉ hoạt động trên bản đã đăng lên claude.ai.
