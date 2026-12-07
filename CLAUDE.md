# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A reading tracker that fetches book data from Airtable and generates self-contained HTML pages deployed to GitHub Pages. Includes an archive landing page that aggregates all years, plus an all-years overview page (`reading archive/all.html`) that re-renders every year's books (2019–current) at runtime. The system uses country prefix parsing in author fields to derive book origins. Integrates with WeRead (微信读书) to embed reading highlights, thoughts, and popular highlights into a slide-in panel.

**Live site**: https://nickilism.github.io/reading-tracker/

## Build & Run Commands

```bash
npm install                                    # Install dependencies (dotenv, marked, prettier)
node reading-tracker-github.js [year]          # Generate HTML for year (CI mode, default: current year)
node reading-tracker-github.js 2026 --no-cache # Force full WeRead data refresh (ignore cache)
node reading-tracker-year-github.js            # Generate HTML interactively (prompts for year)
node builder_offline.js <year>                 # Build offline HTML with inlined images & Chart.js
node sync-covers.js [year]              # 把年度页外链封面迁移到 covers/（可选指定年份）
```

## Architecture

### Data Flow
1. **Airtable** (Books table) → **reading-tracker-github.js** (Node.js, fetches via REST API) → **{year}_reading_tracker.html** (self-contained HTML)
2. **WeRead API** (微信读书) → **reading-tracker-github.js** (fetches highlights, thoughts, popular highlights) → embedded in HTML as `{{WEREAD_JSON}}`
3. **Airtable Report attachment** (.md/.html, optional) → generator downloads → **report-pages.js** → `reading archive/reports/{year}/{recordId}.html`; each book's `report` field carries the relative path into `{{BOOKS_JSON}}`
4. **index.html** — Archive landing page that fetches all yearly HTML files, extracts embedded book JSON, and computes aggregate stats across years
5. **reading archive/all.html** — All-years overview: on load, fetches each `{year}_reading_tracker.html` sibling, merges book JSON, and renders yearly chart + cumulative line, year/rating filters (Selected Reads with ties), cover wall, book list, and lazy-loaded WeRead notes panel

