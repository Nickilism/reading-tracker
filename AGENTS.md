# AGENTS.md

## 项目目标

本项目将 Airtable `Books` 表中的阅读记录生成年度静态 HTML 页面，并发布到 GitHub Pages。可选地从微信读书获取划线、想法和热门划线，嵌入每本书的笔记面板。

线上归档页：`https://nickilism.github.io/reading-tracker/`

## 工作原则

- 默认使用中文沟通；结论先行，代码、命令和变量名使用英文。
- 先理解数据流和现有约束，再改代码；不要为“看起来更整洁”而重构无关部分。
- 修改前先确认目标文件是否为生成产物。除非任务明确要求，不直接手改生成的年度 HTML。
- 不读取、输出、提交或修改 `.env`、密钥、Token。环境变量仅通过运行环境或 GitHub Secrets 提供。
- 未经用户明确授权，不执行删除、`git push`、`git rebase`、`git reset --hard`、修改 GitHub Actions/CI 配置或生产发布。

## 目录与文件约定

| 路径 | 角色 | 修改约定 |
| --- | --- | --- |
| `reading-tracker-github.js` | CI/非交互主生成器 | 年度数据处理、Airtable 拉取、微信读书整合与模板注入 |
| `reading-tracker-year-github.js` | 本地交互式生成器 | 保持与主生成器的数据处理逻辑一致；不在此处引入只属于 CI 的行为 |
| `export-wall.js` | 书影墙导出共用脚本 | 年度页与 `all.html` 共用；Canvas 手绘、2 倍 JPG 导出、移动端系统分享；不新增依赖；页眉左标题（DM Serif Display 68px）+ 右大号数量（88px，过长标题自动缩小至 36px），有筛选时标题仍带年份（如 Reading in 2025），下方加副标题（26px 正文字体、#8c857c，基线在标题基线下方 46px）、分隔线与封面墙下移 44px、数量小字为“/ 总数 books”、本数 ≤12 时固定 4 列、文件名加标签；仅搜索（无标签）时标题为 Reading、无副标题；页脚左侧金句（与右侧整组垂直居中）、右侧二维码（QR_ROWS 为 SOURCE_URL 的 33×33 预生成点阵，版本 4、Q 级容错，改网址必须重生成；码点 4px、整体 132px、深灰 #4a453f）+ 下方项目名 Reading Archive（Georgia 常规体 17px）；深色模式：导出时跟随浏览器（matchMedia），深色沿用网站变量（底 #0f0f11、二维码反白 #e9e7e4） |
| `test/wall-export.test.js` | 导出回归测试 | 版式数学、模板与 `all.html` 接线、标题规则、已生成年度页接线一致性 |
| `template.js` | 年度页面的唯一模板 | 修改 UI 或客户端行为时的主入口 |
| `index.html` | 跨年度归档入口与视觉规范源 | 与 `template.js` 共同维护，优先在此确定视觉规范 |
| `weread-api.js` | 微信读书 API 客户端 | 仅负责请求封装与接口参数 |
| `http-body.js` | HTTP 响应体收集 | 先收集全部 Buffer 再整体 UTF-8 解码，避免多字节字符被分块切坏（`data += chunk` 会产生乱码 `�`）；两个生成器与 `weread-api.js` 共用 |
| `weread-match.js` | Airtable/微信读书书籍匹配 | 保持匹配规则可解释，避免无依据地降低匹配门槛 |
| `weread-cache.js` / `weread-cache.json` | 微信读书增量缓存 | JSON 是构建产物兼缓存；CI 自动回写，本地只在需要刷新数据时更新 |
| `reading archive/YYYY_reading_tracker.html` | 年度生成页面（含当年） | 由主生成器生成，统一存放在此目录；当年页（1 月含上一年）由 CI 自动回写 main |
| `reading archive/all.html` | 全部年份总览页（运行时汇总各年度页） | 非生成产物、手工维护；年份范围随当前年份自动扩展，不写死终点 |
| `report-pages.js` | 阅读报告页构建（纯函数） | 两个生成器共享；修改后需重新生成受影响年度页面与报告页 |
| `cover-mirror.js` | 封面本地化镜像 | 由 URL 哈希计算本地文件名、识别本仓库 raw 链接、下载缺失封面；生成器与 sync-covers 共用 |
| `sync-covers.js` | 年度页封面同步/迁移 | 原地把 `reading archive/*.html` 中外链封面替换为 `covers/` 本地路径；不访问 Airtable |
| `covers/` | 封面镜像资源目录 | 资源兼构建产物；文件名 = URL 哈希；CI 自动回写 |
| `vendor/` | 本地化第三方前端库（Chart.js 4.4.1） | 静态资源，版本固定；由年度页相对路径引用 |
| `reading archive/reports/YYYY/<recId>.html` | 年度阅读报告页（构建产物） | 由生成器根据 Airtable `Report` 附件生成；文件名 = Airtable 记录 ID，不要手改；CI 自动回写当年 |
| `builder_offline.js` | 离线页面构建器 | 读取已有年度页面、内联 Chart.js 与 covers/ 封面（缺失远程封面才下载），不访问 Airtable |
| `preview.js` | 本地预览服务器 | 双击 `preview.cmd` 时启动；仅监听本机 127.0.0.1，不访问 Airtable |
| `preview.cmd` | 预览启动器 | 双击即可启动本地预览并自动打开浏览器 |
| `.github/workflows/deploy.yml` | CI 与 GitHub Pages 发布 | 仅在用户明确要求时修改 |

