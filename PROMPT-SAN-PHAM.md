# Prompt: AutoCut Travel — chế độ Sản phẩm (video KOC)

> **Cập nhật 21/12/2026:** người dùng tự chọn đoạn 3–5 giây rồi bấm ghép. Xem `PROMPT-CHON-DOAN.md`; chỗ nào khác nhau thì theo file đó.

Thêm vào **AutoCut Travel** chế độ **🛍️ Sản phẩm**: tự dựng video giới thiệu sản phẩm cho KOC từ video quay trên máy, người dùng nhập tay ít nhất có thể. Chế độ này là một trang riêng, chuyển qua lại với chế độ Du lịch bằng thanh "✈️ Du lịch / 🛍️ Sản phẩm". Nền tảng giữ như chế độ Du lịch (xem `PROMPT.md`):
- web app offline (PWA), không máy chủ;
- chạy trên máy tính và điện thoại;
- xử lý hoàn toàn trên máy;
- giao diện tiếng Việt.

## 1. Đầu vào
- Thả cả thư mục hoặc nhiều file:
  - video và ảnh sản phẩm;
  - 1 file nhạc;
  - file giới thiệu nếu có: PDF, Word, TXT, hoặc ảnh chụp nhiều chữ như screenshot trang sản phẩm hay tin nhắn Zalo.
- Tư liệu có thể là nhiều clip ngắn (5–30s) hoặc 1–2 clip dài. Clip dài được tự chia thành cảnh tại các điểm chuyển cảnh.
- Clip đặt tên `truoc.mp4` / `sau.mp4` được hiểu là cặp so sánh Trước/Sau.

## 2. Thông tin sản phẩm
**Nguồn**, theo thứ tự ưu tiên:
1. **Mô tả dán thẳng vào app** (cách chính, nhanh nhất). Có ô dán, nút 📋 Dán, nút Xoá, và nhận Cmd/Ctrl + V ở bất kỳ đâu trên trang.
   - Đọc được mô tả copy từ Shopee, TikTok Shop, Zalo: emoji đầu dòng, hashtag, chữ in hoa, tên dài kèm từ khoá, cả đoạn dồn một dòng.
   - Nhiều mức giá thì lấy giá đang bán, bỏ giá gốc, mức giảm và điều kiện đơn hàng.
   - Dán xong là điền các ô và cập nhật phụ đề ngay; báo rõ đã lấy được gì, còn thiếu gì.
2. **File giới thiệu trong thư mục**, bù chỗ mô tả dán còn thiếu. Lấy tên, 3 điểm nổi bật, giá và ưu đãi. Điểm nổi bật có thể ở dạng:
   - gạch đầu dòng;
   - dòng tiêu đề kiểu "Công dụng: …";
   - **viết liền trong câu/đoạn**, ngăn cách bằng dấu phẩy, chấm phẩy hoặc "và". Ví dụ "Sản phẩm giúp dưỡng ẩm dịu nhẹ, làm dịu da bé và ngừa hăm tã" được tách thành 3 ý.
3. **Chữ trên bao bì trong video** (OCR offline, tiếng Việt và tiếng Anh). App chọn khung cận sản phẩm rõ nhất và đọc vùng sản phẩm phóng to. Từ đó rút ra tên, dung tích, thành phần và công dụng in trên bao bì.
4. **Form dự phòng 3 ô**: Tên / 3 điểm nổi bật / Giá & ưu đãi. App điền sẵn những gì đọc được, kèm nhãn nguồn (📋 từ mô tả / 📄 từ file / 📷 từ bao bì). Ô để trống thì video bỏ phần đó.

**Quy tắc chung**
- Không lấy thông tin từ link sàn. Không bịa công dụng: chỉ dùng điều có trên bao bì, trong file, hoặc do người dùng gõ.
- Nút **🔄 Đọc lại file giới thiệu**: sau khi người dùng sửa file, app đọc bản mới nhất, điền lại các ô app tự điền và cập nhật phụ đề. Ô người dùng đã tự sửa được giữ nguyên.
  - Trình duyệt hỗ trợ quyền truy cập thư mục: đọc lại ngay.
  - Trình duyệt không hỗ trợ: mở hộp chọn để người dùng chọn lại file.
- Màu thương hiệu lấy tự động từ bao bì; người dùng đổi được.

## 3. Ngành hàng
- 3 ngành: Mỹ phẩm/skincare, Đồ ăn/thực phẩm, Mẹ và bé. Mỗi ngành có bộ loại cảnh, mẫu câu và hashtag riêng.
- App tự đoán ngành; người dùng đổi được.
- Mỗi cảnh có nhãn loại cảnh do AI đoán (mở hộp, cận sản phẩm, kết cấu, thoa/dùng thử, kết quả, nói chuyện…). Bấm vào nhãn để sửa, chọn Trước/Sau, hoặc 🚫 Bỏ.

## 4. Chọn cảnh
- Ưu tiên cảnh:
  - nét, không rung, đủ sáng;
  - sản phẩm rõ và chiếm khung lớn;
  - có động tác tay;
  - đa dạng loại cảnh.
- Cảnh mờ, tối hoặc rung được đánh dấu ⚠️ và mặc định bỏ qua.
- **Thứ tự cảnh cân bằng**: giữ các mốc mạch kể (giới thiệu → dùng thử → kết quả); trong cùng nhóm thì xếp theo độ mượt của mối nối.

