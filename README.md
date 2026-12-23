# Chiến Tuyến

Game chiến thuật thời gian thực (RTS) 3D chạy ngay trong trình duyệt, tiếng Việt. Chơi một mình với máy hoặc hai người qua mạng, chỉ huy từ trên cao hoặc nhập vai góc nhìn thứ nhất.

**Chơi ngay:** https://sdboy4452caidau.github.io/chien-tuyen/

![Fallujah](anh-fallujah.png)
![Stalingrad](anh-stalingrad.png)
![Nhập vai ở Fallujah](anh-nhap-vai-fallujah.png)
![Nhập vai ở Stalingrad](anh-nhap-vai-stalingrad.png)

## Có gì trong game

- 4 thời kỳ: Thế chiến I, Thế chiến II, Điện Biên Phủ 1954, hiện đại
- 10 trận có thật và chế độ giao tranh tự do
- Lính tự tìm chỗ nấp, bắn ghìm và nhảy cóc, ném trả lựu đạn, bắn drone, kéo và cứu thương binh
- Hậu cần: đoàn tiếp tế, kho đạn, bù quân
- Xây hào, lô cốt, bãi mìn; nhà, tường, cây và mặt đất đều phá được
- Pháo kích, không kích, trực thăng, đổ quân, drone FPV, tên lửa

## Nhập vai góc nhìn thứ nhất

Bấm "Nhập vai" trước trận, hoặc nút "Nhập vai" dưới bản đồ nhỏ bất cứ lúc nào. Vừa đánh vừa chỉ huy: bấm "Ra lệnh" (phím Q), chọn đội, chạm mặt đất hoặc bản đồ; gọi quân, xây và gọi pháo cũng ở đó. Máy chỉ huy phần quân bạn chưa ra lệnh. WASD chạy, chuột ngắm và bắn, R nạp đạn, G lựu đạn, C ngồi, Z nằm, F cứu đồng đội, T ra lệnh cho đội, X đổi người, Tab về chỉ huy. Điện thoại có cần ảo và nút bắn.

## Chơi 2 người

Bấm "Chơi 2 người", một người tạo phòng rồi gửi mã 5 ký tự hoặc link. Có thể cùng phe trong 10 trận hoặc đấu với nhau. Game thử nối trực tiếp bằng WebRTC trước (tìm nhau qua máy chủ PeerJS công cộng). Nếu mạng chặn, ví dụ một bên Wi-Fi một bên 5G, dữ liệu tự đi qua máy chủ MQTT công cộng, được nén và mã hoá bằng khoá sinh từ mã phòng.

## Điều khiển khi chỉ huy

| | Cảm ứng | Chuột, phím | Tay cầm |
|---|---|---|---|
| Chọn | Chạm | Chuột trái, kéo khung | A / ✕ |
| Ra lệnh | Chạm đất hoặc địch | Chuột phải | A / ✕ |
| Di chuyển màn hình | Kéo một ngón | WASD | Cần trái |
| Thu phóng, xoay | Hai ngón | Lăn chuột, Q, E | Cần phải |

## Chạy trên máy

Không cần cài đặt hay build. Mở thư mục bằng một máy chủ tĩnh, ví dụ `python3 -m http.server`, rồi vào `http://localhost:8000`. Cần trình duyệt có WebGL 2.

## Ra bản mới

Đổi `VERSION` trong `pad.js` và số trong `version.json` cho khớp nhau. Trang đang mở sẽ tự lưu trận và tải lại.

## Ghi chú

Mã nguồn, mô hình và hiệu ứng được tạo cùng Claude. Số liệu vũ khí là xấp xỉ; phần lịch sử được rút gọn cho trò chơi.

## Ngôn ngữ / Language

Chọn **Tiếng Việt** hoặc **English** ở góc trên màn hình chính. Hai người chơi có thể dùng hai ngôn ngữ khác nhau.

Pick **Tiếng Việt** or **English** at the top of the main screen. Two players can use different languages.

## Chiến tranh Việt Nam

Mười hai trận có thật, mỗi trận chọn được một trong hai phía: Khe Sanh 1968, Sài Gòn – Chợ Lớn (Mậu Thân 1968), Thành nội Huế 1968, Hạ Lào 719 (Đồi 31, Bản Đông), Snuol 1971, Thành cổ Quảng Trị 1972, Bình Long 1972 (Lộc Ninh, An Lộc, chốt chặn Tàu Ô), Ia Đrăng 1965, Đồi Thịt Băm 1969, Xuân Lộc 1975. Bản đồ mô phỏng địa hình chính của từng nơi, đã thu nhỏ cho vừa trò chơi.