不要将临时文件、下载素材、调试输出放在项目根目录；使用系统临时目录或项目已有的忽略目录。新增长期文档放在 `docs/`，设计与实施记录放在 `docs/superpowers/specs/`、`docs/superpowers/plans/`。

## 数据流与不变量

```text
Airtable Books
  -> reading-tracker-github.js
  -> template.js 注入数据
  -> YYYY_reading_tracker.html
  -> GitHub Pages / index.html

微信读书 API
  -> weread-api.js -> weread-match.js -> weread-cache.json
  -> 年度页面的 WEREAD_JSON

Airtable Report 附件 (.md/.html)
  -> reading-tracker-github.js -> report-pages.js
  -> reading archive/reports/YYYY/<recId>.html
  -> 年度页 BOOKS_JSON 中的 report 相对路径
```

- “已读”以 Airtable `Finish Time` 非空为准；年度查询按 `YEAR({Finish Time})` 筛选。
- Airtable 书籍字段包括：`Title`、`Author`、`Start Time`、`Finish Time`、`My Rating`、`Pages`、`Douban Link`、`Douban Cover Link`、`Review`、`Summary`、`Report`（附件 `.md`/`.html`，可空）。
- 作者字段中的国家前缀用于推导书籍来源；修改 `COUNTRY_PREFIX_MAP` 时，要保持显示名称、统计和现有前缀兼容。
- 阅读报告：构建时下载 `Report` 附件，`.md` 用 `marked` 转 HTML，`.html` 原样放入 `<iframe srcdoc>`；产物为 `reading archive/reports/<年份>/<recId>.html`。书的 `report` 字段保存相对路径，书单书名右侧与详情面板作者下方据此渲染按钮；无报告/下载失败时为 `''`，不渲染、不中断构建。
- 报告页位于 `reading archive/reports/<年份>/`（两级目录），返回年度页链接必须写成 `../../<年份>_reading_tracker.html`；少写一级 `../` 会 404。
- 封面镜像：`Douban Cover Link`（外链或本仓库 raw 链接）→ `cover-mirror.js` → `covers/<sha1(url)>.<ext>` → BOOKS_JSON 中保存 `../covers/...`。存量封面一经入库不再依赖外站；镜像失败保留原链接并告警，不中断构建。
- 微信读书匹配优先级是：有笔记 > 书名精确匹配 > 作者匹配 > 笔记数量。作者为空时仅按书名匹配。
- 书名已匹配（精确或包含）时，作者不匹配不会排除候选，仅降低匹配优先级（导入版作者元数据可能不准确，如《中文打字机》导入版作者误为「张朋亮」）。
- 同一本书存在多个版本时，优先选有笔记的版本；若匹配到的版本无笔记，会按「书名包含」关系在笔记概览中查找同名导入版（导入版文件名较长，如「书楼吊堂_炎昼_王华懋_日_京极夏彦」，normalize 时下划线视为分隔符一并清理）。
- 导入书籍的个人笔记可能来自导入版本，热门划线与推荐值可能来自官方版本；不要把两类数据源混为一谈。
- 缓存按微信读书 `bookId` 存储。`--no-cache` 表示全量刷新；常规构建应复用缓存，避免无意义的 API 请求。

