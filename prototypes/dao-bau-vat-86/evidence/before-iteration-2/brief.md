# Game Brief: Đào Báu Vật 86 *(guessed)*

## In your words
"thêm cho a game 3 kiểu game đào vàng nữa"
1. Gắp gì: Báu vật từng nước
2. Thua: Hết giờ, thiếu tiền
3. Cửa hàng: Có, 3 món đơn giản
4. Đổi quà: Chung, nâng giá quà (sau đó đổi thành "3 game độc lập", chia 50 quà)

"mấy cái mà ko có giá trị em để kiểu hài hài kiểu trễ chuyến, đổi chuyến, đổi gate, hành trình bị huỷ, .... mấy cái sự cố khi bay ấy"
"3 game độc lập"

**Pitch:** Máy bay thả móc xuống lòng đất gắp báu vật của 86 nước, cố đừng kéo nhầm "trễ chuyến" với "huỷ chuyến" khi đồng hồ đang chạy.

**Genre:** gắp đồ bằng móc đung đưa, chơi theo màn

**Controls:** chạm để thả móc, chạm nút thuốc nổ để bỏ món đang kéo; máy tính dùng phím cách và phím X *(guessed)*

**Question:** Canh móc và kéo nhầm sự cố có đủ vui để chơi màn tiếp không? *(guessed)*

**Hooks:** đồ vô giá trị là sự cố chuyến bay, mỗi loại phá một kiểu và có loa sân bay thông báo tỉnh bơ

**Intent:** payoff builds *(guessed)*

## Look and references
- Look: 2D hoạt hình tươi sáng, cùng máy bay đỏ vàng với hai game trước. Phía trên là trời và mặt đất, phía dưới là lòng đất nhiều lớp, mỗi châu một màu. Mọi hình đều vẽ, không emoji. *(guessed)*
- Signature: kéo trúng sự cố thì bảng giờ bay lật chữ "tạch tạch" ra thông báo *(guessed)*
- References: thể loại đào vàng (móc đung đưa, đồ nặng kéo chậm); game 1 (màu sắc, máy bay)
- View: 2D · Camera: đứng yên, màn hình dọc

## First minute
*(guessed)* Móc đung đưa sẵn, có vàng to nằm nông, bàn tay chỉ chạm để thả. Gắp thêm vài món là trúng báu vật đầu tiên, tên nước hiện ra. Sau đó gặp sự cố "Trễ chuyến" đầu tiên: kéo ì ạch, loa thông báo, được 1 đồng.

## Challenge
*(guessed)* Mỗi màn khoảng 45 giây. Màn 1 dễ, từ màn 3 mới căng: tiền phải đạt tăng dần, sự cố nhiều hơn và chắn trước báu vật. Thiếu tiền thì hết ván, báu vật đã gắp vẫn giữ. Báu vật Thường to và nông; Hiếm nhỏ và sâu hơn; Sử thi sâu, có sự cố chắn trước; Huyền thoại nhỏ, biết chạy, từ màn 3; Thần thoại nhỏ nhất, sâu nhất, chạy nhanh và lúc ẩn lúc hiện, từ màn 5.

## Core loop
- Canh móc rồi thả, gắp vàng, báu vật hoặc dính sự cố.
- Đồ nặng kéo chậm, mất nhiều giờ hơn.
- Đủ tiền thì qua cửa hàng, sang màn khó hơn ở châu khác.
- Thiếu tiền thì hết ván, chạm một cái để chơi lại.

## Goal & fail state
- Mỗi ván: qua được càng nhiều màn càng tốt.
- Lâu dài: đủ 86 báu vật, gắp đủ một châu thì xong châu đó.
- Thua: hết giờ mà chưa đủ tiền.

## Features
- [x] Móc đung đưa, thả, kéo nhanh chậm theo cân nặng
- [x] 86 báu vật, 5 độ hiếm, càng hiếm càng khó gắp
- [x] 6 sự cố chuyến bay, mỗi loại phá một kiểu *(cách phá: guessed)*: Trễ chuyến kéo cực chậm; Đổi gate đổi chỗ mọi thứ; Đổi chuyến biến thành món khác; Huỷ chuyến về tay không, trừ ít tiền; Thất lạc hành lý chỉ có một chiếc tất; Quá cân hành lý rất nặng và bị phạt
- [x] Mỗi sự cố có vài câu thông báo hài, đổi luân phiên
- [x] Màn chơi có đồng hồ, tiền phải đạt, 5 cảnh châu lục
- [x] Cửa hàng 3 món: thuốc nổ, nước tăng lực, thêm giờ
- [x] Bộ sưu tập, kỷ lục, tạm dừng, tắt tiếng, chế độ dev (chạm tên game 3 lần)
- [x] Đổi quà (bản thử) riêng của game này: điểm 10/25/60/150/400, đủ một châu +300; 10 quà nhỏ 4.500, 5 quà vừa 5.000, 1 quà lớn 5.500 *(giá: guessed)*; 10 lượt mỗi ngày

## Your systems
- báu vật từng nước · in the slice
- sự cố chuyến bay · in the slice
- cửa hàng 3 món · in the slice
- đổi quà · in the slice

## Keep
-

## Avoid
- Tên, nhân vật, hình ảnh và giao diện của game Đào Vàng có sẵn *(guessed)*
- Tên hoặc logo hãng bay, sân bay thật *(guessed)*

## Out of scope
- Phát quà thật: needs a server
- Bảng xếp hạng qua mạng: needs a server
- Hai người chơi chung: change it after play

## Build order
1. Lát cắt: móc, báu vật, sự cố, màn chơi, cửa hàng, thua và chơi lại, bộ sưu tập, đổi quà
2. Chỉnh độ khó và giá quà sau khi anh chơi thử *(guessed)*

---
**Kill condition:** chỉnh hai lần mà kéo trúng sự cố vẫn chỉ thấy bực, không thấy buồn cười *(guessed)*

**Who it's for / what they feel:** người chơi điện thoại muốn cười vài phút *(guessed)*
