# Ai Là Gián Điệp?

Game web suy luận dành cho một quản trò và nhóm 3–30 người, thay thế hoàn toàn Lucky Gift Claw Machine.

## Chơi
1. Nhập số người, tên từng người, thời gian hỏi, thời gian thảo luận, số gián điệp và từ khóa.
2. Chọn gián điệp bằng cách nhấn vào ô tên, sau đó đọc luật được cập nhật theo thiết lập. Sau khi xác nhận, quản trò cho từng người lần lượt xem riêng vai trò/từ khóa.
3. Máy chọn ngẫu nhiên người bắt đầu vòng hỏi. Người đó chọn một người chưa được hỏi và đặt câu hỏi dạng A/B bằng lời nói. Quản trò chỉ ghi nhận A hoặc B; lịch sử hiển thị trên thẻ người chơi. Người trả lời chọn A/B rồi hỏi người tiếp theo. Người cuối hỏi lại người mở đầu.
4. Hai lượt chất vấn tự do: chỉ định một người hỏi và một người trả lời trong mỗi lượt. Lưu nội dung hỏi đáp.
5. Thảo luận bằng bộ đếm ngược. Bình chọn đúng số người bằng số gián điệp và xem kết quả.

Phe biết từ khóa thắng khi chọn đúng tất cả gián điệp, nếu không phe gián điệp thắng.

## Triển khai
Repo là web tĩnh với duy nhất file `index.html`, chứa toàn bộ CSS và JavaScript, không cần cài package, backend hay database.

- **GitHub Pages**: Settings → Pages → Deploy from a branch → main / root.
- **Vercel**: import repository; framework preset `Other`, không cần build command; output root.

Game chạy trên **một thiết bị quản trò**. Game không tự gửi tin nhắn/nhân vật cho thiết bị khác; quản trò cần đưa màn hình riêng cho từng người hoặc gửi thông tin bằng kênh bên ngoài.

Lưu bằng `sessionStorage` trong cùng tab, không đồng bộ nhiều máy. Đóng tab/xóa dữ liệu sẽ mất ván chơi.

## Video hướng dẫn
Đặt URL trực tiếp của video MP4/WebM vào biến `GUIDE_VIDEO_URL` trong `index.html`. Khi chưa có URL, game hiển thị thông báo chờ video.