## 模板与设计规则

- `template.js` 是被读取并提取的模板文本，不是可直接执行的普通 JavaScript 模块；不要对它直接运行 `node --check`。
- 生成器会注入 `{{YEAR}}`、`{{GENERATED_DATE}}`、`{{BOOKS_JSON}}`、`{{COUNTRY_PREFIX_MAP}}`、`{{WEREAD_JSON}}`、`{{FAVICON_PREFIX}}`。增删占位符时，必须同步更新生成器。
- 年度页和归档页共用一套设计语言。改视觉规范时，先改 `index.html`，再同步 `template.js`，最后重新生成受影响年度页面。
- 全部年份总览页 `reading archive/all.html` 沿用同一套设计语言与交互模式；改动 `index.html` / `template.js` 的视觉或交互时，需同步检查并更新 `all.html`。
- 国别映射与国旗表存在多份手维护副本，必须同步修改：`COUNTRY_PREFIX_MAP` 位于 `reading-tracker-github.js`、`reading-tracker-year-github.js`、`template.js`（各 1 份）；`COUNTRY_FLAGS` 位于 `template.js` 与 `reading archive/all.html`（各 1 份）。新增/调整国家（作者前缀或旗帜，如 `[挪]` / 🇳🇴）时，务必更新全部副本，并运行 `node --test` 校验（含 country-sync 测试），防止再次出现国旗/前缀缺失。
- 颜色必须通过 CSS 变量定义和引用；不要在组件样式中新增硬编码 hex/rgba 色值。
- 保持页面主体宽度和基础布局：`.page { max-width: 780px; margin: 0 auto; }`，`body { padding: 1.25rem 1rem 2rem; }`。
- 标题栏采用方案二：刊头与轮转光影横幅合并为 `.masthead-card`，搜索框移到卡下；`index.html`、`template.js`、`reading archive/all.html` 与往年页保持一致。左上角「阅读记录」用 Noto Serif SC 900，与横幅统计单位字同字体，`index.html`、`template.js`、`all.html` 与往年页的 Google Fonts 链接都必须带 `family=Noto+Serif+SC:wght@900`（缺了标题回落系统衬线、副标题对齐也失效）；英文副标题保留无衬线，桌面字距 `0.16em`、手机（≤520px）再收紧到 `0.12em`；副标题右移量桌面 `2px`、手机 `1.5px`，补偿宋体标题字形左侧留白，与标题光学左对齐。右上角年份保留 DM Serif Display、900 字重与原字号（基础 3rem，≥768px 为 4rem），只通过 `--year-watermark` 变量适配白卡/深色卡背景，并上移 `0.16em` 与中文标题顶边光学对齐；例外：首页年份区间长，手机（≤520px）收至 `2.5rem`（40px）避免与标题拥挤，年度页单年份与全部年份页 `ALL` 手机保持 3rem。首页两版命名：新版墨纸版（默认）、旧版窗景版（方案二卡内横幅）。墨纸版：封面墙铺满整张标题卡背景，桌面 16 列 × 3 行、手机 8 列 × 3 行自然高度（宽高比 3.691 / 1.845，390px 手机高 198px），顶部纸色渐变罩保标题可读，年份墨色 30% 水印；点统计「页」标签隐蔽切换新旧版，选择存 localStorage `reading-tracker-masthead`；旧版即方案二卡内横幅。年度页与全部年份页已跟随墨纸版（同参数、同「页」标签切换、共用 localStorage 键）；书少处理：池子≥48 队列翻页换书，池子<48 贪心重复填满避相邻同封面、翻页只翻同一本彩色停留 3 秒，池子<8 横幅隐藏退回普通标题卡。
- 移动端顶部规则在 `index.html`、`template.js`、`reading archive/all.html` 保持一致：≤480px 时 `body` padding 收紧为 `1.25rem 0.75rem 1.5rem`；≤520px 时刊头卡 padding 为 18px、`h1` 为 `1.75rem`，右上角年份数字不随窄屏缩小。
- 首页标题固定为「阅读记录」（含 `<title>`），不要改回「阅读记录归档」：否则标题与「2019-YYYY」年份区间在手机宽度会换行，破坏与年份页的顶部对齐。
- 书影墙导出：年度页与 `all.html` 共用 `export-wall.js`，点击「书影留存」标题导出；标题规则：年度页 `Reading in YYYY`、`all.html` 为 `Reading in 2019–当年`、仅搜索（无标签）时为 `Reading`；页眉左侧标题 DM Serif Display 68px、右侧大号阅读数量 88px + 小字 book/books（基线对齐，标题过长自动缩小，最小 36px）；封面墙间距 14、高宽比 1.45、圆角 4、柔和投影 + 1px 描边；列数由 `computeLayout` 按末行排满程度与整图比例（目标高宽比 1.8）打分选择，49 本为 7×7；本数 ≤12 时固定 4 列；筛选状态：页面通过 `getFilterLabel()`（选中“全部”返回 null，其余返回不带 emoji 与数量的干净标签）与 `getTotal()`（未筛选总本数）把筛选传给导出；有筛选时标题仍带年份（如 Reading in 2025），下方显示副标题（26px 正文字体、#8c857c，基线在标题基线下方 46px；国家→“英国作者”，高分/普通/低分→“高分作品”，阅读报告→“有阅读报告”，月份/年份→“3月读过”，Selected Reads 直接用标签），分隔线与封面墙下移 44px、画布高度同步增加，右侧数量为大号筛选本数 + 小字“/ 总数 books”，文件名加上标签（如 my-reading-2026-英国.jpg）；仅搜索（无标签）时标题为 Reading、无副标题、文件名仍用 my-reading.jpg；旧页面没接新函数时当作无筛选；页脚（高 244）：左侧金句（Georgia 斜体 26px，固定两行分段，行中心距 40px，整体与右侧“二维码 + 项目名”整组垂直居中；Georgia 是系统字体，无需等待加载）、右侧二维码（`QR_ROWS` 为 Cloudflare Pages 网址 `https://reading-tracker-nicked.pages.dev/` 预生成的 33×33 点阵，版本 4、Q 级容错，改网址必须重生成，码点 4px、整体 132px、深灰 #4a453f，顶部距分隔线 24px，二维码直接画在背景上、不加白底框），二维码下方一行提示语 “SCAN TO EXPLORE”（与副标题同款无衬线 TEXT_FAMILY，17px 起、比二维码宽时自动缩小到与二维码等宽，#8c857c，相对二维码居中，基线在码底下方 30px）；深色模式：每次导出前按 matchMedia 判定，浅色默认；深色底 #0f0f11、正文 rgba(255,255,255,0.91)、次要 #a19d98、二维码反白 #e9e7e4、占位块 #1a1a1d、描边 rgba(255,255,255,0.12)，封面本身不动；标题字体等待同样不用 `document.fonts.check`（它在回落时也会返回 true），改为直接查 FontFace 是否有已加载的正体字形。导出按 2 倍缩放（宽 2160），画布总像素超 1600 万时自动降倍率。画图前必须确认标题字体真正加载（`document.fonts.check` 轮询，最多等 4 秒，加载不到回落 Georgia），否则细笔画会在用户端断裂。
- 页面应持续支持系统深色模式、移动端笔记底部面板和桌面端右侧笔记面板。
- 阅读报告页是独立 HTML，由 `report-pages.js` 生成，沿用年度页同一组 CSS 变量与字体。

