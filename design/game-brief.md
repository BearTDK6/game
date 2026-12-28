# Game Brief: Đào Báu Vật 86 *(guessed)*

## In your words
"thêm cho a game 3 kiểu game đào vàng nữa"
1. Gắp gì: Báu vật từng nước
2. Thua: Hết giờ, thiếu tiền
3. Cửa hàng: Có, 3 món đơn giản
4. Đổi quà: Chung, nâng giá quà (sau đó đổi thành "3 game độc lập", chia 50 quà)

"mấy cái mà ko có giá trị em để kiểu hài hài kiểu trễ chuyến, đổi chuyến, đổi gate, hành trình bị huỷ, .... mấy cái sự cố khi bay ấy"
"3 game độc lập"
After play: "game đào báu vật tất cả là hộp quà bí ẩn và random ra tem + mấy cái câu hài hước"
After play: "màn quà chưa kịp đọc đã ẩn đi rồi"
After play: "sửa lại đổi quà phải đổi từ tem, điểm chỉ đổi lượt được thôi thôi cả 3 game nhé"
After play: đổi quà: Đủ bộ châu lục; sau khi đổi: Mất tem đã đổi
After play: "update lại là 1000 người chơi trong 7 ngày và chơi khoảng 300 lượt cho mỗi user"
After play: quà dư: Giảm điều kiện

**Pitch:** Máy bay thả móc xuống lòng đất gắp hộp quà bí ẩn, mở ra tem của 86 nước hoặc một sự cố chuyến bay kèm câu hài.

**Genre:** gắp đồ bằng móc đung đưa, chơi theo màn

**Controls:** chạm để thả móc, chạm nút thuốc nổ để bỏ món đang kéo; máy tính dùng phím cách và phím X *(guessed)*

**Question:** Canh móc và kéo nhầm sự cố có đủ vui để chơi màn tiếp không? *(guessed)*

**Hooks:** hộp nào cũng giống hộp nào; mở ra tem hoặc sự cố chuyến bay, sự cố nào cũng phá một kiểu và có câu thông báo tỉnh bơ

**Intent:** payoff builds *(guessed)*

## Look and references
- Look: 2D hoạt hình tươi sáng, cùng máy bay đỏ vàng với hai game trước. Phía trên là trời và mặt đất, phía dưới là lòng đất nhiều lớp, mỗi châu một màu. Mọi hình đều vẽ, không emoji. *(guessed)*
- Signature: kéo trúng sự cố thì bảng giờ bay lật chữ "tạch tạch" ra thông báo *(guessed)*
- References: thể loại đào vàng (móc đung đưa, đồ nặng kéo chậm); game 1 (màu sắc, máy bay)
- View: 2D · Camera: đứng yên, màn hình dọc

## First minute
*(guessed)* Móc đung đưa sẵn, có hộp quà to nằm nông, bàn tay chỉ chạm để thả. Hộp đầu tiên mở ra tem, tên nước và một câu hài hiện lên. Hộp nông thứ hai là "Trễ chuyến": kéo ì ạch, loa thông báo, được 1 xu.

## Challenge
*(guessed)* Mỗi màn khoảng 38 giây. Màn 1 dễ, từ màn 3 mới căng: tiền phải đạt tăng dần, nhiều hộp chứa sự cố hơn. Thiếu tiền thì hết ván, tem đã mở vẫn giữ. Hộp to và nông chỉ có tem Thường; hộp nhỏ, sâu hơn có tem Hiếm; hộp có tem Sử thi nằm sâu, có hộp khác chắn trước; hộp có tem Huyền thoại nhỏ, biết chạy, từ màn 3; hộp có tem Thần thoại nhỏ nhất, sâu nhất, chạy nhanh và lúc ẩn lúc hiện, từ màn 5. Hộp khó có thể ra tem kém hơn một bậc, không bao giờ hơn.

## Core loop
- Canh móc rồi thả, kéo hộp quà lên, mở ra tem hoặc sự cố.
- Hộp nặng kéo chậm: kéo tiếp hay cho nổ bỏ là đoán. Đồng hồ dừng khi mở hộp; hộp ở yên cho tới khi người chơi chạm.
- Đủ tiền thì qua cửa hàng, sang màn khó hơn ở châu khác.
- Thiếu tiền thì hết ván, chạm một cái để chơi lại.

## Goal & fail state
- Mỗi ván: qua được càng nhiều màn càng tốt.
- Lâu dài: đủ 86 tem, gom đủ một châu thì xong châu đó.
- Thua: hết giờ mà chưa đủ tiền.

## Features
- [x] Móc đung đưa, thả, kéo nhanh chậm theo cân nặng
- [x] Mọi thứ dưới đất là hộp quà bí ẩn, nhìn ngoài không biết trong có gì
- [x] 86 tem, 5 độ hiếm, tem càng hiếm thì hộp càng khó gắp
- [x] 6 sự cố chuyến bay, mỗi loại phá một kiểu *(cách phá: guessed)*: Trễ chuyến kéo cực chậm; Đổi gate đổi chỗ mọi thứ; Đổi chuyến có một hộp khác bên trong; Huỷ chuyến về tay không, trừ ít tiền; Thất lạc hành lý chỉ có một chiếc tất; Quá cân hành lý rất nặng và bị phạt
- [x] Mỗi hộp mở ra kèm một câu hài: 8 câu mỗi sự cố, 22 câu cho tem, không lặp cho tới khi hết lượt
- [x] Màn chơi có đồng hồ, tiền phải đạt, 5 cảnh châu lục
- [x] Cửa hàng 3 món: thuốc nổ, nước tăng lực, thêm giờ
- [x] Bộ sưu tập, kỷ lục, tạm dừng, tắt tiếng, chế độ dev (chạm tên game 3 lần)
- [x] Đổi quà (bản thử) bằng tem: đủ bộ 2 châu đổi quà nhỏ (10), 3 châu quà vừa (5), 4 châu quà lớn (1); tem đã đưa thì mất, mỗi người 1 quà
- [x] Điểm chỉ đổi lượt chơi: 200 điểm 1 lượt *(giá: guessed)*, ngoài 20 lượt mỗi ngày

## Your systems
- hộp quà bí ẩn ra tem từng nước · in the slice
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