### Key Files
- **reading-tracker-github.js** — Non-interactive generator for CI; fetches records from Airtable, fetches WeRead data, processes books, generates HTML by injecting data into template
- **reading-tracker-year-github.js** — Interactive version for local use; uses readline to prompt for year input
- **template.js** — HTML template with `{{PLACEHOLDER}}` syntax; the generator replaces `{{YEAR}}`, `{{GENERATED_DATE}}`, `{{BOOKS_JSON}}`, `{{COUNTRY_PREFIX_MAP}}`, and `{{WEREAD_JSON}}` via String.replace()
- **weread-api.js** — WeRead API client; calls `/shelf/sync`, `/book/info`, `/book/bookmarklist`, `/review/list/mine`, `/book/bestbookmarks`, `/user/notebooks`, `/store/search` via gateway endpoint
- **weread-match.js** — Fuzzy matching logic; maps Airtable books to WeRead books by normalized title+author comparison, prefers versions with notes when duplicates exist
- **weread-cache.js** — Cache management; reads/writes `weread-cache.json` for incremental WeRead data persistence
- **weread-cache.json** — Cached WeRead data (keyed by bookId); committed to git so CI can reuse it
- **report-pages.js** — Shared pure module that builds standalone reading-report pages: `.md` via `marked`, `.html` wrapped in an `<iframe srcdoc>` with auto-height; report pages live at `reading archive/reports/{year}/{recordId}.html`
- **cover-mirror.js** — 封面镜像；计算 `covers/<sha1(url)>.<ext>`、识别本仓库 raw 链接、下载缺失封面；两个生成器与 sync-covers 共用
- **sync-covers.js** — 历史年度页封面迁移工具；原地替换外链封面为 `../covers/<file>`
- **builder_offline.js** — Offline HTML builder; downloads Chart.js, reads local cover files under `covers/` (falls back to downloading unmirrored remote URLs), converts to base64 data URIs, outputs fully self-contained `_offline.html` files
- **vendor/** — 本地化第三方前端库（Chart.js 4.4.1）；由年度页相对路径引用，随页面一起发布
- **preview.js / preview.cmd** — Local preview launcher; double-click `preview.cmd` to start a localhost static server and open the browser (file:// blocks reading local year pages, so a server is required)
- **index.html** — Archive landing page; dynamically generates year cards (2019–current year) with aggregated stats and top-5 book cover fans per card; the top stats strip links to the all-years overview
- **reading archive/all.html** — All-years overview (hand-maintained, not generated); entry is the archive stats bar; year range 2019→current is dynamic
- **.github/workflows/deploy.yml** — GitHub Actions workflow; triggers on push to `main` (when source files change), `repository_dispatch` (`airtable-update`), manual (`workflow_dispatch`), or schedule (Mon/Thu 06:00 UTC); after generating pages it syncs newly downloaded cover files back to `main` (covers/ only)
- **.gitattributes** — Enforces LF line endings for `.html`, `.js`, `.yml`, `.md`, `.json`

### Template Injection Pattern
The generator extracts the template string via regex:
```js
const templateContent = fs.readFileSync('./template.js', 'utf8');
const TEMPLATE = templateContent.match(/const template = `([\s\S]*)`;/)[1];
```
Then replaces placeholders and writes the output HTML file. Placeholders: `{{YEAR}}`, `{{GENERATED_DATE}}`, `{{BOOKS_JSON}}`, `{{COUNTRY_PREFIX_MAP}}`, `{{WEREAD_JSON}}`, `{{FAVICON_PREFIX}}` (`../`；所有年度页面统一存放在 `reading archive/` 目录).

### Country Derivation
Authors are prefixed with country markers in brackets/parentheses (e.g., `[日]`, `(美)`, `〔德〕`). The script strips these to display author names while mapping prefixes to countries. Unmarked Chinese names default to China; unmarked non-Chinese names default to USA.

### Generated HTML Structure
The output HTML embeds all CSS/JS inline. It includes:
- Dark mode via CSS `prefers-color-scheme` media query (no JS toggle)
- Chart.js bar chart for monthly reading counts
- Cover wall grid with hover overlays
- **Book notes panel** — click any cover to open a slide-in panel (desktop: right side, mobile: bottom sheet) showing WeRead highlights, thoughts, popular highlights, and Airtable review
- **Reading report buttons** — books with a `Report` attachment show a button right of the title in the book list and below the author in the notes panel; it opens the standalone report page in a new tab
- Collapsible book list with sort/filter controls (by date, rating, pages; filters by rating tier, country, month)
- Country distribution badges with flag emojis
- All book data serialized as JSON and embedded at generation time (`{{BOOKS_JSON}}` + `{{WEREAD_JSON}}`)

### WeRead Integration

构建时通过微信读书 API 获取笔记数据，嵌入 HTML。使用增量缓存避免重复拉取。

**匹配流程**（`fetchWeReadData()` in `reading-tracker-github.js`）:
1. 调 `/shelf/sync` 获取书架 → 模糊匹配 Airtable 书籍（`matchBooks()` in `weread-match.js`）
2. 对未匹配的书，调 `/user/notebooks` 获取所有有笔记的书 → 再次匹配（覆盖已从书架删除的书）
3. 从 notebooks 补充 `inStoreBookId`（书架 API 不返回此字段），并用 notebooks 的 noteCount 替换无笔记的匹配版本
4. 对匹配成功的书，调 `/book/bookmarklist`（划线）、`/review/list/mine`（想法，过滤 type=4）、`/book/bestbookmarks`（热门划线）
5. 导入书籍（有 `inStoreBookId`）：从官方版本获取热门划线和评分（`fetchBookInfo` + `fetchPopularHighlights`）

**匹配优先级**: 有笔记 > title exact > author 匹配 > 笔记数量。author 为空时仅靠 title 匹配（PDF 导入常见）。

**数据来源**（导入书籍）:
- 划线、想法 → 匹配版本（通常是导入版，有用户笔记）
- 热门划线、推荐值 → 官方版本（通过 `inStoreBookId`）

**缓存机制**: `weread-cache.json` 以 bookId 为 key 缓存数据，每次构建只对新增书调 API。`--no-cache` 强制全量刷新并保存结果。缓存始终写回（无论是否 `--no-cache`）。

**API 网关**: `POST https://i.weread.qq.com/api/agent/gateway`，Bearer token 认证，参数平铺在 body 顶层。

## Automation

GitHub Actions deploys to the `gh-pages` branch. To trigger a deploy:
- **Push**: Push to `main` when `template.js`, `reading-tracker-github.js`, `reading-tracker-year-github.js`, or `index.html` change
- **Automatic**: Airtable record changes → Zapier sends `repository_dispatch` with type `airtable-update`
- **Manual**: GitHub Actions UI → "Run workflow"
- **Scheduled**: Every Monday and Thursday at 06:00 UTC (14:00 Beijing time)

## Environment Variables

- `AIRTABLE_API_KEY` — Required; set via GitHub Secrets. Airtable personal access token with `data.records:read` scope.
- `WEAREAD_API_KEY` — Optional; set via GitHub Secrets or local `.env`. WeRead API key (format `wrk-xxxxxxxx`). Without this, WeRead data fetching is skipped and panels show no notes.
- `BASE_ID` — Hardcoded in script as `appJJmTgbDFTEnJxz`; change here to switch Airtable bases.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore

## Design System

所有页面（index 和各年度 tracker）必须共享同一套视觉规范。以 `index.html` 为 Single Source of Truth。

### Design Tokens

所有颜色从 CSS 变量取值，禁止硬编码 hex/rgba。变量定义见 `index.html` 的 `:root` 和 `@media (prefers-color-scheme: dark)` 块。

关键变量：
- `--bg: #fafaf9` (light) / `#0f0f11` (dark) — 页面底色
- `--bg-alt: #f2f0ee` / `#1a1a1d` — 次级底色
- `--text: #1a1817` / `rgba(255,255,255,0.91)` — 主文字
- `--border: rgba(0,0,0,0.06)` / `rgba(255,255,255,0.06)` — 分割线

### Layout

```css
.page { max-width: 780px; margin: 0 auto; }
body { padding: 2.5rem 1rem 2rem; }
```

≤480px 时（首页与年度页一致）`body` padding 收紧为 `1.5rem 0.75rem 1.5rem`、`h1` 为 `1.55rem`、`year-badge` 保持 3rem 不缩小（≥768px 为 4rem）。首页标题为「阅读记录」（勿改回「阅读记录归档」，以免与年份区间在窄屏换行）。

### Header

```html
<header>
  <div class="title-block"><h1>...</h1><p>...</p></div>
  <div class="year-badge">YYYY</div>
</header>
```

header 使用 `display: flex; align-items: baseline; justify-content: space-between;`
`border-bottom: 1px solid var(--border); padding-bottom: 1.25rem; margin-bottom: 1.25rem;`

搜索框在 header 外部，`margin-bottom: 1.5rem;`

### Typography

字体 URL: `Inter:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700`
h1 基础 1.75rem，>=768px 时 2.25rem，<=480px 时 1.55rem

### Meta

```html
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#fafaf9">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0f0f11">
```

### 修改流程

1. 改 `index.html`
2. 同步改 `template.js`
3. 同步总览页 `reading archive/all.html`（同一套视觉与交互；改设计语言或交互时需检查）
4. 重新生成年度 HTML：`node reading-tracker-github.js <year>`

> 注：`COUNTRY_PREFIX_MAP` / `COUNTRY_FLAGS` 存在多份手维护副本（见 AGENTS.md「模板与设计规则」），改动后运行 `node --test` 校验。