## 构建与验证

```powershell
# 安装依赖
npm install

# 生成当前年份（会访问 Airtable；可能更新微信读书缓存）
node reading-tracker-github.js

# 生成指定年份
node reading-tracker-github.js 2026

# 强制刷新微信读书缓存
node reading-tracker-github.js 2026 --no-cache

# 本地交互式生成
node reading-tracker-year-github.js

# 从已有年度页面生成完全离线版本（会内联 Chart.js；封面优先读 covers/，缺失远程封面才下载）
node builder_offline.js 2026

# 把年度页外链封面同步/迁移到 covers/（历史页迁移或新封面补漏）
node sync-covers.js [年份]

# 跑回归测试（含国别映射/国旗表同步校验）
node --test
```

- 运行主生成器前，明确告知它会访问外部 API 并可能改写 `weread-cache.json` 和目标年度 HTML。
- 生成时若 Airtable `Report` 有附件，会输出 `reading archive/reports/<年份>/` 下的报告页；附件下载失败仅告警并跳过该书。
- 若工作区已有生成页面或缓存的未提交改动，先保留它们；除非用户明确要求，不用构建覆盖。
- 改动普通 JS 模块后运行 `node --check <file>`。验证 `template.js` 时，应按生成器方式注入占位符后，再检查其内嵌脚本语法。
- 改动 UI 时，用浏览器检查归档页、当前年度页、窄屏布局、深色模式、搜索/筛选和笔记面板；网页测试与截图使用 `/browse` skill。

