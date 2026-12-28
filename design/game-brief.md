# Game Brief: Vớt Hàng 86 *(guessed)*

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
After play: "đổi game đào bấu vật đi, máy bay ko hợp kéo báu vật sếp t bảo thế"; "vẫn có máy bay nhưng kéo cái gì đó"
After play: kéo gì: Kiện hàng trên biển
After play: "3 game trên bổ sung nếu chưa có các gạch đầu dòng sau - rã item lấy lượt chơi hoặc xu - nâng cấp máy bay, móc, ... dùng xu chơi được để làm việc này - máy bay hết xăng - đổi xu lấy lượt chơi"
After play: tiền: Gộp thành xu; rã: Chỉ tấm trùng; giới hạn đổi lượt: 30
After play: "a có design ảnh 86 nước và 5 châu rồi nhé"; "rồi update"

**Pitch:** Thủy phi cơ cứu hộ thả móc xuống biển vớt kiện hàng thất lạc, mở ra tem của 86 nước hoặc một sự cố chuyến bay kèm câu hài.

**Genre:** gắp đồ bằng móc đung đưa, chơi theo màn

**Controls:** chạm để thả móc, chạm nút cắt dây để bỏ kiện đang kéo; máy tính dùng phím cách và phím X *(guessed)*

**Question:** Canh móc và kéo nhầm sự cố có đủ vui để chơi màn tiếp không? *(guessed)*

**Hooks:** kiện nào cũng giống kiện nào; mở ra tem hoặc sự cố chuyến bay, sự cố nào cũng phá một kiểu và có câu thông báo tỉnh bơ

**Intent:** payoff builds *(guessed)*

## Look and references
- Look: 2D hoạt hình tươi sáng, cùng máy bay đỏ vàng với hai game trước, có phao đáp nước. Phía trên là trời và đảo của từng châu, phía dưới là biển càng sâu càng tối. Mọi hình đều vẽ, không emoji. *(guessed)*
- Signature: kéo trúng sự cố thì bảng giờ bay lật chữ "tạch tạch" ra thông báo *(guessed)*
- References: thể loại đào vàng (móc đung đưa, đồ nặng kéo chậm); game 1 (màu sắc, máy bay)
- View: 2D · Camera: đứng yên, màn hình dọc

## First minute
*(guessed)* Móc đung đưa sẵn, có kiện hàng to nổi gần mặt nước, bàn tay chỉ chạm để thả. Kiện đầu tiên mở ra tem, tên nước và một câu hài hiện lên. Kiện nông thứ hai là "Trễ chuyến": kéo ì ạch, loa thông báo, được 1 xu.

## Challenge
*(guessed)* Mỗi màn khoảng 38 giây. Màn 1 dễ, từ màn 3 mới căng: tiền phải đạt tăng dần, nhiều kiện chứa sự cố hơn. Thiếu tiền thì hết ván, tem đã mở vẫn giữ. Kiện to và nông chỉ có tem Thường; kiện nhỏ, sâu hơn có tem Hiếm; kiện có tem Sử thi nằm sâu, có kiện khác chắn trước; kiện có tem Huyền thoại nhỏ, rùa cõng bơi, từ màn 3; kiện có tem Thần thoại nhỏ nhất, sâu nhất, cá mập cõng bơi nhanh và lúc ẩn lúc hiện, từ màn 5. Kiện khó có thể ra tem kém hơn một bậc, không bao giờ hơn.

## Core loop
- Canh móc rồi thả, kéo kiện hàng lên, mở ra tem hoặc sự cố.
- Kiện nặng kéo chậm: kéo tiếp hay cắt dây là đoán. Đồng hồ dừng khi mở kiện; kiện ở yên cho tới khi người chơi chạm.
- Đủ tiền thì qua cửa hàng, sang màn khó hơn ở châu khác.
- Thiếu tiền thì hết ván, chạm một cái để chơi lại.

## Goal & fail state
- Mỗi ván: qua được càng nhiều màn càng tốt.
- Lâu dài: đủ 86 tem, gom đủ một châu thì xong châu đó.
- Thua: hết giờ mà chưa đủ tiền.

## Features
- [x] Móc đung đưa, thả, kéo nhanh chậm theo cân nặng
- [x] Mọi thứ dưới biển là kiện hàng bí ẩn, nhìn ngoài không biết trong có gì
- [x] 86 tem, 5 độ hiếm, tem càng hiếm thì kiện càng khó gắp
- [x] 6 sự cố chuyến bay, mỗi loại phá một kiểu *(cách phá: guessed)*: Trễ chuyến kéo cực chậm; Đổi gate đổi chỗ mọi thứ; Đổi chuyến có một kiện khác bên trong; Huỷ chuyến về tay không, trừ ít tiền; Thất lạc hành lý chỉ có một chiếc tất; Quá cân hành lý rất nặng và bị phạt
- [x] Mỗi kiện mở ra kèm một câu hài: 8 câu mỗi sự cố, 22 câu cho tem, không lặp cho tới khi hết lượt
- [x] Màn chơi có đồng hồ, tiền phải đạt, 5 cảnh châu lục
- [x] Cửa hàng 3 món: kéo cắt dây, nước tăng lực, thêm giờ
- [x] Bộ sưu tập, kỷ lục, tạm dừng, tắt tiếng, chế độ dev (chạm tên game 3 lần)
- [x] Đổi quà (bản thử) bằng tem: đủ bộ 2 châu đổi quà nhỏ (10), 3 châu quà vừa (5), 4 châu quà lớn (1); tem đã đưa thì mất, mỗi người 1 quà
- [x] Một loại tiền là xu: nâng cấp và đổi lượt, không đổi được quà; 8000 xu 1 lượt *(giá: guessed)*, đổi thêm tối đa 30 lượt mỗi ngày ngoài 20 lượt sẵn có
- [x] Rã tấm trùng lấy xu hoặc lượt chơi
- [x] Nâng cấp 5 cấp bằng xu: bình xăng, động cơ tời, móc lớn *(chọn món và giá: guessed)*
- [x] Mỗi màn một bình xăng, hết xăng mà thiếu xu là hết ván
- [x] Ảnh thiết kế thật cho 86 tấm và 5 châu, trong prototypes/pictures/

## Your systems
- kiện hàng bí ẩn ra tem từng nước · in the slice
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
1. Lát cắt: móc, kiện hàng, sự cố, màn chơi, cửa hàng, thua và chơi lại, bộ sưu tập, đổi quà
2. Chỉnh độ khó và giá quà sau khi anh chơi thử *(guessed)*

---
**Kill condition:** chỉnh hai lần mà kéo trúng sự cố vẫn chỉ thấy bực, không thấy buồn cười *(guessed)*

**Who it's for / what they feel:** người chơi điện thoại muốn cười vài phút *(guessed)*
