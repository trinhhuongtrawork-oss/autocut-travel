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
- **⚙️ Tùy chỉnh**: độ dài 20–30 giây, tông màu, nhịp cắt, khung hình, **Chống rung nhẹ** và **Cân màu giữa các cảnh** (đều bật sẵn). App nhớ các tùy chỉnh cho lần sau.
- **🔗 Dải điểm nối** (hiện dưới nút Dựng lại): ảnh nhỏ của từng cảnh theo thứ tự, giữa hai cảnh là một nút tròn ✂️ (cắt thẳng) hoặc ◐ (hòa tan nhanh). Màu viền cho biết hai cảnh khớp nhau đến đâu: 🟢 tốt, 🟡 tạm, 🔴 khó nối. Bấm vào nút để đổi kiểu nối, bấm lần nữa để trả về tự động, rồi bấm **🎬 Dựng lại**. Giữ chuột trên nút (máy tính) để xem điểm khớp chi tiết.

## ✏️ Chữ & font
Mở mục **✏️ Chữ & font** trong app. Khung xem trước bên dưới cập nhật ngay khi bạn chỉnh.
- **Sửa chữ**: địa điểm, tiêu đề mở đầu, dòng ngày, dòng kết, và chữ của từng giai đoạn (ví dụ đổi "Ăn gì đây 🍜" thành "Ăn sập Đà Lạt 🍜").
- **Chữ riêng từng cảnh**: gõ vào ô ✏️ dưới mỗi clip. Chữ đó hiện suốt cảnh của clip.
- **Ẩn/hiện**: tiêu đề, ngày, chữ giai đoạn, chữ từng cảnh, chữ góc 📍, dòng kết.
- **16 font tiếng Việt**: hiện đại (Be Vietnam Pro, Montserrat, Lexend, Nunito, Quicksand), đậm (Anton, Oswald, Bungee, Baloo 2, Paytone One), viết tay (Dancing Script, Pacifico, Patrick Hand, Lobster), cổ điển (Playfair Display, Lora). Chọn 1 font cho tiêu đề và dòng kết, 1 font cho chữ phụ.
- **Màu, cỡ, vị trí**: bảng 8 màu, thanh chỉnh cỡ cho từng loại chữ, chọn vị trí tiêu đề (trên/giữa/dưới) và vị trí chữ giai đoạn.
- **Hiệu ứng chữ**: hiện dần + trượt, gõ từng chữ, bật nảy theo nhịp nhạc, nền nhãn dán.
- Sửa xong bấm **🎬 Dựng lại**. Nút **↺** đưa chữ và font về mặc định. App nhớ lựa chọn cho lần sau.

## App tự động làm gì
- **Xếp theo hành trình**: Rời nhà → Lên xe → Di chuyển → Ven đường → Tới nơi → Nhận phòng. Sau đó các cảnh đi chơi, ăn uống, ngắm cảnh và phố khuya được xếp theo giờ quay từ sáng đến tối. Giai đoạn nào không có clip thì bỏ qua. Chuyến đi nhiều ngày được gộp thành một ngày mẫu.
- **Chọn cảnh đẹp**: ưu tiên cảnh nét, đủ sáng, người quay lưng hoặc mặt sáng đẹp. Tránh cảnh rung, tối, mặt thiếu sáng.
- **Mở đầu bằng cảnh đẹp nhất** (khoảng 1,5 giây), kèm tên địa điểm và ngày quay.
- **Cắt đúng nhịp nhạc**: app tự tìm đoạn sôi động nhất của bài nhạc. Điểm cắt được xê dịch tối đa 1 beat nếu nhờ vậy hai cảnh nối đẹp hơn.
- **Nối cảnh tự nhiên**: app quét chuyển động trong từng clip rồi chọn điểm cắt sao cho cuối cảnh trước khớp với đầu cảnh sau. Cụ thể: cùng hướng lia máy, màu và độ sáng gần nhau, bố cục giống nhau, và cắt lúc máy đứng yên thay vì lúc đang rung. Chỗ nào khớp tốt thì cắt thẳng; chỗ nào khó nối (ví dụ lúc tới nơi, hoặc ngày chuyển sang đêm) mới hòa tan nhanh khoảng 0,2–0,3 giây.
- **Không lặp cảnh liền nhau**: hai cảnh đứng cạnh nhau không lấy từ cùng một clip, và không phải hai cảnh trông na ná nhau (AI so hình). Nếu buộc phải dùng tiếp cùng một clip, app nối thành một cảnh liền mạch, không có điểm cắt.
- **Chống rung nhẹ**: phóng to khoảng 6% và bù phần rung tay, vẫn giữ các cú lia máy bạn chủ ý quay.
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

