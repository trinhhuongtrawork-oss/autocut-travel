# Prompt: AutoCut Travel — chế độ Du lịch

> **Cập nhật 21/12/2026:** người dùng tự chọn đoạn 3–5 giây rồi bấm ghép. Xem `PROMPT-CHON-DOAN.md`; chỗ nào khác nhau thì theo file đó.

Hãy xây dựng ứng dụng **AutoCut Travel**: tự động dựng video vlog du lịch ngắn từ các clip quay trên máy người dùng. App có 2 chế độ, chuyển bằng thanh "✈️ Du lịch / 🛍️ Sản phẩm" ở đầu trang. Prompt này mô tả chế độ Du lịch; chế độ Sản phẩm xem `PROMPT-SAN-PHAM.md`.

## 1. Nền tảng
- Web app chạy offline (PWA), dung lượng nhỏ. Không thuê bao, không máy chủ riêng, dùng được vĩnh viễn.
- Chạy trên máy tính (Mac/Windows) và điện thoại; cài được ra màn hình chính điện thoại.
- Mọi xử lý diễn ra trên máy, không tải video lên đâu cả. Model AI tải một lần rồi lưu cache; có lệnh tải sẵn mọi thư viện để chạy offline hoàn toàn.
- Giao diện và toàn bộ chữ trong video bằng tiếng Việt.

## 2. Đầu vào và đầu ra
- **Đầu vào**: kéo thả hoặc chọn nhiều video, kèm 1 file nhạc nếu có. App tự làm hết phần còn lại.
- **Đầu ra**: video dài 20–30 giây (người dùng chọn được), 1080×1920 khung 9:16 cho TikTok/Reels. Có thêm khung 16:9 và 1:1.

## 3. Sắp xếp cảnh theo hành trình
- AI chạy ngay trên máy nhận diện nội dung từng clip, rồi xếp theo trình tự: Rời nhà → Lên xe → Di chuyển → Khung cảnh ven đường → Tới nơi → Nhận phòng/check-in → Đi chơi → Ăn uống → Ngắm cảnh → Dạo phố khuya. Giai đoạn nào không có clip thì bỏ qua.
- Từ lúc tới nơi, các cảnh xếp theo giờ quay từ sáng đến tối (đọc giờ quay trong dữ liệu file). File mất giờ quay thì đoán sáng/tối theo hình ảnh.
- Chuyến đi nhiều ngày được gộp thành một "ngày mẫu" liền mạch từ sáng đến tối.
- Mỗi clip có nhãn giai đoạn do AI đoán (🏠 Rời nhà, 🚗 Lên xe, 🍜 Ăn uống…). Bấm vào nhãn để sửa, hoặc chọn "Bỏ qua" để loại clip.
- Nút **Dựng lại** sau khi sửa. Nút **Phương án khác** giữ trình tự nhưng chọn đoạn khác, mở đầu khác, tông màu khác.

## 4. Chọn cảnh
- Ưu tiên cảnh nét, đủ sáng, bố cục đẹp; người quay lưng (không thấy mặt) hoặc mặt sáng đẹp. Tránh cảnh rung, mờ, tối, mặt thiếu sáng.
- Cảnh đẹp được giữ lâu hơn, nhưng vẫn đúng trình tự hành trình.
- Không lặp lại cùng một đoạn. Tư liệu ít thì kéo dài cảnh và làm chậm nhẹ.

## 5. Nhạc và nhịp
- Chỉ dùng file nhạc người dùng thả vào (MP3/M4A). Không tự tạo nhạc, không lấy nhạc từ link TikTok.
- App tìm đoạn sôi động nhất của bài, đo BPM, cắt cảnh đúng nhịp; nhạc nhỏ dần ở cuối.
- Không có nhạc thì video im lặng, để người dùng thêm nhạc trend khi đăng.
- Nhịp cắt: tự động theo nhạc, hoặc chọn nhanh / vừa / chậm. Độ dài mỗi cảnh tự động theo nhạc.

