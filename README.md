<p align="center">
  <h1 align="center">Claude Code Game Studios</h1>
  <p align="center">
    Bạn mô tả một game. Claude Code hỏi vài câu, viết bản mô tả một trang,
    rồi dựng thành game chơi được ngay trên trình duyệt.
    <br />
    Sau đó bạn sửa, mở rộng và hoàn thiện game, từng bước một.
  </p>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="Giấy phép MIT"></a>
  <a href="https://code.claude.com/docs"><img src="https://img.shields.io/badge/built%20for-Claude%20Code-f5f5f5?logo=anthropic" alt="Dành cho Claude Code"></a>
  <a href="https://www.buymeacoffee.com/donchitos3"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20this%20project-FFDD00?logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee"></a>
  <a href="https://github.com/sponsors/Donchitos"><img src="https://img.shields.io/badge/GitHub%20Sponsors-Support%20this%20project-ea4aaa?logo=githubsponsors&logoColor=white" alt="GitHub Sponsors"></a>
</p>

---

<a id="make-me-a-game"></a>
## Làm cho tôi một game

Mở Claude Code trong một bản sao của repo này rồi nói bạn muốn gì:

```
/prototype a fishing game where the rare fish only bite at dusk
```

(Ví dụ trên là một game câu cá, trong đó cá hiếm chỉ cắn câu lúc chạng vạng.)

1. **Vài câu hỏi.** Chỉ một lượt, chọn theo thể loại: những lựa chọn định hình
   game, cảm giác khi chơi, hình ảnh, độ khó và mục tiêu. Câu nào cũng có sẵn
   đáp án thường dùng, nên bạn có thể trả lời "bạn chọn đi". Nếu ý tưởng còn
   chung chung ("một game đua xe"), bạn sẽ được chọn trước từ hai hoặc ba ý
   tưởng, mỗi ý một dòng.
2. **Bản mô tả một trang.** `design/game-brief.md` giữ nguyên văn lời bạn, kèm
   hình ảnh, phút chơi đầu tiên, thử thách, các tính năng và những gì để làm
   sau. Bạn đọc rồi chọn Build it, hoặc yêu cầu sửa trước.
3. **Bản dựng đầu tiên.** Một game trình duyệt trong `prototypes/<name>/`, nhấp
   đúp là mở: mọi hình đều được vẽ, không dùng emoji, không sao chép game khác
   và không quá dễ. Phiên làm việc của bạn dựng game ở mức effort hiện tại
   (nói "build it at medium" thì rẻ hơn nhưng game cũng mỏng hơn).
4. **Kiểm tra trước khi giao.** Một loạt phím bấm theo kịch bản trong trình
   duyệt chạy ngầm cho thấy game mở không lỗi và có phản hồi. Chữ quá nhỏ,
   chồng nhau hoặc tràn màn hình, cùng những màn hình bị đứng, được sửa trong
   một lượt. Từng dòng của bản mô tả được đánh dấu đã làm, còn thiếu hoặc bị
   hỏng dựa trên ảnh chụp và code, hoặc ghi là chưa đánh giá nếu không kiểm tra
   được. Bài kiểm tra thật là khi bạn chơi: thẻ bàn giao ghi rõ mục nào đạt,
   mục nào còn hỏng, mục nào là phỏng đoán, và kết thúc bằng dòng "Not yet
   played by a person" (chưa có người chơi thử).

Từ đó game là của bạn, cứ chơi. Sau đó:

- **Sửa bằng cách yêu cầu.** Mỗi thay đổi được đối chiếu với những gì bạn muốn
  giữ và muốn tránh. Mỗi thay đổi bạn chấp nhận là một mốc có thể quay lại. Khi
  bạn muốn tinh chỉnh, game sẽ có thêm một bảng thanh trượt cho mọi thông số.
- **Chia sẻ.** Một bản sạch, không kèm bảng tinh chỉnh và file làm việc, sẵn
  sàng đưa lên itch.io hoặc gửi bằng đường link.
- **Mở rộng.** Khi bạn thích game, nó trở thành một dự án web thật (Vite và
  TypeScript, thông số nằm trong file dữ liệu, có test và bản build). Mỗi buổi
  bạn thêm một tính năng: nói tính năng tiếp theo, nó sẽ được dựng, kiểm tra và
  commit. Sau mỗi tính năng, cùng một lượt chơi với seed cố định được chạy lại
  và mọi khác biệt được báo cho bạn. Story (`/create-stories`, `/dev-story`,
  `/story-done`) chỉ dùng khi bạn yêu cầu.
- **Hoàn thiện.** `/cut` đề xuất phần nên cắt, danh sách cần trau chuốt, và một
  ngày phát hành nếu game làm để bán.

Đã có sẵn một game trình duyệt? `/prototype --from <path>` đưa nguyên một bản
sao vào dự án, để bạn sửa và mở rộng theo cùng cách này.