---

# 🛍️ Chế độ Video sản phẩm (cho KOC)

Mở app, bấm **🛍️ Sản phẩm** ở góc trên (hoặc mở thẳng `san-pham.html`).

## Cách dùng
1. Bấm **📁 Chọn thư mục** (hoặc kéo thả cả thư mục) chứa video quay sản phẩm, 1 file nhạc MP3/M4A, và file giới thiệu nếu có (PDF, Word .docx, TXT, ảnh chụp màn hình).
2. App tự làm các việc sau:
   - Xem từng clip và tự tách clip dài thành nhiều cảnh.
   - Đọc chữ trên bao bì để điền tên sản phẩm và 3 điểm nổi bật.
   - Dò nhịp nhạc, rồi dựng bản nháp và phát xem trước.
3. Kiểm tra mục **📦 Thông tin sản phẩm**. Thường bạn chỉ cần gõ thêm **giá & ưu đãi** (VD: `199K · tặng kèm mini size`). Ô để trống thì video bỏ phần đó.
4. Kéo **thanh thời lượng 20–60 giây**. App dựng lại ngay.
5. Bấm **⬇️ Xuất video** để lưu MP4 1080×1920. Bấm **📋 Copy caption** để lấy caption đăng bài và hashtag.

## App lấy thông tin sản phẩm từ đâu
App lấy theo thứ tự ưu tiên:
1. **File giới thiệu trong thư mục**, nếu có. App đọc PDF, Word, TXT. Ảnh chụp có nhiều chữ (screenshot trang sản phẩm, poster, tin nhắn Zalo) được hiểu là file giới thiệu, không phải cảnh quay.
2. **Chữ trên bao bì trong video**. App tự chọn các khung hình cận sản phẩm rõ nét nhất rồi đọc chữ tiếng Việt và tiếng Anh, sau đó rút ra tên, dung tích, thành phần và công dụng in trên bao bì (Niacinamide, SPF, cấp ẩm, không đường, không BPA…).
   - Điểm nổi bật có thể viết kiểu gạch đầu dòng, hoặc **viết liền trong một câu/đoạn**. Ví dụ "Công dụng: cấp ẩm, làm dịu da; se khít lỗ chân lông" hay "Sản phẩm giúp dưỡng ẩm dịu nhẹ, làm dịu da bé và ngừa hăm tã" đều được app tách thành 3 ý.
   - Sửa file giới thiệu xong, bấm **🔄 Đọc lại file giới thiệu**. App đọc bản mới, điền lại các ô app tự điền và cập nhật phụ đề. Ô bạn đã tự sửa được giữ nguyên. Trên Chrome/Edge máy tính, nếu bạn chọn thư mục bằng nút **📁 Chọn thư mục** hoặc kéo thả, app đọc lại được ngay. Trên trình duyệt khác, app sẽ mở hộp chọn để bạn chọn lại file vừa sửa.
3. **3 ô nhập dự phòng**: Tên / 3 điểm nổi bật / Giá & ưu đãi. App điền sẵn những gì đọc được, kèm nhãn 📄 *từ file* hoặc 📷 *từ bao bì*. Bao bì thường không in giá, nên giá phải lấy từ file giới thiệu hoặc do bạn tự gõ.

> Mẹo: quay 1–2 giây cận mặt trước bao bì, đủ sáng, giữ yên tay. App sẽ đọc tên sản phẩm chính xác hơn nhiều.

## App tự dựng thế nào
- **Chọn cảnh đẹp**: ưu tiên cảnh nét, không rung, đủ sáng, sản phẩm rõ và chiếm khung lớn, có thao tác tay (mở nắp, thoa, xoay sản phẩm). Các loại cảnh được trộn đa dạng, không lặp hai cảnh na ná nhau. Cảnh mờ, tối hoặc rung được đánh dấu ⚠️ và mặc định bỏ qua.
- **Cắt theo động tác, không cắt giữa chừng**. App tìm điểm bắt đầu và kết thúc tự nhiên của từng động tác (mở nắp, bóp, thoa, xoay). Mỗi đoạn dài 1–4 phách tuỳ động tác. App không cắt vào những lúc sau:
  - 0,5 giây đầu và cuối clip;
  - lúc máy đang lấy nét;
  - lúc sản phẩm hoặc tay đang ra khỏi khung;
  - lúc tay đang rung.
