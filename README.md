# Maru Study – A2.2

Web tĩnh tiếng Việt, responsive. Không cần npm, database hay API.

## Chạy trên PC
Mở `index.html` bằng trình duyệt hoặc chạy `python -m http.server 8000` trong thư mục rồi mở `http://localhost:8000`.

## Chạy trên mobile
Đưa cả thư mục lên một dịch vụ hosting web tĩnh (ví dụ GitHub Pages) rồi mở URL HTTPS bằng Safari hoặc Chrome. Có thể thử file HTML độc lập trên thiết bị, nhưng ứng dụng xem trước tệp trên iOS có thể không chạy JavaScript/lưu dữ liệu đầy đủ. Không có URL công khai được triển khai sẵn.

## Dữ liệu
- 18 bài, 360 từ vựng tự chọn theo chủ đề, 196 chữ Kanji riêng, 163 từ luyện đọc trọng tâm và 238 mục bổ trợ (401 mục luyện đọc tổng cộng), 60 mục ngữ pháp, 120 câu ngữ cảnh tự biên soạn.
- 7 dạng chọn/nhập/xếp/dịch/nhận diện/sửa lỗi, gồm chế độ tổng hợp.
- Không lặp cùng một ngữ cảnh trong một lượt. Ưu tiên câu chưa gặp, rồi câu lâu chưa gặp; hết ngân hàng thì có thể ôn lại.
- Thẻ có lịch ôn giãn cách và sổ mục khó. Tiến độ lưu bằng localStorage; xuất/nhập JSON để chuyển thiết bị. Phát âm tùy giọng Nhật của hệ điều hành.
- Ngân hàng bổ trợ, không phải toàn bộ nội dung sách; câu xếp mẫu có thể có cách diễn đạt khác đúng về ngữ pháp nhưng chưa được chấp nhận tự động.

## Kanji v2
- Thẻ từng chữ: Hán Việt, nghĩa, On/Kun thông dụng, ví dụ, ô luyện viết tự do (không chấm nét).
- Thẻ trùng chữ giữa nhiều bài dùng chung tiến độ. Các ID cũ của thẻ luyện đọc từ được giữ lại.
- Khi cập nhật GitHub Pages, thay cả index.html, data.js, kanji.js và app.js. Hoặc dùng bản HTML độc lập đổi tên thành index.html.
- Kiểm thử bổ sung trên Chromium: thư viện Kanji, lọc bài, tìm kiếm, vẽ/xóa nét, flashcard, trắc nghiệm, nhập cách đọc; 320/390/768/1440px.

## Nguồn đối chiếu phạm vi
- https://a2-2.marugotoweb.jp/en/kanji/
- https://a2-2.marugotoweb.jp/en/grammar/
- https://www.marugoto.jpf.go.jp/en/teacher/resource/elementary2_c/

## Kiểm thử
Kiểm tra Chromium với HTML nội tuyến vì môi trường chặn truy cập URL cục bộ: luồng flashcard, xếp câu, tìm kiếm, lưu dữ liệu mô phỏng; 5 kích thước 320/390/768/1024/1440px và 720 tổ hợp câu ngữ pháp. Chưa kiểm tra Safari/iOS thật hoặc triển khai hosting.
