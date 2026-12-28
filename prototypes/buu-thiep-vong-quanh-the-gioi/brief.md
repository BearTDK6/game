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
After play: "game này dễ quá, a có khoảng 1k user, chơi trong 30 ngày tổng lượt chơi tầm 100k lượt, em design cho a nhé, bưu thiếp phải có độ hiếm nhé"
After play: "5 độ hiếm đi"
After play: "quà thì chỉ có khoảng 50 món quà thôi"
After play: trao quà: 10 quà đua + 40 quà quay
After play: "thêm devmode cho a run mà ko cần lượt"
After play: "bấm 3 lần vào chữ bưu thiếp nhé"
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

**Pitch:** Máy bay tự bay quanh thế giới, bạn canh gió thả dù trúng đảo để mở phong bì bưu thiếp có 5 độ hiếm, gom đủ bưu thiếp của một châu thì đổi lấy cả châu lục đó.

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
*(guessed)* Máy bay đã bay sẵn, phía trước là một đảo to có hòm thư với vòng nhắm nhấp nháy. Chạm một cái, dù rơi trúng, phong bì hiện ra, chạm để mở và thấy bưu thiếp cùng độ hiếm. Mỗi chuyến có 3 dù. Hết dù thì hiện các tấm vừa nhận và số tấm còn thiếu của châu đang chơi.

## Challenge
Thả trúng hay trượt đều mất một dù, 3 dù hoặc 16 đảo là hết chuyến. Độ khó đi theo độ hiếm của đảo: Thường to và đứng yên, Hiếm nhỏ hơn và có gió, Sử thi trôi, Huyền thoại trôi nhanh và gió mạnh, Thần thoại nhỏ nhất, trôi đổi hướng và chỉ hiện từ đảo thứ 9. Gió có từ chuyến thứ 3. Bưu thiếp đã có luôn được giữ.

## Core loop
- Nhìn gió, chạm để thả dù trúng đảo.
- Trúng thì mở phong bì: tấm mới vào album, tấm trùng thành mảnh.
- Châu còn thiếu tối đa 3 tấm thì dùng mảnh đổi tấm thiếu, trừ Huyền thoại và Thần thoại.
- Đủ châu thì đổi lấy châu lục và mở châu kế tiếp.
- Hết 3 dù thì bay chuyến mới, tối đa 10 chuyến mỗi ngày.

## Goal & fail state
- Thắng: đổi đủ 5 châu lục, tức là gom cả 86 bưu thiếp. Mốc ngắn đầu tiên là đổi được một châu.
- Hết chuyến: khi hết 3 dù. Không mất bưu thiếp nào.

## Features
- [x] Máy bay tự bay, chạm để thả dù, có bóng để canh
- [x] 86 bưu thiếp, 5 độ hiếm: Thường 36, Hiếm 25, Sử thi 15, Huyền thoại 6, Thần thoại 4
- [x] Độ hiếm theo độ khó: đảo càng hiếm càng nhỏ, gió càng mạnh, trôi càng nhanh; màu và số sao báo trước
- [x] Mỗi chuyến 16 đảo, 3 dù: tự chọn đảo nào để thả
- [x] Dùng xu mua tấm thiếu từ Thường đến Sử thi khi châu gần đủ; Huyền thoại và Thần thoại phải tự thả trúng
- [x] Đổi quà (bản thử) bằng bưu thiếp: đủ bộ 2 châu đổi quà nhỏ (10), 3 châu quà vừa (5), 4 châu quà lớn (2); bưu thiếp đã đưa thì mất, mỗi người 1 quà
- [x] Một loại tiền là xu: nâng cấp và đổi lượt, không đổi được quà; 250 xu 1 lượt *(giá: guessed)*, đổi thêm tối đa 30 lượt mỗi ngày ngoài 20 lượt sẵn có
- [x] Rã tấm trùng lấy xu hoặc lượt chơi
- [x] Nâng cấp 5 cấp bằng xu: bình xăng, dù lớn, cánh vững *(chọn món và giá: guessed)*
- [x] Hết xăng sau 16 đảo, có đồng hồ xăng
- [x] Ảnh thiết kế thật cho 86 tấm và 5 châu, trong prototypes/pictures/
- [x] Gió, đảo trôi, máy bay nhanh dần
- [x] Mở từng châu: Đại Dương, Mỹ, Phi, Âu, Á; album hiện số tấm còn thiếu
- [x] Đổi đủ bộ lấy châu lục, có màn ăn mừng và màn thắng khi đủ 5 châu
- [x] 3 dù mỗi chuyến, 10 chuyến mỗi ngày, tự lưu trên máy người chơi
- [x] Chế độ dev (bấm nhanh 3 lần vào chữ "Bưu Thiếp" ở màn đầu): bay không giới hạn, để chơi thử

## Keep
-

## Avoid
- Luật phức tạp, chữ hướng dẫn dài, phải suy nghĩ nhiều *(inferred (strong))*

## Out of scope
- Phát 50 quà thật (đăng nhập, máy chủ giữ điểm, lượt chơi và số quà còn lại): needs a server
- Đăng nhập, máy chủ quyết định bưu thiếp và đếm lượt: needs a server
- Bảng xếp hạng và đổi bưu thiếp qua mạng: needs a server *(guessed)*
- Nhiều loại máy bay, nâng cấp: change it after play *(guessed)*

## Build order
1. Lát cắt: bay, thả dù, nhận bưu thiếp, album, đổi châu, hết chuyến, màn hình thắng
2. Chỉnh tốc độ và độ khó sau khi bạn chơi thử *(guessed)*

---
**Kill condition:** chỉnh hai lần mà vẫn không muốn bay thêm chuyến nữa *(guessed)*

**Who it's for / what they feel:** người muốn giết thời gian vài phút, thấy nhẹ đầu và thích gom cho đủ bộ *(guessed)*
