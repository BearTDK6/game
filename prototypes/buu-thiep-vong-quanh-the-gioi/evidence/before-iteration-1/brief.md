# Game Brief: Bưu Thiếp Vòng Quanh Thế Giới *(guessed)*

## In your words
"game asset tôi có ảnh 5 châu lục, 86 quốc gia tôi muốn lên ý tưởng làm 1 game siêu đơn giản đến mất não để cho user chơi"
1. Ý tưởng: "tôi muốn user thu thập 86 bưu thiếp kia để đổi lấy 1 châu lục, ví dụ châu á thì thu thập mấy nước châu á rồi đổi châu á"
2. Cách kiếm: Máy bay bay quanh thế giới
3. Độ khó: Mất một dù
4. Loại ảnh: Bưu thiếp hoàn chỉnh
5. Hình ảnh: Hoạt hình tươi sáng
6. Luật đổi: Đủ mọi nước của châu đó
7. Thiết bị: Trình duyệt điện thoại
8. Phạm vi: Một lát cắt của game

**Pitch:** Máy bay tự bay quanh thế giới, bạn chạm đúng lúc để thả dù trúng từng nước, gom đủ bưu thiếp của một châu thì đổi lấy cả châu lục đó.

**Genre:** game một chạm kiểu arcade, kết hợp sưu tầm *(inferred (strong))*

**Controls:** chạm màn hình để thả dù; trên máy tính dùng phím cách hoặc chuột *(guessed)*

**Question:** Chỉ canh và chạm thì có đủ vui để muốn bay thêm chuyến nữa không? *(guessed)*

**Hooks:** gom đủ bưu thiếp của một châu rồi đổi lấy châu lục đó

**Intent:**

## Look and references
- Look: hoạt hình tươi sáng, biển xanh ngọc, đất liền bo tròn, mỗi châu một màu, máy bay cánh quạt mũm mĩm. Nước chưa có thì nhạt màu, có rồi thì rực lên. Mọi hình đều được vẽ, không dùng emoji hay hình tròn trơn.
- Signature: bóng máy bay lướt trên mặt biển, cũng là thứ giúp canh điểm rơi *(guessed)*
- References: ảnh 86 bưu thiếp và 5 châu lục của bạn
- View: 2D · Camera: từ trên xuống, màn hình dọc, đi theo máy bay *(guessed)*

## First minute
*(guessed)* Máy bay đã bay sẵn, phía trước là một nước rất to với vòng nhắm nhấp nháy. Chạm một cái, dù rơi trúng, bưu thiếp lật ra rồi bay vào album. Vài nước sau nhỏ dần. Lần trượt đầu tiên, dù rơi tõm xuống biển và mất một dù. Hết dù thì hiện số bưu thiếp vừa kiếm được và châu lục gần đủ nhất.

## Challenge
Vài lần thả đầu rất dễ. Sau đó có nước nhỏ, và máy bay nhanh dần theo số châu đã đổi. Trượt thì mất một dù, hết 5 dù *(guessed)* là hết chuyến. Bưu thiếp đã kiếm luôn được giữ.

## Core loop
- Máy bay tự bay tới các nước chưa có bưu thiếp, bạn chạm để thả dù.
- Trúng thì nhận bưu thiếp của nước đó, trượt thì mất một dù.
- Đủ bưu thiếp của một châu thì bấm đổi lấy châu lục, máy bay nhanh hơn.
- Hết dù thì chạm một cái để bay chuyến mới.

## Goal & fail state
- Thắng: đổi đủ 5 châu lục, tức là gom cả 86 bưu thiếp. Mốc ngắn đầu tiên là đổi được một châu.
- Hết chuyến: khi hết dù. Không mất bưu thiếp nào.

## Features
- [x] Máy bay tự bay, chạm để thả dù, có bóng để canh
- [x] 86 nước, mỗi nước một bưu thiếp, nước đã có không ra lại
- [x] Album chia theo 5 châu, hiện số tấm còn thiếu
- [x] Đổi đủ bộ lấy châu lục, có màn ăn mừng
- [x] 5 dù mỗi chuyến, chơi lại bằng một chạm
- [x] Tự lưu tiến độ trên máy người chơi *(guessed)*
- [x] Màn hình thắng khi đủ 5 châu

## Keep
-

## Avoid
- Luật phức tạp, chữ hướng dẫn dài, phải suy nghĩ nhiều *(inferred (strong))*

## Out of scope
- Bảng xếp hạng và đổi bưu thiếp qua mạng: needs a server *(guessed)*
- Nhiều loại máy bay, nâng cấp: change it after play *(guessed)*

## Build order
1. Lát cắt: bay, thả dù, nhận bưu thiếp, album, đổi châu, hết chuyến, màn hình thắng
2. Chỉnh tốc độ và độ khó sau khi bạn chơi thử *(guessed)*

---
**Kill condition:** chỉnh hai lần mà vẫn không muốn bay thêm chuyến nữa *(guessed)*

**Who it's for / what they feel:** người muốn giết thời gian vài phút, thấy nhẹ đầu và thích gom cho đủ bộ *(guessed)*
