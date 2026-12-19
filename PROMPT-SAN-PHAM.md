# Prompt đã duyệt: Chế độ "Video sản phẩm KOC" trong AutoCut Travel (19/12/2026)

**Mục tiêu**: Thêm chế độ "Video sản phẩm" vào AutoCut Travel. App vẫn là web app offline (PWA), không server, dùng trên máy tính và điện thoại. Chế độ này tự dựng video giới thiệu sản phẩm cho KOC từ video quay trên máy, và người dùng nhập tay ít nhất có thể.

1. **Đầu vào**: thả cả thư mục hoặc nhiều file: video, 1 file nhạc, file giới thiệu nếu có (PDF/Word/ảnh/.txt). Tư liệu có thể là nhiều clip ngắn (5–30s) hoặc 1–2 clip dài; clip dài được tự chia thành các cảnh.
2. **Thông tin sản phẩm** (ưu tiên theo thứ tự):
   - OCR chữ trên bao bì trong video.
   - File giới thiệu trong thư mục, nếu có.
   - Form dự phòng 3 ô (Tên / 3 điểm nổi bật / Giá & ưu đãi), điền sẵn những gì đoán được; ô trống thì bỏ phần đó.
   - Không lấy thông tin từ link sàn. Màu thương hiệu lấy từ bao bì.
3. **Ngành hàng**: Mỹ phẩm/skincare, Đồ ăn/thực phẩm, Mẹ và bé. Mỗi ngành có bộ nhận diện cảnh và mẫu câu riêng; app tự đoán, người dùng đổi được.
4. **Chấm điểm cảnh**: nét, không rung, đủ sáng; sản phẩm rõ và chiếm khung; có động tác tay; đa dạng loại cảnh, không lặp.
5. **Nối cảnh** (ưu tiên theo thứ tự): khớp chuyển động → khớp vị trí và màu → cắt lúc tay/vật che lướt → crossfade 0,2s chỉ khi bắt buộc. Mọi điểm cắt rơi đúng beat.
6. **Nhạc**: chỉ dùng file người dùng thả; tắt tiếng gốc.
7. **Thời lượng**: thanh trượt 20–60s; kéo là dựng lại.
8. **Cấu trúc**: hook 2s → mỗi cảnh một điểm nổi bật khớp nội dung cảnh → cặp trước/sau đặt cạnh nhau, có nhãn → giá/ưu đãi và CTA "Giỏ hàng góc trái 🛒".
9. **Phụ đề**: mẫu câu tiếng Việt offline, 3 giọng văn (trẻ trung / review chân thật / sang trọng), chọn trước khi xuất. Chữ trên ô nền màu kiểu TikTok, màu theo thương hiệu, tự né sản phẩm/mặt người và vùng nút TikTok.
10. **Chỉnh tay**: sửa chữ/đổi câu, đổi/bỏ cảnh, nút "Phương án khác".
11. **Đầu ra**: 9:16 1080×1920, tự cân màu giữa các cảnh và giữ đúng màu sản phẩm, kèm caption đăng bài + hashtag.
12. **Kỹ thuật**: dùng lại CLIP, dò beat và bộ xuất video của AutoCut Travel; thêm OCR offline (vie+eng) và đọc PDF/Word; model tải một lần rồi lưu cache; giao diện tiếng Việt, có nút chuyển "Du lịch / Sản phẩm".