## 5. Cắt và nối cảnh
**Điểm cắt**
- Không cắt giữa chừng động tác: app tìm điểm bắt đầu và kết thúc tự nhiên của từng động tác (mở nắp, bóp, thoa, xoay). Mỗi đoạn dài 1–4 phách tuỳ động tác.
- Không đặt điểm cắt vào:
  - 0,5 giây đầu và cuối clip;
  - khung đang lấy nét;
  - lúc sản phẩm hoặc tay đang ra khỏi khung;
  - đầu đoạn đang rung.

**Kiểu nối**, ưu tiên theo thứ tự:
1. Tay hoặc vật lướt che khung.
2. Nối theo động tác (match on action): cảnh trước làm dở, cảnh sau làm tiếp.
3. Khớp hướng chuyển động; chỉnh tốc độ hai bên trong khoảng 0,8–1,25× để khớp.
4. Tự căn khung: phóng tối đa 15% và dịch khung để vị trí và cỡ sản phẩm ở cảnh sau khớp với cảnh trước.
5. Cắt lúc cả hai bên ít chuyển động.

**Hiệu ứng** chỉ dùng khi không nối tự nhiên được:
- Lia mờ 0,2s theo hướng chuyển động, chia đôi quanh điểm beat.
- Nếu hai cảnh đều tĩnh thì dùng mờ chồng 0,2s.
- Không dùng zoom punch, không dùng chớp sáng.

**Chống lặp**
- Không bao giờ để 2 đoạn của cùng một cảnh quay liền nhau.
- Cảnh dùng lại phải cách ít nhất 3 cảnh và không trùng đoạn đã dùng.
- Cặp Trước/Sau chỉ xuất hiện 1 lần, luôn đứng liền nhau và có nhãn TRƯỚC / SAU.
- Hạn chế 2 cảnh khác nhau của cùng một file đứng liền nhau.
- Cảnh mở đầu và cảnh kết không dùng cảnh Trước/Sau.

## 6. Nhạc và thời lượng
- Chỉ dùng file nhạc người dùng thả vào; tiếng gốc trong clip bị tắt. Không có nhạc thì video im lặng.
- Điểm cắt rơi đúng beat. Được lệch tối đa nửa phách nếu nhờ vậy mối nối mượt hơn rõ.
- Thanh trượt 20–60s; kéo là dựng lại.
- Video kết đúng điểm hết câu nhạc (4 hoặc 8 nhịp nhạc), nên độ dài có thể lệch vài giây so với thanh trượt. Tư liệu không đủ thì dựng bản dài nhất có thể và báo cho người dùng.

## 7. Cấu trúc video và phụ đề
**Cấu trúc**
1. Hook 2s bằng cảnh đẹp nhất, có tên sản phẩm.
2. Giới thiệu tên.
3. Mỗi cảnh một điểm nổi bật khớp nội dung cảnh.
4. Cặp Trước/Sau, nếu có.
5. Cảnh kết: giá, ưu đãi và CTA "Giỏ hàng góc trái 🛒".

**Phụ đề**
- Mẫu câu tiếng Việt offline, không dùng API.
- 3 giọng văn: 🔥 Trẻ trung, 💬 Review chân thật, 🤍 Sang trọng.
- Không lặp câu trong cùng một video.
- Chữ trên ô nền kiểu TikTok:
  - nền màu thương hiệu, trắng, hoặc đen mờ;
  - tự né sản phẩm và mặt người, né vùng nút và caption của TikTok;
  - tính cả phần phóng/dịch khung khi đặt chữ.

## 8. Chỉnh tay
Dòng thời gian, với mỗi cảnh:
- sửa chữ phụ đề trực tiếp;
- ↻ đổi câu khác;
- ⇄ đổi sang cảnh khác (vẫn giữ luật chống lặp);
- ✕ bỏ cảnh;
- ô chọn **kiểu nối**: Tự động (hiện kiểu app đã chọn) / Cắt thẳng / Lia mờ / Mờ chồng. Đổi xong, app phát lại đúng đoạn nối đó.

Ngoài ra:
- Nút **🔀 Phương án khác**: dựng bản khác hoàn toàn từ cùng tư liệu.
- App nhớ lựa chọn cho lần sau: giọng văn, ô nền, màu, thời lượng, ngành hàng.

## 9. Đầu ra
- Video 9:16, 1080×1920, MP4 nếu trình duyệt hỗ trợ (không thì WebM).
- Tự cân trắng và độ sáng giữa các cảnh cho liền mạch, mức chỉnh nhẹ để giữ đúng màu thật của sản phẩm.
- Kèm caption đăng bài (câu hook, 3 điểm nổi bật, giá/ưu đãi, CTA) và hashtag theo ngành. Có nút copy.
- Nút tải video và nút chia sẻ trên điện thoại.

## 10. Kỹ thuật
- Dùng lại từ chế độ Du lịch: AI nhận diện cảnh (CLIP chạy trên máy), dò beat, bộ dựng hình WebGL và bộ xuất video.
- Thêm vào:
  - OCR offline (vie+eng);
  - đọc PDF và Word;
  - phân tích chuyển động: chuyển động máy, chuyển động riêng của tay/sản phẩm, điểm che khung, điểm chuyển cảnh.
- Model và thư viện tải một lần rồi lưu cache. Lệnh tải sẵn để chạy offline hoàn toàn cũng tải luôn bộ OCR và bộ đọc PDF.

## Cách làm việc với tôi
Trước khi làm tính năng mới, hãy hỏi tôi bằng các câu trắc nghiệm có ô tích chọn, hỏi nhiều vòng cho đến khi tôi chọn "Đủ rồi". Sau đó tổng kết thành prompt, gửi tôi duyệt rồi mới làm.