<a id="what-it-has-been-shown-to-do"></a>
## Những gì đã được kiểm chứng

- **Bản dựng đầu tiên.** Trong một lần so sánh mù với ba ý tưởng game, bản mô
  tả tạo từ các câu hỏi được chọn thay vì bản viết tay ở cả ba lần. Người thử
  nói họ sẵn sàng phát triển tiếp cả sáu game dựng từ hai loại bản mô tả, nên
  xét trên chính các game thì hai loại ngang nhau.
- **Mở rộng.** Một game đã được phát triển từ bản dựng đầu tiên qua sáu story,
  thành một game mà người thử muốn làm tiếp. Đó mới là một game, chưa đủ để
  thành quy luật.
- **Chưa được kiểm chứng:** hướng dùng engine (Godot, Unity, Unreal) và việc
  đào sâu một hệ thống bằng tài liệu thiết kế. Cả hai đã được xây dựng và qua
  các kiểm tra của chính framework, nhưng chưa có thử nghiệm nào như hai mục
  trên.

Các game đó cố tình **không** được kèm theo ở đây: đây là template để bạn clone
và bắt đầu dự án của mình. Game của người khác nằm trong repo của bạn chỉ thêm
bừa bộn, không phải là bằng chứng.

---

## Mục lục

- [Bắt đầu](#getting-started)
- [Engine](#engines)
- [Cấu hình](#configuration)
- [Nâng cấp](#upgrading)
- [Cấu trúc dự án](#project-structure)
- [Hook, quyền và quy tắc](#hooks-permissions-and-rules)
- [Chế độ studio](#studio-mode)
- [Triết lý thiết kế](#design-philosophy)
- [Tùy biến](#customization)
- [Nền tảng hỗ trợ](#platform-support)
- [Cộng đồng](#community)
- [Ủng hộ dự án](#supporting-this-project)
- [Giấy phép](#license)

---

<a id="getting-started"></a>
## Bắt đầu

### Cần có trước

- [Git](https://git-scm.com/)
- [Claude Code](https://code.claude.com/docs/en/setup): nên dùng trình cài đặt chính thức (`npm install -g @anthropic-ai/claude-code` cũng được, cần Node.js 22 trở lên)
- [Python 3](https://www.python.org/): đọc `project.yaml` cho mọi skill và hook; thiếu Python thì mọi thiết lập âm thầm trở về mặc định
- Bash: chạy mọi hook; có sẵn trên macOS và Linux, còn trên Windows thì đi kèm [Git for Windows](https://git-scm.com/downloads/win). Nếu Windows không có Bash, các hook tự bỏ qua và lúc mở phiên sẽ có thông báo rằng các kiểm tra đang tắt
- **Chrome, Edge hoặc Chromium**: `/prototype` dùng để chơi thử và chụp ảnh từng game; thiếu trình duyệt thì các kiểm tra đó ghi là chưa đánh giá
- **Nên có**: [Node.js](https://nodejs.org/) (để mở rộng game thành dự án web, để lấy three.js cho game 3D, và để build và test với engine web) và [jq](https://jqlang.github.io/jq/) (để hook kiểm tra dữ liệu)

Thiếu công cụ tùy chọn thì hook vẫn chạy êm, bạn chỉ mất phần kiểm tra. Có một ngoại lệ cố ý: commit có file dữ liệu JSON sẽ bị chặn nếu không có Python để kiểm tra file đó.

### Cài đặt

1. **Clone hoặc dùng làm template**:
   ```bash
   git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game
   cd my-game
   ```

2. **Mở Claude Code ở thư mục gốc của dự án** (thư mục chứa `CLAUDE.md` và
   `project.yaml`) rồi bắt đầu phiên:
   ```bash
   claude
   ```
   Nếu mở trong thư mục con như `src/`, bạn sẽ mất các hook, quy tắc chặn và
   chế độ hỏi trước khi làm của dự án.

3. **Gõ `/prototype` kèm ý tưởng của bạn**, hoặc **chạy `/start`**. Lệnh này hỏi
   bạn đang ở đâu (muốn có game ngay, có hoặc chưa có ý tưởng, đã có thiết kế rõ
   ràng, đã có sản phẩm) rồi dẫn bạn tới đúng quy trình, không tự giả định.

   Các cách bắt đầu khác:
   - `/next-step`: chỉ ra đúng một bước tiếp theo, dù bạn đang ở đâu
   - `/brainstorm`: tìm ý tưởng game từ con số không
   - `/setup-engine godot 4.7`: cấu hình engine nếu bạn đã biết mình muốn dùng gì
   - `/project-stage-detect`: phân tích một dự án có sẵn

<a id="engines"></a>
## Engine

| Engine | `engine.name` | Thư mục code gốc | Ghi chú |
|--------|---------------|-----------|-------|
| **Web** | `Web` | `src/` | Mặc định cho dự án mới. Game dựng một lượt không cần engine nào; game đã mở rộng là một dự án web. `/setup-engine web` cho chọn bộ khởi đầu: không thêm gì, three.js, Phaser hoặc PixiJS |
| **Godot 4** | `Godot` | `src/` | GDScript, C# hoặc GDExtension |
| **Unity** | `Unity` | `Assets/` | Unity chỉ biên dịch `Assets/` và `Packages/` |
| **Unreal Engine 5** | `Unreal` | `Source/<Module>/` | C++ và Blueprint |

`/setup-engine` ghim phiên bản engine và viết tài liệu tham chiếu cho nó
(`docs/engine-reference/<engine>/`). Khi chưa chọn engine, `/prototype` dựng game
trên trình duyệt trước; bạn chọn engine sau khi đã chơi thử. Thư mục và lệnh mặc
định của từng engine lấy từ một bảng duy nhất, `.claude/engines/engines.tsv`. Nếu
code hoặc test của bạn nằm ở nơi khác, đặt `engine.code_root` hoặc
`engine.test_root` trong `project.yaml`.

<a id="configuration"></a>
## Cấu hình

`project.yaml` ở thư mục gốc của repo là nguồn duy nhất quyết định cách studio
làm việc trên dự án của bạn: engine, quy ước đặt tên, và khối `modes` điều khiển
mức độ quy trình mà mỗi skill áp dụng. `/start` viết file này cho bạn, nên hiếm
khi bạn phải sửa tay.

Thiết lập quan trọng nhất là **`modes.rigor`**: `minimal`, `standard` hoặc `full`.
Đây là một cửa chung cho sáu nút chỉnh riêng (`workflow`: những phần GDD nào bắt
buộc, `docs.density`, `qa.level`, `story_granularity`, `review_mode`: bao nhiêu
agent giám đốc duyệt việc của bạn, và `team.size`), nên `/start` chỉ hỏi một lần
thay vì sáu lần:

- **`minimal`** (mặc định): đường nhẹ. Không cần GDD, tài liệu ngắn gọn, bằng chứng QA tối thiểu, tự duyệt. `/prototype` (câu hỏi, bản mô tả, bản dựng đầu tiên) → chơi và sửa → mở rộng khi chọn PROCEED → mỗi buổi một tính năng: gọi tên tính năng, nó sẽ được dựng, kiểm tra và commit. Story (`/create-stories` → `/dev-story` ↔ `/story-done`) chỉ dùng khi bạn yêu cầu.
- **`standard`**: 5 phần GDD bắt buộc, tài liệu vừa phải, bằng chứng QA tiêu chuẩn, duyệt gọn.
- **`full`**: đủ 8 phần GDD, tài liệu kỹ, bằng chứng QA đầy đủ cho mọi loại story, giám đốc duyệt toàn bộ.

`minimal` là mặc định vì mức nặng hơn tốn nhiều công hơn để có code chạy được mà
không cho kết quả tốt hơn, và cũng không giúp gì thêm khi có người mới tiếp nhận
dự án. Khi dự án lớn lên, bạn nâng mức bằng một lệnh `/project-settings`;
`/next-step` và `/gate-check` sẽ gợi ý khi thấy dấu hiệu.

Có hai lối thoát để một thiết lập chung không trở nên quá cứng nhắc.
**`system_overrides`** giữ riêng một hệ thống ở tiêu chuẩn cao hơn phần còn lại:
hệ thống chiến đấu được làm kỹ trong khi mọi thứ khác vẫn nhẹ.
**`testing.strict`** quy định theo từng loại test (logic, tích hợp, hình ảnh, UI,
cấu hình) rằng thiếu bằng chứng thì chặn story hay chỉ cảnh báo.

Bạn vẫn có thể đặt riêng từng nút trong sáu nút nếu muốn pha trộn (ví dụ
`workflow: full` với `docs.density: terse`: đầy đủ nhưng cô đọng). Hai nút trong
số đó, `review_mode` (`full` / `lean` / `solo`) và `team.size`, còn mang tính **cá
nhân**: rigor đặt mặc định cho cả nhóm, nhưng mỗi người có thể ghi đè trong
`project.local.yaml` (file được gitignore) mà không đụng tới cấu hình chung.
`modes.automation` (AI dừng lại hỏi trước khi làm thường xuyên đến mức nào) nằm
ngoài rigor và cũng ghi đè cá nhân được. `project.goal` (game cho jam, làm vì sở
thích, game để bán, v.v.) là điều bạn muốn từ game; `/start` phỏng đoán giá trị
này và `/cut` đọc nó.

Xem hoặc đổi thiết lập bằng skill `/project-settings`:

```
/project-settings                              # xem cấu hình đang có hiệu lực
/project-settings modes.review_mode            # xem một thiết lập
/project-settings modes.rigor=full             # ghi vào project.yaml (cả nhóm)
/project-settings --local modes.review_mode=solo   # ghi vào project.local.yaml (chỉ mình bạn)
```

Lược đồ đầy đủ và tác dụng của từng thiết lập: `.claude/docs/effects-map.md`.

<a id="upgrading"></a>
## Nâng cấp

Đang dùng phiên bản cũ của template? Xem [UPGRADING.md](UPGRADING.md) để có hướng
dẫn chuyển đổi từng bước, danh sách thay đổi giữa các phiên bản, và file nào ghi
đè được, file nào cần gộp tay.

<a id="project-structure"></a>
## Cấu trúc dự án

```
CLAUDE.md                           # Cấu hình chính
project.yaml                        # Thiết lập dự án: engine, chế độ, mục tiêu
.claude/
  settings.json                     # Hook, quyền, quy tắc an toàn
  agents/                           # 49 định nghĩa agent (markdown + YAML frontmatter)
  skills/                           # 75 skill, cộng ba tên cũ (mỗi cái một thư mục con)
  hooks/                            # 18 script (bash): 15 hook sự kiện, hai script phụ trợ
                                    #   được nạp chung (yaml-helper.sh, update-check.sh), và
                                    #   một công cụ chẩn đoán tùy chọn do bạn tự gắn
  scripts/                          # Script phụ trợ cho skill và hook; mỗi file .sh đều có --help
  rules/                            # 14 bộ quy tắc code theo đường dẫn
  genres/                           # Tài liệu thể loại và hướng dẫn hình ảnh mà /prototype
                                    #   dùng để hỏi và dựng game
  engines/                          # Bảng engine (engines.tsv) và bộ khởi đầu web
  statusline.sh                     # Script dòng trạng thái (context%, model, giai đoạn, epic)
  docs/
    workflow-catalog.yaml           # Định nghĩa quy trình 7 giai đoạn (/next-step đọc file này)
    templates/                      # 62 mẫu tài liệu (kèm hướng dẫn từng phần)
prototypes/                         # Game dựng một lượt, mỗi game một thư mục (tách khỏi src/)
references/                         # Tùy chọn: hình ảnh và âm thanh bạn thích, cho /prototype
src/                                # Mã nguồn game (Godot, Web). Thư mục code gốc
                                    #   TÙY THEO ENGINE: Unity chỉ biên dịch
                                    #   Assets/, Unreal build từ Source/<Module>/
assets/                             # Hình ảnh, âm thanh, VFX, shader, file dữ liệu
design/                             # Bản mô tả game, GDD, tài liệu cốt truyện, thiết kế màn chơi
docs/                               # Tài liệu kỹ thuật, ADR, tham chiếu engine
tests/                              # Bộ test (unit, tích hợp, hiệu năng, chơi thử)
tools/                              # Công cụ build và pipeline
production/                         # Kế hoạch sprint, cột mốc, theo dõi phát hành
studio-tests/                       # QA cho chính các skill và agent, xem bên dưới
```

### Kiểm tra phần bạn tùy biến

Claude Code Game Studios là template để bạn chỉnh sửa. `studio-tests/` giúp bạn
kiểm tra một skill vừa sửa hoặc mới viết có còn ổn không: danh mục của toàn bộ 75
skill và 49 agent, tiêu chí chất lượng theo từng nhóm, đặc tả hành vi, và mẫu để
tự viết đặc tả.

```
/skill-test static [name]     # kiểm tra cấu trúc: 7 mục tuân thủ
/skill-test category [name]   # tiêu chí chất lượng theo nhóm
/skill-test spec [name]       # kiểm tra theo đặc tả hành vi
/skill-test audit             # báo cáo độ phủ trên các skill và agent
/skill-improve [name]         # vòng test, sửa, test lại; giữ hoặc hoàn tác theo điểm
```

Phần này kiểm tra *framework*, không bao giờ kiểm tra game của bạn. Test của game
nằm trong `tests/`.

<a id="hooks-permissions-and-rules"></a>
## Hook, quyền và quy tắc

**Hook** tự chạy trong mọi phiên:

| Hook | Khi nào chạy | Làm gì |
|------|---------|--------------|
| `validate-commit.sh` | PreToolUse (Bash, PowerShell) | Kiểm tra giá trị viết cứng, định dạng TODO, JSON hợp lệ, các phần của tài liệu thiết kế. Thoát sớm nếu lệnh không phải `git commit` |
| `validate-push.sh` | PreToolUse (Bash, PowerShell) | Cảnh báo khi push lên nhánh được bảo vệ, và khi chạy `git tag`, `git merge`, `gh release`, `butler push` và `steamcmd +run_app_build`. Thoát sớm với mọi lệnh khác |
| `validate-read.sh` | PreToolUse (Read) | Từ chối đọc nguyên một tài liệu thiết kế trên 40 KB và trả về các tiêu đề của nó, để lần sau chỉ đọc một phần (`features.read_guard`) |
| `validate-write.sh` | PreToolUse (Write/Edit) | Cảnh báo, không bao giờ chặn, khi một lần ghi phá quy tắc mà skill đã nêu: file không được ghi đè, phần bảo vệ cấu hình, ranh giới prototype, giai đoạn đóng băng bản dịch |
| `validate-registry.sh` | PreToolUse (Write/Edit) | Cảnh báo khi một lần ghi vào registry thực thể hoặc TR-ID sẽ xóa hay đánh số lại một mục, hoặc đặt trạng thái không có trong phần đầu file |
| `validate-assets.sh` | PostToolUse (Write/Edit) | Kiểm tra JSON dữ liệu trong `assets/`, `Assets/` hoặc `Content/`, và tên asset chỉ trong `assets/` của Godot. Thoát sớm nếu file không thuộc các thư mục này |
| `session-start.sh` | Mở phiên | Hiện nhánh hiện tại và các commit gần đây để nắm tình hình |
| `detect-gaps.sh` | Mở phiên | Phát hiện dự án mới (gợi ý `/start`) và tài liệu thiết kế còn thiếu khi đã có code hoặc prototype |
| `pre-compact.sh` | Trước khi nén hội thoại | Ghi log lần nén (kết quả không tới Claude; `session-start.sh` khôi phục ngữ cảnh sau đó) |
| `notify.sh` | Khi hỏi quyền, hoặc không hoạt động khoảng một phút | Hiện thông báo toast trên Windows qua PowerShell |
| `session-stop.sh` | Kết thúc mỗi câu trả lời, chạy nền | Lưu `active.md` vào log phiên và ghi lại hoạt động git |
| `log-agent.sh` | Khi gọi agent | Mở đầu nhật ký kiểm tra: ghi lại lần gọi subagent |
| `log-agent-stop.sh` | Khi agent dừng | Kết thúc nhật ký kiểm tra: hoàn tất bản ghi của subagent |
| `validate-agent-artifact.sh` | Khi agent dừng | Cảnh báo khi subagent dừng mà chưa viết file được giao |
| `validate-skill-change.sh` | PostToolUse (Write/Edit) | Nhắc chạy `/skill-test` sau mọi thay đổi trong `.claude/skills/` |

> **Lưu ý**: `validate-commit.sh`, `validate-push.sh`, `validate-read.sh`, `validate-write.sh`, `validate-registry.sh`, `validate-assets.sh` và `validate-skill-change.sh` chạy ở mỗi lần gọi công cụ Bash, PowerShell, Read, Write hoặc Edit, và thoát ngay (exit 0) khi lệnh hoặc đường dẫn không liên quan. Đây là hành vi bình thường của hook, không phải vấn đề hiệu năng.

**Quy tắc quyền** trong `settings.json` tự cho phép chạy test và các script chỉ đọc của framework, đồng thời chặn thao tác nguy hiểm (force push, `rm -rf`, đọc file `.env`) ở cả công cụ Bash và PowerShell. Các lệnh chỉ đọc như `git status`, `git log` và `ls` không cần quy tắc: Claude Code chạy chúng mà không hỏi. Quy tắc `git` khớp ở bất kỳ đâu sau chữ `git`, nên một lệnh git chỉ nhắc tới `push` rồi sau đó có ` +` hoặc ` -f`, `clean` rồi có ` -f`, hoặc `reset` rồi có `--hard` cũng bị chặn, kể cả khi đó chỉ là nội dung commit như `git commit -m "push + pull"`. Gặp trường hợp này, hãy viết lại nội dung commit.

### Quy tắc theo đường dẫn

Quy tắc code được tự động áp dụng theo vị trí file. Các đường dẫn dưới đây là của
Godot. Mỗi quy tắc cũng khớp với cách bố trí của Unity và Unreal: quy tắc code khớp
với C# trong `Assets/**/Gameplay/` và C++ trong `Source/**/Gameplay/` (cùng `Core`,
`AI`, `Networking`, `UI`), dữ liệu khớp với JSON trong `Assets/**/Data/` và
`Content/**/Data/`, shader khớp theo loại file, còn test khớp với C# trong
`Assets/Tests/` và C++ trong `Source/**/Tests/`.

| Đường dẫn | Yêu cầu |
|------|----------|
| `src/gameplay/**` | Giá trị lấy từ dữ liệu, dùng delta time, không tham chiếu UI |
| `src/core/**` | Không cấp phát bộ nhớ ở đoạn chạy thường xuyên, an toàn đa luồng, API ổn định |
| `src/ai/**` | Ngân sách hiệu năng, dễ debug, tham số lấy từ dữ liệu |
| `src/networking/**` | Server nắm quyền quyết định, thông điệp có phiên bản, bảo mật |
| `src/ui/**` | Không giữ trạng thái game, sẵn sàng dịch ngôn ngữ, dễ tiếp cận |
| `design/gdd/**` | Các phần bắt buộc theo `modes.workflow`, định dạng công thức, trường hợp biên |
| `design/narrative/**` | Cốt truyện nhất quán, giọng nhân vật, mức độ chính thống |
| `assets/data/**/*.json` | JSON hợp lệ, quy ước đặt tên, quy tắc lược đồ |
| `assets/shaders/**` | Quy ước đặt tên, mục tiêu hiệu năng, quy tắc đa nền tảng |
| `**/*.tscn`, `**/*.tres` | Sửa file scene và resource trong editor khi có thể; quy tắc sửa tay an toàn |
| `tests/**` | Cách đặt tên test, yêu cầu độ phủ, mẫu fixture |
| `prototypes/**` | Thông số của game dựng một lượt nằm trong `config.js`, ngẫu nhiên có seed; tiêu chuẩn nới lỏng cho prototype bằng engine và trên giấy |

<a id="studio-mode"></a>
## Chế độ studio

Mọi thứ ở trên là đường nhẹ: một bản mô tả, một game để chơi, mỗi buổi thêm một
tính năng. Với một nhóm, một dự án dài hơi, hoặc người muốn có đủ giấy tờ, dự án
này còn có **chế độ studio**: 49 agent chuyên môn xếp theo cấp bậc như một studio,
mỗi hệ thống một tài liệu thiết kế, các quyết định kiến trúc, epic và sprint, cổng
kiểm tra giữa các giai đoạn, và các quy trình `team-*` phối hợp nhiều agent trên
một tính năng. `/next-step` gợi ý chế độ này một lần khi game đã lớn (khoảng chín
story hoặc tính năng).

### Gồm những gì

| Nhóm | Số lượng | Mô tả |
|----------|-------|-------------|
| **Agent** | 49 | Subagent chuyên về thiết kế, lập trình, mỹ thuật, âm thanh, cốt truyện, QA và sản xuất |
| **Skill** | 75 | Lệnh gạch chéo cho mọi giai đoạn (`/prototype`, `/start`, `/design-system`, `/create-epics`, `/create-stories`, `/dev-story`, `/story-done`, v.v.) |
| **Hook** | 15 | Tự động kiểm tra commit, push, thay đổi asset, việc đọc tài liệu thiết kế, ghi file và registry, vòng đời phiên, nhật ký agent và phát hiện thiếu sót |
| **Quy tắc** | 14 | Quy tắc code theo đường dẫn, áp dụng khi sửa code gameplay, engine, AI, UI, mạng, file scene và asset, v.v. |
| **Mẫu** | 62 | Mẫu tài liệu cho GDD, đặc tả UX, ADR, kế hoạch sprint, thiết kế HUD, khả năng tiếp cận, v.v. |

### Cấp bậc trong studio

Agent chia thành ba tầng, giống cách studio thật vận hành:

```
Tầng 1: Giám đốc
  creative-director    technical-director    producer

Tầng 2: Trưởng bộ phận
  game-designer        lead-programmer       art-director
  audio-director       narrative-director    qa-lead
  release-manager      localization-lead

Tầng 3: Chuyên viên
  gameplay-programmer  engine-programmer     ai-programmer
  network-programmer   tools-programmer      ui-programmer
  systems-designer     level-designer        economy-designer
  technical-artist     sound-designer        writer
  world-builder        ux-designer           prototyper
  performance-analyst  devops-engineer       analytics-engineer
  security-engineer    qa-tester             accessibility-specialist
  live-ops-designer    community-manager
```

Mỗi agent khai báo model trong frontmatter: ba giám đốc yêu cầu Opus,
`lead-programmer` và mười lăm chuyên viên dùng Sonnet, còn ba mươi agent còn lại
**dùng theo model của phiên bạn đang mở**. Hãy xem các tầng là cấp bậc vai trò,
không phải kế hoạch chi phí: phần lớn studio chạy trên model bạn đang dùng.

### Chuyên gia engine

Template có sẵn nhóm agent cho ba engine lớn. Hãy dùng nhóm khớp với dự án của bạn
(dự án web dùng các agent lập trình chung):

| Engine | Agent phụ trách | Chuyên gia phụ |
|--------|-----------|-----------------|
| **Godot 4** | `godot-specialist` | GDScript, Shader, GDExtension |
| **Unity** | `unity-specialist` | DOTS/ECS, Shader/VFX, Addressables, UI Toolkit |
| **Unreal Engine 5** | `unreal-specialist` | GAS, Blueprint, Replication, UMG/CommonUI |

### Lệnh gạch chéo

Gõ `/` trong Claude Code để dùng toàn bộ 75 skill (cộng ba tên cũ trỏ tới tên mới):

**Làm game**
`/prototype` `/cut`

**Làm quen và điều hướng**
`/start` `/next-step` `/project-stage-detect` `/setup-engine` `/adopt` `/project-settings`

**Thiết kế game**
`/brainstorm` `/map-systems` `/design-system` `/quick-design` `/review-all-gdds` `/propagate-design-change`

**Mỹ thuật và asset**
`/art-bible` `/asset-spec` `/asset-audit`

**UX và giao diện**
`/ux-design` `/ux-review`

**Kiến trúc**
`/create-architecture` `/architecture-decision` `/architecture-review` `/create-control-manifest`

**Story và sprint**
`/create-epics` `/create-stories` `/dev-story` `/sprint-plan` `/sprint-status` `/story-readiness` `/story-done` `/estimate`

**Đánh giá và phân tích**
`/design-review` `/code-review` `/balance-check` `/content-audit` `/scope-check` `/perf-profile` `/tech-debt` `/gate-check` `/consistency-check` `/security-audit`

**QA và kiểm thử**
`/qa-plan` `/smoke-check` `/soak-test` `/regression-suite` `/test-setup` `/test-helpers` `/test-evidence-review` `/test-flakiness` `/skill-test` `/skill-improve`

**Sản xuất**
`/milestone-review` `/retrospective` `/bug-report` `/bug-triage` `/reverse-document` `/playtest-report`

**Phát hành**
`/release-checklist` `/launch-checklist` `/write-changelog` `/patch-notes` `/hotfix` `/day-one-patch`

**Sáng tạo và nội dung**
`/vertical-slice` `/onboard` `/localize`

**Phối hợp nhóm** (nhiều agent cùng làm một tính năng)
`/team-combat` `/team-narrative` `/team-ui` `/team-release` `/team-polish` `/team-audio` `/team-level` `/team-live-ops` `/team-qa`

### Chế độ studio tạo ra game hay tạo ra tài liệu?

Câu hỏi hợp lý, và câu trả lời là số đo. Nhiều game được dựng từ cùng một bản mô tả
ở các mức `modes.rigor` khác nhau, rồi đếm số tài liệu mỗi bản viết ra **trước dòng
code game đầu tiên**. Đây là mức nhẹ nhất và nặng nhất:

| `modes.rigor` | Số tài liệu trước dòng code game đầu tiên | Thời gian |
|---|---:|---:|
| `minimal` | **1** (bản mô tả một trang) | 0 phút |
| `standard` | 30 | 58 phút |

Tất cả đều cho ra game chạy được và đã được test. Sau đó hai người đánh giá mù và
một buổi chơi thử với người thật xếp bản `standard` **cuối cùng**: 29 tài liệu thêm
đó đem lại khả năng truy vết, không đem lại game hay hơn. Vì vậy đường nhẹ là mặc
định.

### Chạy game và nhìn tận mắt

Test đạt không nói được gì về một menu bị vẽ ra ngoài màn hình. Vì vậy một story
thay đổi bất cứ thứ gì người chơi nhìn thấy chỉ được đóng khi game đã được mở lên,
quan sát, và có ảnh chụp lưu trong `production/qa/evidence/`. Kiểm tra cú pháp không
phải là chạy game. Điều này đúng ở mọi mức rigor, kể cả `minimal`, nơi được miễn
test tự động nhưng không được miễn việc nhìn game.

### Phối hợp giữa các agent

Agent làm việc theo mô hình phân công có cấu trúc:

1. **Giao việc theo chiều dọc**: giám đốc giao cho trưởng bộ phận, trưởng bộ phận giao cho chuyên viên
2. **Tham vấn theo chiều ngang**: agent cùng tầng có thể hỏi ý kiến nhau nhưng không được ra quyết định ràng buộc ngoài lĩnh vực của mình
3. **Giải quyết bất đồng**: chuyển lên cấp trên chung (`creative-director` về thiết kế, `technical-director` về kỹ thuật)
4. **Lan truyền thay đổi**: `producer` điều phối các thay đổi liên quan nhiều bộ phận
5. **Ranh giới lĩnh vực**: agent không sửa file ngoài lĩnh vực của mình khi chưa được giao rõ ràng

### Cộng tác, không tự chạy một mình

Đây **không** phải hệ thống tự lái. Mọi agent đều theo một quy trình cộng tác chặt chẽ:

1. **Hỏi**: agent đặt câu hỏi trước khi đề xuất giải pháp
2. **Đưa ra lựa chọn**: agent trình bày 2 đến 4 phương án kèm ưu và nhược điểm
3. **Bạn quyết định**: người dùng luôn là người chọn
4. **Bản nháp**: agent cho xem trước khi hoàn tất
5. **Phê duyệt**: không có gì được ghi ra khi bạn chưa đồng ý

Bạn luôn nắm quyền kiểm soát. Agent mang lại cấu trúc và chuyên môn, không tự quyết
thay bạn.

Đó là cách một phiên terminal mở ở thư mục gốc của dự án hoạt động theo mặc định.
Thiết lập tự động hóa `guided` và `autonomous`, cùng auto mode của chính Claude Code,
bỏ bớt một số lần hỏi để đổi lấy tốc độ; xem
[setup-requirements.md](.claude/docs/setup-requirements.md) để biết các cách vào
auto mode.

<a id="design-philosophy"></a>
## Triết lý thiết kế

Template này dựa trên các phương pháp phát triển game chuyên nghiệp:

- **Chơi được trước đã**: có game để chơi trước khi có tài liệu về nó
- **Khung MDA**: phân tích Cơ chế (Mechanics), Động lực (Dynamics) và Thẩm mỹ (Aesthetics) khi thiết kế game
- **Thuyết tự quyết (Self-Determination Theory)**: tự chủ, năng lực và gắn kết trong động lực của người chơi
- **Thiết kế trạng thái dòng chảy (Flow)**: cân bằng giữa thử thách và kỹ năng để giữ người chơi
- **Phân loại người chơi của Bartle**: xác định và kiểm chứng đối tượng người chơi
- **Phát triển dựa trên kiểm chứng**: viết test trước, làm sau

<a id="customization"></a>
## Tùy biến

Đây là **template**, không phải framework đóng. Mọi thứ đều để bạn tùy chỉnh:

- **Thêm hoặc bớt agent**: xóa file agent không cần, thêm agent mới cho lĩnh vực của bạn
- **Sửa prompt của agent**: chỉnh cách agent làm việc, thêm kiến thức riêng của dự án
- **Sửa skill**: chỉnh quy trình cho khớp cách làm của nhóm
- **Thêm quy tắc**: tạo quy tắc theo đường dẫn cho cấu trúc thư mục của bạn
- **Chỉnh hook**: thay đổi độ chặt của kiểm tra, thêm kiểm tra mới
- **Chọn engine**: web, Godot, Unity hoặc Unreal (xem [Engine](#engines)); dùng nhóm agent tương ứng, hoặc không dùng
- **Chỉnh độ nặng của quy trình**: `modes.rigor` và các nút chỉnh bên dưới nó trong `project.yaml` (xem [Cấu hình](#configuration)). Ghi đè cho từng lần chạy bằng `--review solo` ở bất kỳ skill nào có cổng duyệt.

<a id="platform-support"></a>
## Nền tảng hỗ trợ

Được phát triển chủ yếu trên **Windows 10** với Git Bash. Các hook và script cũng được kiểm tra trên **macOS** (bash 3.2 và công cụ BSD có sẵn, có và không có `jq`) và trên **Linux**. Mọi hook đều dùng cú pháp tương thích POSIX (`grep -E`, không dùng `grep -P`) và có phương án dự phòng khi thiếu công cụ. Hook `notify.sh` dùng PowerShell để hiện thông báo toast trên Windows và không làm gì ở nơi khác; thông báo desktop trên macOS và Linux chưa được làm. Nếu gặp lỗi riêng của một nền tảng, hãy tạo issue.

<a id="community"></a>
## Cộng đồng

- **Thảo luận**: [GitHub Discussions](https://github.com/Donchitos/Claude-Code-Game-Studios/discussions) để hỏi đáp, góp ý tưởng và khoe thứ bạn đã làm
- **Issue**: [báo lỗi và đề xuất tính năng](https://github.com/Donchitos/Claude-Code-Game-Studios/issues)

---

<a id="supporting-this-project"></a>
## Ủng hộ dự án

Claude Code Game Studios miễn phí và là mã nguồn mở. Nếu nó giúp bạn tiết kiệm thời gian hoặc phát hành được game, hãy cân nhắc ủng hộ để dự án tiếp tục phát triển:

<p>
  <a href="https://www.buymeacoffee.com/donchitos3"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee"></a>
  &nbsp;
  <a href="https://github.com/sponsors/Donchitos"><img src="https://img.shields.io/badge/GitHub%20Sponsors-ea4aaa?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="GitHub Sponsors"></a>
</p>

- **[Buy Me a Coffee](https://www.buymeacoffee.com/donchitos3)**: ủng hộ một lần
- **[GitHub Sponsors](https://github.com/sponsors/Donchitos)**: ủng hộ định kỳ qua GitHub

Tiền ủng hộ giúp có thời gian bảo trì skill, thêm agent mới, theo kịp thay đổi của Claude Code và API engine, và trả lời các vấn đề từ cộng đồng.

---

*Dành cho Claude Code. Vẫn được bảo trì và mở rộng; mời bạn đóng góp qua [GitHub Discussions](https://github.com/Donchitos/Claude-Code-Game-Studios/discussions).*

<a id="license"></a>
## Giấy phép

Giấy phép MIT. Xem chi tiết trong [LICENSE](LICENSE).
