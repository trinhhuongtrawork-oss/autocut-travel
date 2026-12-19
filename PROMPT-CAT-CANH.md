# Nâng cấp cắt cảnh — chế độ Sản phẩm (đã duyệt 2026-12-19)

**Mục tiêu:** mối nối giữa các đoạn tự nhiên, ít hiệu ứng, không lặp cảnh liên tiếp.

**Vấn đề cần sửa**
- Cắt giữa chừng động tác.
- Giật vì chuyển động hai bên lệch nhau.
- Cảnh na ná lặp liền nhau.

**Kỹ thuật nối** (theo thứ tự ưu tiên)
1. Tay hoặc vật lướt che khung.
2. Match on action (nối theo động tác).
3. Khớp hướng chuyển động, chỉnh tốc độ 0,8–1,25×.
4. Tự căn khung: phóng ≤15% và dịch khung để vị trí và cỡ sản phẩm khớp.
5. Cắt ở lúc ít chuyển động.

**Hiệu ứng** (chỉ khi cần)
- Lia mờ 0,2s theo hướng chuyển động, chia đôi quanh beat.
- Mờ chồng 0,2s khi cả hai bên đều tĩnh.
- Không dùng zoom punch, không dùng chớp sáng.

**Chống lặp**
- Không 2 đoạn cùng cảnh quay liền nhau.
- Dùng lại một cảnh phải cách ≥3 cảnh, không trùng đoạn đã dùng.
- Cặp trước/sau chỉ 1 lần.
- Hạn chế 2 cảnh khác nhau của cùng một file liền nhau.

**Điểm cắt cần tránh**
- 0,5s đầu và cuối clip.
- Khung đang lấy nét.
- Lúc sản phẩm hoặc tay đang ra khỏi khung.
- Đầu đoạn đang rung.

**Nhạc**
- Lệch beat tối đa nửa phách nếu mối nối mượt hơn rõ.
- Mỗi đoạn dài 1–4 phách tuỳ động tác.
- Video kết đúng hết câu nhạc (4 hoặc 8 nhịp nhạc). Nếu tư liệu không đủ, lấy độ dài dài nhất có thể.

**Thứ tự cảnh:** cân bằng, giữ các mốc mạch kể; trong cùng nhóm thì sắp theo độ mượt của mối nối.

**Chỉnh tay:** mỗi mối nối có ô chọn Tự động / Cắt thẳng / Lia mờ / Mờ chồng.

**Thêm (đã duyệt)**
- Đọc điểm nổi bật viết liền trong câu/đoạn, ngăn cách bằng dấu phẩy, chấm phẩy hoặc "và".
- Nút "🔄 Đọc lại file giới thiệu": đọc bản mới nhất của file và điền lại các ô app tự điền.
