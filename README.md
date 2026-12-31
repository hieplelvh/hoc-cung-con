# Học cùng Con – Luyện tập lớp 2

Trang chủ (`index.html`) để chọn môn. Mỗi môn nằm trong một thư mục riêng: `toan/`, `tieng-viet/`, `am-nhac/`.

## Toán

Trang luyện Toán lớp 2 (sách Kết nối tri thức với cuộc sống), năm học 2026–2027.

- Luyện hôm nay: 10 câu trộn phần con còn yếu; bài học kì 2 chỉ được trộn vào khi con đã mở trạm đó
- Bài mới học kì 2 (tuần 19–23): 6 trạm phép nhân, phép chia, bảng 2 và 5, lời văn, khối trụ và khối cầu; 10 phiếu theo tuần (hàm `phieu`)

Phần ôn học kì 1:

- 8 trạm luyện tập: số và tia số, bảng cộng trừ qua 10, cộng trừ có nhớ trong phạm vi 100, tên gọi trong phép tính, toán có lời văn, ki-lô-gam và lít, hình phẳng, đồng hồ và lịch
- Thi thử 40 phút, 4 đề ôn tập của cô và 12 đề luyện cùng khung
- 5 trò chơi: bắn bóng bay, lật thẻ ghép đôi, đua xe tính nhẩm, ếch nhảy tia số, vặn kim đồng hồ

Chỉ cần mở trang bằng trình duyệt, không cần cài đặt.

## Tiếng Việt

Bài mới học kì 2 (tuần 19–22): 8 phiếu theo tuần, 6 trạm, 4 bài nghe – viết, 4 đề viết đoạn; bài đọc tự soạn theo chủ điểm. Phần học kì 1 nằm ở "Ôn lại học kì 1".

## Tiếng Anh

Trang tiếng Anh ở `phat-am/`, mục luyện tập bài Scots ở `phat-am/scots/` (không có thẻ ở trang chủ). Thêm bài mới bằng cách thêm một khối vào đầu mảng trong `phat-am/scots/bai-hoc.js`, trang tự tạo thẻ từ, trò chơi và bài ôn.

Trang `phat-am/moi-ngay/` là phần học khoảng 10 phút mỗi ngày của hai bố con: ôn từ theo lịch giãn cách, nghe chép, đọc đuổi, đóng vai và câu nói trong nhà. Từ của con lấy từ `scots/bai-hoc.js`; từ của bố lấy từ `moi-ngay/noi-dung.js` và `tu-vung.js`; đoạn nghe, hội thoại cũng ở `moi-ngay/noi-dung.js`.

## Tài khoản phụ huynh và báo cáo

- Phụ huynh đăng nhập bằng email (nhận mã 6 số, không cần mật khẩu), tạo hồ sơ riêng cho từng con. Kết quả lưu theo tài khoản, mở máy nào cũng thấy.
- Game ghi lại con đúng, sai ở từng phần; trang môn học gợi ý "Luyện phần con còn yếu" và đánh dấu trạm cần luyện thêm.
- Mỗi tối (hoặc mỗi Chủ nhật) phụ huynh nhận mail báo cáo: thời gian luyện, số câu đúng, tỉ lệ từng phần và gợi ý ôn.
- Không đăng nhập vẫn chơi được như cũ, điểm lưu trên máy.

Phần máy chủ nằm ở `server/` (Google Apps Script). Cách cài: [server/HUONG-DAN.md](server/HUONG-DAN.md).
Các trang môn học dùng chung `common/hcc.js` (xem chú thích đầu tệp để gắn vào môn mới).

## Giao diện Tết 2027

`common/tet.js` bật cảnh Tết Đinh Mùi và lời chúc của bạn Dê Vàng, tự tắt sau Rằm tháng Giêng (20/2/2027). Sửa hoặc thêm lời chúc ở `WISH` và `RESULT` đầu tệp. Giao diện Giáng sinh cũ nằm ở `common/noel.js` trong commit e9df93a.