- **Nối cảnh tự nhiên, hạn chế hiệu ứng**. App ưu tiên theo thứ tự:
  1. Cắt đúng lúc **tay hoặc vật che lướt qua khung**.
  2. **Nối theo động tác** (match on action): cảnh trước đang làm dở, cảnh sau làm tiếp.
  3. **Khớp hướng chuyển động**. Tốc độ hai bên được chỉnh trong khoảng 0,8–1,25× cho khớp.
  4. **Khớp vị trí và cỡ sản phẩm**. App tự phóng (tối đa 15%) và dịch khung để sản phẩm ở cảnh sau nằm đúng chỗ của cảnh trước.
  5. **Cắt lúc tĩnh**: cả hai bên đều ít chuyển động.
  Chỉ khi không nối tự nhiên được, app mới thêm hiệu ứng. Ưu tiên **lia mờ 0,2 giây theo hướng chuyển động**, đặt giữa đúng beat. Nếu cả hai cảnh đều tĩnh thì dùng **mờ chồng 0,2 giây**.
- **Theo nhạc**: điểm cắt rơi vào beat. App được lệch tối đa nửa phách nếu nhờ vậy mối nối mượt hơn rõ. Video kết đúng điểm hết câu nhạc (4 hoặc 8 nhịp nhạc), nên độ dài có thể lệch vài giây so với thanh trượt.
- **Chống lặp cảnh**:
  - Không bao giờ để 2 đoạn của cùng một cảnh quay liền nhau.
  - Một cảnh quay được dùng lại thì phải cách ít nhất 3 cảnh, và không lặp lại đúng đoạn đã dùng.
  - Cặp Trước/Sau chỉ xuất hiện 1 lần.
- **Cấu trúc video**:
  - Mở đầu: hook 2 giây với cảnh đẹp nhất.
  - Thân: giới thiệu tên, rồi mỗi cảnh một điểm nổi bật. Nếu có cặp cảnh **Trước/Sau**, hai cảnh được đặt cạnh nhau và gắn nhãn.
  - Kết: giá, ưu đãi và **🛒 Giỏ hàng góc trái**.
- **Màu**: app tự cân trắng và cân độ sáng giữa các cảnh để mối nối liền mạch. Mức chỉnh rất nhẹ để sản phẩm giữ đúng màu thật.
- **Âm thanh**: chỉ có nhạc bạn thả vào, tiếng gốc trong clip bị tắt.
- **Ngành hàng**: app tự nhận ra Mỹ phẩm / Đồ ăn / Mẹ và bé. Mỗi ngành có bộ loại cảnh và mẫu câu riêng. Bạn đổi được ở ô *Ngành hàng*.

## Chỉnh tay sau khi app dựng
- **Giọng văn**: 🔥 Trẻ trung, 💬 Review chân thật, 🤍 Sang trọng. **Nền ô chữ**: màu thương hiệu (tự lấy từ bao bì, hoặc tự chọn màu), trắng, đen mờ.
- **Kiểu nối** (dưới mỗi cảnh trên dòng thời gian): *Tự động* (hiện kiểu app đã chọn), *Cắt thẳng*, *Lia mờ*, *Mờ chồng*. Đổi xong, app phát lại đúng đoạn nối đó.
- **Dòng thời gian**: sửa chữ phụ đề trực tiếp; **↻** đổi sang câu khác; **⇄** thay bằng cảnh khác; **✕** bỏ cảnh.
- **Lưới cảnh quay**: bấm nhãn để sửa loại cảnh, chọn ⬅️ Trước / ➡️ Sau cho cảnh so sánh, hoặc 🚫 Bỏ. Đặt tên file là `truoc.mp4` / `sau.mp4` thì app tự hiểu.
- **🔀 Phương án khác**: dựng một bản cắt khác hoàn toàn từ cùng tư liệu.

## Lưu ý
- Lần đầu dùng chế độ Sản phẩm, app tải thêm bộ đọc chữ khoảng 6 MB. Bộ đọc PDF khoảng 1,7 MB, chỉ tải khi bạn thả file PDF. Để chạy offline hoàn toàn, chạy lại `node tai-offline.mjs`: lệnh này giờ tải cả hai bộ trên.
- PDF dạng ảnh scan không có chữ để đọc. Hãy chụp màn hình rồi thả ảnh vào.
- Câu phụ đề có sẵn không tự thêm công dụng mà bao bì hoặc file không ghi. Mọi điểm nổi bật trong video đều lấy từ thông tin bạn có.
