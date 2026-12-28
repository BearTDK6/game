# Game Brief: Hộ Chiếu 86 *(guessed)*

## In your words
"ok đó là game 1. giờ em làm cho a game 2 giống subway subfer ấy mà nội dung liên quan đến 5 châu 86 quốc gia, máy bay"
1. Nội dung: Bay qua từng nước
2. Hình ảnh: 3D nhìn từ sau máy bay
3. Đụng vật cản: Lần 2 mới thua
4. Chiến dịch: Game riêng, chơi thoải mái
After play: "mấy game em gen đều chưa có độ hiếm theo độ khó. ví dụ hiếm nhất thì phải khó được. chưa có cơ chế đổi quà nữa"
After play: đổi quà: Đổi điểm lấy quà; 50 quà: Chung cho cả hai; mức làm: Bản thử trên máy trước
After play: "3 game độc lập"; 50 quà: chia 17 / 17 / 16 cho ba game
After play: "sửa lại đổi quà phải đổi từ tem, điểm chỉ đổi lượt được thôi thôi cả 3 game nhé"
After play: đổi quà: Đủ bộ châu lục; sau khi đổi: Mất tem đã đổi
After play: "update lại là 1000 người chơi trong 7 ngày và chơi khoảng 300 lượt cho mỗi user"
After play: quà dư: Giảm điều kiện
After play: "3 game trên bổ sung nếu chưa có các gạch đầu dòng sau - rã item lấy lượt chơi hoặc xu - nâng cấp máy bay, móc, ... dùng xu chơi được để làm việc này - máy bay hết xăng - đổi xu lấy lượt chơi"
After play: tiền: Gộp thành xu; rã: Chỉ tấm trùng; giới hạn đổi lượt: 30
After play: "a có design ảnh 86 nước và 5 châu rồi nhé"; "rồi update"

**Pitch:** Lái máy bay lao qua 3 làn, né vật cản và chạy trốn cơn bão, đóng dấu hộ chiếu từng nước cho đến khi đủ 86.

**Genre:** chạy vô tận 3 làn

**Controls:** vuốt trái/phải để đổi làn, vuốt lên để bay vọt, vuốt xuống để chúi thấp; máy tính dùng phím mũi tên *(guessed)*

**Question:** Né vật cản và chờ dấu nước tiếp theo có đủ cuốn để chơi lại ngay không? *(guessed)*

**Hooks:** mỗi nước bay qua là một dấu hộ chiếu, cảnh đổi theo từng châu

**Intent:** payoff builds *(guessed)*

## Look and references
- Look: 3D hoạt hình tươi sáng, khối tròn mũm mĩm, máy bay đỏ vàng như game 1. Mỗi châu một màu đất, màu trời và công trình riêng. Mọi hình đều được dựng, không emoji, không khối trơn.
- Signature: cổng biên giới có tên nước, bay qua thì con dấu đóng "cộp" lên màn hình *(guessed)*
- References: Subway Surfers (3 làn, vuốt để né, nhịp nhanh dần); game 1 (màu sắc, máy bay)
- View: 3D · Camera: cố định phía sau, hơi cao hơn máy bay, màn hình dọc

## First minute
*(guessed)* Máy bay đã bay sẵn trên đường trống, mũi tên chỉ vuốt sang bên để ăn hàng xu. Tiếp theo là một vật thấp cần bay vọt và một vật cao cần chúi xuống. Bay qua cổng đầu tiên, tên nước hiện ra và con dấu đầu tiên đóng xuống. Vài nước sau thì tốc độ tăng, vật cản dày hơn.

## Challenge
Khoảng 15 giây đầu an toàn, vật cản khó thật từ khoảng giây 40 *(guessed)*. Quệt lần đầu thì máy bay chậm lại và bão đuổi sát, quệt thêm lần nữa khi bão còn ở gần là thua. Bay sạch khoảng 8 giây *(guessed)* thì bão lùi. Tốc độ tăng dần, mỗi châu thêm một loại vật cản. Luôn có ít nhất một đường né được.