## 6. Nối cảnh và hình ảnh
- **Ít hiệu ứng nhất có thể**: chọn điểm cắt để cuối cảnh trước khớp tự nhiên với đầu cảnh sau. Cụ thể: khớp hướng chuyển động, khớp màu và độ sáng, khớp bố cục, cắt khi máy đứng yên (bỏ đoạn rung lắc). Còn lại là cắt thẳng.
- Chỉ khi hai cảnh không nối tự nhiên được mới thêm hòa tan nhanh 0,2–0,3 giây.
- Điểm cắt đúng beat, nhưng được xê dịch ±1 beat nếu nhờ vậy điểm nối đẹp hơn.
- **Chống lặp**: hai cảnh liền nhau không lấy từ cùng một clip (trừ khi chỉ có 1 clip) và không na ná nhau (AI so hình).
- Chống rung nhẹ.
- **Dải điểm nối**: xem từng điểm nối và bấm để đổi kiểu nối (cắt thẳng / hòa tan).
- **Tốc độ**: cảnh di chuyển và ven đường tua nhanh, cảnh ngắm cảnh chậm nhẹ.
- **Tông màu**: Ấm nắng (golden hour), Tươi trong (Hàn Quốc), Film cổ điển, Tự động. Tự động chọn theo cảnh (ngày / hoàng hôn / đêm neon) và theo nhạc (nhanh → tươi, vừa → ấm, chill → film).
- **Mở đầu**: khoảng 1 giây cảnh đẹp nhất (hook), kèm tên địa điểm chữ to và ngày quay.
- **Kết thúc**: dòng kết kiểu "Hẹn gặp lại Đà Lạt 🌙".

## 7. Chữ trong video
Sửa được ngay trên app, có xem trước trực tiếp.

**Nội dung**
- Sửa được: địa điểm, tiêu đề mở đầu, dòng ngày, dòng kết, chữ từng giai đoạn.
- Chữ giai đoạn mặc định: "Xách balo lên 🎒", "Lên xe thôi!", "Trên đường đi", "Cảnh ven đường", "Tới rồi!", "Check-in ✨", "Đi chơi thôi", "Ăn gì đây 🍜", "Ngắm cảnh", "Phố đêm 🌃".
- Chữ riêng từng cảnh: gõ ngay dưới clip, hiện suốt cảnh đó.
- Góc màn hình hiện "📍 địa điểm · giờ quay".
- Ẩn/hiện riêng từng loại chữ: tiêu đề, ngày, chữ giai đoạn, chữ từng cảnh, chữ góc, dòng kết.

**Font**
- Khoảng 15 font tiếng Việt đủ dấu, chia 4 nhóm: hiện đại/sạch, đậm/nổi bật, viết tay/mềm mại, sang/cổ điển.
- Chọn 1 font cho tiêu đề và dòng kết, 1 font cho chữ phụ.

**Kiểu dáng**
- Màu chữ từ bảng có sẵn: trắng, kem, vàng nắng, cam đất, hồng pastel, xanh mint, xanh biển, đen.
- Thanh trượt chỉnh cỡ cho từng loại chữ.

**Vị trí và hiệu ứng**
- Vị trí tiêu đề: trên / giữa / dưới.
- Vị trí chữ giai đoạn: góc trên trái / giữa phía trên / giữa màn hình.
- Luôn tránh vùng bị nút TikTok che.
- 4 hiệu ứng chữ: hiện dần + trượt, gõ từng chữ, bật nảy theo nhịp nhạc, nền nhãn dán.

**Ghi nhớ:** nút đưa chữ và font về mặc định. App nhớ mọi lựa chọn cho lần sau.

## 8. Xuất và chia sẻ
- Xem lại video ngay trong app. Nút tải video, nút chia sẻ (gửi thẳng sang TikTok/Instagram, lưu vào app Ảnh trên điện thoại).
- Đưa app lên GitHub Pages (miễn phí, https) để cài lên điện thoại. Có cách chạy trên máy tính bằng một file nhấp đúp.
- Kèm hướng dẫn sử dụng và hướng dẫn cài lên điện thoại bằng tiếng Việt.

## Cách làm việc với tôi
Trước khi làm tính năng mới, hãy hỏi tôi bằng các câu trắc nghiệm có ô tích chọn, hỏi nhiều vòng cho đến khi tôi chọn "Đủ rồi". Sau đó tổng kết thành prompt, gửi tôi duyệt rồi mới làm.
