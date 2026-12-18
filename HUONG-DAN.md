# AutoCut Travel: tự dựng vlog du lịch 20–30 giây

## Mở app trên máy tính (Mac)
1. Nhấp đúp vào **Mo-AutoCut.command**. Lần đầu macOS có thể hỏi, hãy chọn *Mở*. Nếu bị chặn, bấm chuột phải vào file → *Mở*.
2. Trình duyệt sẽ mở địa chỉ `http://localhost:5173`. Nên dùng Chrome, Edge hoặc Safari.
3. Kéo thả toàn bộ video của chuyến đi vào, kèm 1 file nhạc MP3/M4A nếu có. App sẽ tự xem từng clip rồi dựng video.
4. Bấm **⬇️ Tải video** để lưu file MP4 1080×1920.

Lần đầu tiên app tải bộ AI nhận diện cảnh, khoảng 85 MB. Từ lần sau app chạy không cần mạng.

## Sau khi app dựng xong
- **Nhãn sai?** Bấm vào nhãn dưới clip (🏠 Rời nhà, 🚗 Lên xe, 🍜 Ăn uống…) để đổi, rồi bấm **🎬 Dựng lại**. Chọn **🚫 Bỏ qua** để loại một clip khỏi video.
- **🔀 Phương án khác**: giữ nguyên trình tự nhưng chọn đoạn khác, mở đầu khác và tông màu khác.
- **⚙️ Tùy chỉnh**: địa điểm (hiện chữ to ở đầu), dòng kết, độ dài 20–30 giây, tông màu, nhịp cắt, khung hình. App nhớ các tùy chỉnh cho lần sau.

## App tự động làm gì
- **Xếp theo hành trình**: Rời nhà → Lên xe → Di chuyển → Ven đường → Tới nơi → Nhận phòng. Sau đó các cảnh đi chơi, ăn uống, ngắm cảnh và phố khuya được xếp theo giờ quay từ sáng đến tối. Giai đoạn nào không có clip thì bỏ qua. Chuyến đi nhiều ngày được gộp thành một ngày mẫu.
- **Chọn cảnh đẹp**: ưu tiên cảnh nét, đủ sáng, người quay lưng hoặc mặt sáng đẹp. Tránh cảnh rung, tối, mặt thiếu sáng.
- **Mở đầu bằng cảnh đẹp nhất** (khoảng 1,5 giây), kèm tên địa điểm và ngày quay.
- **Cắt đúng nhịp nhạc**: app tự tìm đoạn sôi động nhất của bài nhạc. Phần lớn là cắt thẳng; dùng chuyển mờ khi vào cảnh ngắm cảnh hoặc phố đêm.
- **Tốc độ**: cảnh di chuyển tua nhanh 2×, cảnh ven đường 1,5×, cảnh ngắm cảnh chậm 0,8×.
- **Tông màu tự động**: ban ngày chọn tông theo nhạc (nhạc nhanh → tươi trong, nhạc vừa → ấm nắng, nhạc chill → film); hoàng hôn → ấm nắng; ban đêm → neon.

## Dùng trên điện thoại
Điện thoại chỉ cài được app (Thêm vào Màn hình chính) khi app nằm trên một địa chỉ **https**. Cách miễn phí và dùng lâu dài là đưa thư mục này lên GitHub Pages, Netlify hoặc Cloudflare Pages, sau đó mở địa chỉ đó trên điện thoại → Chia sẻ → *Thêm vào MH chính*.

## Muốn chạy độc lập hoàn toàn (tuỳ chọn)
Chạy `node tai-offline.mjs` trong thư mục này. Lệnh này tải thư viện AI và mô hình (khoảng 107 MB) vào thư mục app. Sau đó app không cần CDN hay Hugging Face nữa, kể cả khi trình duyệt xoá bộ nhớ đệm.

## Lưu ý
- Video được dựng theo thời gian thực: video 25 giây mất khoảng 25 giây. Giữ tab đang mở trong lúc dựng.
- Âm thanh xuất ra chỉ có nhạc nền bạn thả vào. Không có nhạc thì video im lặng, bạn có thể thêm nhạc trend khi đăng TikTok.
- Giờ quay được đọc từ dữ liệu bên trong file video (iPhone và đa số điện thoại Android đều có). Nếu file bị mất dữ liệu này, ví dụ khi gửi qua Zalo hoặc Messenger, app sẽ đoán buổi sáng hay tối theo hình ảnh.