## 自动化与发布

- 工作流在核心文件推送、`repository_dispatch`（`airtable-update`）及手动触发时运行（定时触发已在 55f8f24 移除）。
- 注意触发路径盲区：只改不在触发路径内的文件（如 `export-wall.js`、测试、文档）不会触发部署，改动只进 main 不上 gh-pages；这时需在 Actions 里手动触发一次，或等下次数据更新触发。
- Gitee 国内镜像（2026-12-04 取消）：Gitee Pages 已于 2024 年 5 月下线（官方称暂无重启计划），镜像方案作废，deploy.yml 未加 Gitee 步骤。Gitee 仓库 `nickilism/reading-tracker` 仅作代码镜像留存，未启用。
- 工作流生成当年页面（1 月同时重建上一年），把生成物（`reading archive/`、`covers/`、`weread-cache.json`）以 `chore: sync generated files from CI` 回写 main，再发布整个仓库到 `gh-pages` 分支，使 main 与 gh-pages 内容一致。
- 本地改代码时，验证用的构建会改写当年页、报告、封面和缓存：这些由 CI 维护，不要提交，提交前丢弃；push 前先 `git pull --rebase`（CI 会往 main 推提交）。例外：代码改动影响到往年页面时，往年页面需本地重新生成并随代码提交，CI 不会重建它们。若本地没有 Airtable Key 无法重新生成（且改动只涉及 template.js 的 initWallExport 接线块），可用 `node ~/workspace/github/wall-harness/patch_old_years.js` 把 template.js 的该接线块同步到往年页面——生成器是把 template.js 原样注入的，所以这块文字与重新生成的结果一致；补完后须核对 diff 只改这一块、且往年页内嵌脚本通过语法检查。当年页（2026）仍由 CI 在部署时重建，不要把它随代码推上去。
- 因此改动发布范围或部署配置属于高风险操作，必须先取得用户明确授权。
- Airtable/Zapier 触发与 GitHub Secrets 均是外部配置；本仓库代码改动不得假设这些配置可用。

## 任务路由

- 需求、范围或架构重大调整：先进入 Plan Mode，形成方案并等待确认。
- 故障诊断：使用 `/investigate`。
- 网页行为验证：使用 `/qa` 或 `/qa-only`；视觉审查使用 `/design-review`。
- 代码变更完成后的差异审查：使用 `/review`。
- 发布、合并或部署：使用 `/ship` 或 `/land-and-deploy`，并遵守本文件的授权限制。