## Core loop
- Vuốt để né vật cản và ăn xu.
- Bay qua cổng biên giới thì được đóng dấu nước đó; nước hiếm phải bay trúng con dấu nằm sau cổng.
- Càng xa càng nhanh, sang châu mới thì đổi cảnh và vật cản.
- Bị bão bắt thì xem kỷ lục, chạm một cái để bay lại.

## Goal & fail state
- Mục tiêu mỗi ván: phá kỷ lục số nước bay qua trong một chuyến.
- Mục tiêu dài: đủ 86 dấu trong hộ chiếu, dấu đã đóng thì giữ mãi. Mỗi ván bắt đầu từ một châu khác nhau *(guessed)*.
- Thua: quệt lần hai khi bão đang đuổi sát.

## Features
- [x] Máy bay 3 làn: đổi làn, bay vọt, chúi thấp
- [x] Đường bay ghép từ các đoạn làm sẵn, luôn có lối qua
- [x] Bão đuổi theo, quệt lần hai là thua
- [x] 86 nước với cổng biên giới và con dấu, 5 châu có cảnh và vật cản riêng
- [x] Xu trên đường khó để cộng điểm *(guessed)*
- [x] Sổ hộ chiếu lưu dấu và kỷ lục trên máy người chơi
- [x] Dấu hiếm theo độ khó: Thường qua cổng là có; Hiếm ở một làn; Sử thi trên hoặc dưới vật cản; Huyền thoại sau 4 hàng khó, Thần thoại sau 8 hàng khó, không được quệt; mỗi chuyến chỉ thỉnh thoảng gặp một nước Huyền thoại hoặc Thần thoại còn thiếu, và chỉ có một lần thử
- [x] Đổi quà (bản thử) bằng con dấu: đủ bộ 2 châu đổi quà nhỏ (10), 3 châu quà vừa (5), 4 châu quà lớn (2); con dấu đã đưa thì mất, mỗi người 1 quà
- [x] Một loại tiền là xu: nâng cấp và đổi lượt, không đổi được quà; 500 xu 1 lượt *(giá: guessed)*, đổi thêm tối đa 30 lượt mỗi ngày ngoài 20 lượt sẵn có
- [x] Rã tấm trùng lấy xu hoặc lượt chơi
- [x] Nâng cấp 5 cấp bằng xu: bình xăng, nam châm, vỏ chống bão *(chọn món và giá: guessed)*
- [x] Bình xăng 35 giây, nhặt can xăng trên đường, hết xăng là hết chuyến
- [x] Ảnh thiết kế thật cho 86 tấm và 5 châu, trong prototypes/pictures/
- [x] Chế độ dev: bấm nhanh 3 lần vào tên game, không giới hạn lượt
- [x] Tạm dừng, tắt tiếng, chơi lại bằng một chạm

## Keep
-

## Avoid
- Tên, nhân vật, hình ảnh và giao diện của Subway Surfers *(guessed)*

## Out of scope
- Phát 50 quà thật (đăng nhập, máy chủ giữ điểm, lượt chơi và số quà còn lại): needs a server
- Dùng xu mua máy bay, nhiệm vụ hằng ngày: add it as a feature *(guessed)*
- Nam châm, khiên và vật phẩm khác: change it after play *(guessed)*
- Bảng xếp hạng qua mạng: needs a server *(guessed)*

## Build order
1. Lát cắt: 3 làn, vật cản, bão, cổng và dấu của 86 nước, 5 cảnh châu lục, thua và chơi lại, sổ hộ chiếu
2. Chỉnh tốc độ và mật độ vật cản sau khi anh chơi thử *(guessed)*

---
**Kill condition:** chỉnh hai lần mà vẫn không muốn chơi lại ngay *(guessed)*

**Who it's for / what they feel:** người chơi điện thoại muốn vài phút hồi hộp *(guessed)*
