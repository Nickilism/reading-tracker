const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');

const wallExport = require('../export-wall.js');

function renderTemplate(books) {
  const source = fs.readFileSync('template.js', 'utf8');
  const template = source.match(/const template = `([\s\S]*)`;/)[1];
  return template
    .replace(/\{\{YEAR\}\}/g, '2026')
    .replace('{{GENERATED_DATE}}', '2026-09-02')
    .replace('{{COUNTRY_PREFIX_MAP}}', '{}')
    .replace('{{BOOKS_JSON}}', JSON.stringify(books))
    .replace('{{WEREAD_JSON}}', '{}')
    .replace(/\{\{FAVICON_PREFIX\}\}/g, '../');
}

test('版式：年度墙（49 本）7×7，全部年份（332 本）自动加列且 2 倍导出不超像素上限', () => {
  const annual = wallExport.computeLayout(49);
  assert.equal(annual.cols, 7);
  assert.equal(annual.rows, 7);
  assert.equal(annual.width, 1080);
  assert.equal(annual.height, 1822);
  assert.ok(annual.width * annual.height * 4 < 16000000, '49 本 2 倍导出总像素应低于 1600 万：' + annual.width * annual.height * 4);

  const all = wallExport.computeLayout(332);
  assert.equal(all.cols, 14);
  assert.equal(all.rows, 24);
  assert.equal(all.height, 2732);
  assert.ok(all.height <= 12000, '全部年份高度应受限：' + all.height);
  assert.ok(all.width * all.height * 4 < 16000000, '332 本 2 倍导出总像素应低于 1600 万：' + all.width * all.height * 4);
});

test('版式：本数不超过 12 时固定 4 列，有筛选时页眉加高 44px', () => {
  // 12 本及以下固定 4 列（英国 7 本、3 月 4 本、2019 年 11 本都走这条）
  assert.equal(wallExport.computeLayout(12).cols, 4);
  assert.equal(wallExport.computeLayout(12).rows, 3);
  assert.equal(wallExport.computeLayout(11).cols, 4);
  assert.equal(wallExport.computeLayout(7).cols, 4);
  assert.equal(wallExport.computeLayout(7).rows, 2);
  assert.equal(wallExport.computeLayout(4).cols, 4);
  assert.equal(wallExport.computeLayout(4).rows, 1);
  // 13 本起恢复打分选列，不固定 4 列
  assert.ok([5, 6, 7, 8].includes(wallExport.computeLayout(13).cols));
  // 有筛选时页眉加高 44px（副标题占位），列数与无筛选一致
  const annual = wallExport.computeLayout(49);
  const annualFiltered = wallExport.computeLayout(49, true);
  assert.equal(annualFiltered.cols, 7);
  assert.equal(annualFiltered.rows, 7);
  assert.equal(annualFiltered.height, annual.height + 44);
  assert.equal(annualFiltered.height, 1866);
  assert.equal(annualFiltered.titleBlock, 256);
  assert.equal(annualFiltered.ruleY, 208);
  assert.equal(annual.titleBlock, 212);
  assert.equal(annual.ruleY, 164);
  // 小本数 + 筛选：高度同样只加 44px
  assert.equal(wallExport.computeLayout(7, true).height, wallExport.computeLayout(7).height + 44);
});

test('筛选副标题：按标签种类定文案', () => {
  const sub = wallExport.filterSubtitle;
  assert.equal(sub('英国'), '英国作者');
  assert.equal(sub('未标注'), '未标注作者');
  assert.equal(sub('高分'), '高分作品');
  assert.equal(sub('普通'), '普通作品');
  assert.equal(sub('低分'), '低分作品');
  assert.equal(sub('阅读报告'), '有阅读报告');
  assert.equal(sub('3月'), '3月读过');
  assert.equal(sub('12月'), '12月读过');
  assert.equal(sub('2024年'), '2024年读过');
  assert.equal(sub('Selected Reads'), 'Selected Reads');
});

test('页眉：有筛选时副标题与“/ 总数”数量，文件名加标签', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  // 副标题：26px 正文字体、#8c857c（MUTED）、左对齐、基线在标题基线下方 46px
  assert.match(source, /var HEADER_EXTRA = 44;/);
  assert.match(source, /var SUBTITLE_GAP = 46;/);
  assert.match(source, /ctx\.font = '26px ' \+ TEXT_FAMILY;/);
  assert.match(source, /ctx\.fillText\(filterSubtitle\(filter\.label\), left, HEADER_BASELINE \+ SUBTITLE_GAP\);/);
  // 数量：有筛选时小字是“/ 总数 books”，分隔线用 layout.ruleY（已下移 44px）
  assert.match(source, /'\/ ' \+ filter\.total \+ ' books'/);
  assert.match(source, /ctx\.fillRect\(left, layout\.ruleY, right - left, 1\);/);
  // 文件名：有筛选时加上标签；无筛选（旧页面没接新函数）时当作无筛选
  assert.match(source, /filename\.replace\(\/\\\.jpg\$\/i, '-' \+ filter\.label \+ '\.jpg'\);/);
  assert.match(source, /var filterLabel = \(config\.getFilterLabel && config\.getFilterLabel\(\)\) \|\| null;/);
  assert.match(source, /var filterTotal = \(config\.getTotal && config\.getTotal\(\)\) \|\| books\.length;/);
});

test('页脚：二维码指向 Cloudflare Pages 地址，金句代替说明与网址', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  assert.match(source, /var SOURCE_URL = 'https:\/\/reading-tracker-nicked\.pages\.dev\/';/);
  assert.doesNotMatch(source, /window\.location\.origin/);
  // QR_ROWS 为 33×33 的 0/1 点阵（版本 4，Q 级容错），改 SOURCE_URL 必须重生成
  const rows = source.match(/'([01]{33})'/g);
  assert.ok(rows && rows.length === 33, 'QR_ROWS 应为 33 行：' + (rows && rows.length));
  assert.match(source, /var QR_MODULE = 4;/);
  // 二维码 33×4=132px（116px 是旧 29×29 点阵的算法），颜色 #4a453f，上静区 24px
  assert.match(source, /var QR_COLOR = '#4a453f';/);
  // 页脚底部空间 244-40-24-132=48px；码底到提示语顶约 18px，超过 4 个码点（16px）静区
  assert.ok(244 - 40 - 24 - 33 * 4 >= 16, '页脚底部空间不足 4 个码点');
  // “SCAN TO EXPLORE” 在二维码下方：与副标题同款无衬线（TEXT_FAMILY），#8c857c，相对二维码居中，基线在码底下方 30px；比二维码宽时按比例缩小，刚好与二维码边到边对齐
  assert.match(source, /'SCAN TO EXPLORE'/);
  assert.match(source, /var captionSize = 17;/);
  assert.match(source, /ctx\.font = captionSize \+ 'px ' \+ TEXT_FAMILY;/);
  assert.match(source, /var captionW = ctx\.measureText\('SCAN TO EXPLORE'\)\.width;/);
  assert.match(source, /if \(captionW > qrSize\) captionSize = captionSize \* qrSize \/ captionW;/);
  assert.match(source, /ctx\.fillText\('SCAN TO EXPLORE', qrX \+ qrSize \/ 2, captionY\);/);
  // 金句固定两行分段，Georgia 斜体 26px，行中心距 40px，整体与“二维码 + 提示语”整组垂直居中
  assert.match(source, /'We do not think ourselves into new ways of living;'/);
  assert.match(source, /'we live ourselves into new ways of thinking\.'/);
  assert.match(source, /ctx\.font = 'italic 26px Georgia, serif';/);
  assert.match(source, /ctx\.fillText\(FOOTER_QUOTE_LINES\[0\], left, groupMid - 20\);/);
  assert.match(source, /ctx\.fillText\(FOOTER_QUOTE_LINES\[1\], left, groupMid \+ 20\);/);
  // 金句是系统字体，无需等待加载
  assert.doesNotMatch(source, /loadQuoteFont/);
  assert.doesNotMatch(source, /扫码查看我的阅读记录/);
  assert.doesNotMatch(source, /SOURCE_URL\.replace\('https:\/\/', ''\)/);
});

test('深色模式：导出时跟随浏览器，浅色默认值不变', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  // 每次导出前按 matchMedia 判定并重设全部配色，不是只在加载时判一次
  assert.match(source, /function applyColorScheme\(\) \{/);
  assert.match(source, /matchMedia\('\(prefers-color-scheme: dark\)'\)/);
  assert.match(source, /function exportWall\(config, heading\) \{\n    if \(exporting\) return Promise\.resolve\(\);\n    applyColorScheme\(\);/);
  // 浅色默认值与之前一致
  assert.match(source, /var BG = '#f7f5f0';/);
  assert.match(source, /var QR_COLOR = '#4a453f';/);
  // 深色沿用网站变量：底 #0f0f11、正文近白、次要 #a19d98、二维码反白、占位块 #1a1a1d
  assert.match(source, /bg: '#0f0f11'/);
  assert.match(source, /ink: 'rgba\(255, 255, 255, 0\.91\)'/);
  assert.match(source, /muted: '#a19d98'/);
  assert.match(source, /qr: '#e9e7e4'/);
  assert.match(source, /tileBg: '#1a1a1d'/);
  // 封面投影与描边也走调色板变量，不再写死浅色值
  assert.match(source, /ctx\.shadowColor = SHADOW_COLOR;/);
  assert.match(source, /ctx\.strokeStyle = OUTLINE_COLOR;/);
});

test('字体：年度页模板、全部年份页与首页只加载 DM Serif Display 正体', () => {
  for (const f of ['template.js', 'reading archive/all.html', 'index.html']) {
    const html = fs.readFileSync(f, 'utf8');
    assert.match(html, /family=DM\+Serif\+Display&/, f + ' 应加载 DM Serif Display');
    assert.doesNotMatch(html, /family=DM\+Serif\+Display:ital@0;1/, f + ' 不应再请求用不上的 italic 字形');
  }
});

test('页眉：标题左对齐、右侧大号数量，过长标题自动缩小且不低于 36px', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  assert.match(source, /68px ' \+ TITLE_FAMILY/);
  assert.match(source, /88px ' \+ TITLE_FAMILY/);
  assert.match(source, /while \(size > 36 && ctx\.measureText\(title\)\.width > maxW\)/);
  // 标题字体等待也用 FontFace 扫描，不用可回落的 check
  assert.match(source, /f\.style === 'normal' && f\.status === 'loaded'/);
});

test('模板：引用 export-wall.js，标题按筛选状态切换，导出接线带筛选标签与总数', () => {
  const html = renderTemplate([]);
  assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/);
  assert.match(html, /initWallExport\(\{/);
  assert.match(html, /return 'Reading';/);
  assert.match(html, /return 'Reading in ' \+ YEAR;/);
  assert.match(html, /return 'my-reading-' \+ YEAR \+ '\.jpg';/);
  assert.match(html, /\.wall-header h2\.wall-export/);
  // 有标签筛选时标题仍带年份（副标题带标签）；仅搜索（无标签）时标题才是 Reading
  assert.match(html, /if \(searchQuery && !selFilters.size && !selCountries\.size && !selMonths\.size\) return 'Reading';/);
  // 仅搜索（无标签）时仍用通用文件名；有标签时用年份名，导出脚本再加标签
  assert.match(html, /if \(searchQuery && !selFilters.size && !selCountries\.size && !selMonths\.size\) return 'my-reading\.jpg';/);
  // 筛选标签：评分/报告按钮与点选的国家、月份可叠加，全部未选时返回 null
  assert.match(html, /getFilterLabel: function \(\) \{/);
  assert.match(html, /\[\[\.\.\.selFilters\]\.map\(k => ratingLabels\[k\]\)\.join\('\+'\), \.\.\.selCountries, \.\.\.\[\.\.\.selMonths\]/);
  assert.match(html, /\.filter\(Boolean\)\.join\(' · '\) \|\| null;/);
  assert.match(html, /getTotal: function \(\) \{ return allBooks\.length; \}/);
  const m = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, '应存在内嵌 script');
  assert.doesNotThrow(() => new Function(m[1]), '注入导出接线后内嵌脚本仍应通过语法检查');
});

test('全部年份页：引用 export-wall.js，标题为 2019–当年，导出接线带筛选标签与总数', () => {
  const html = fs.readFileSync('reading archive/all.html', 'utf8');
  assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/);
  assert.match(html, /initWallExport\(\{/);
  assert.match(html, /return 'Reading';/);
  assert.match(html, /return 'Reading in ' \+ START_YEAR \+ '–' \+ CURRENT_YEAR;/);
  assert.match(html, /\.wall-header h2\.wall-export/);
  // 有标签筛选时标题仍带年份范围；仅搜索（无标签）时标题才是 Reading
  assert.match(html, /if \(searchQuery && !selFilters.size && !selCountries\.size && !selYears\.size\) return 'Reading';/);
  assert.match(html, /if \(searchQuery && !selFilters.size && !selCountries\.size && !selYears\.size\) return 'my-reading\.jpg';/);
  assert.match(html, /getFilterLabel: function \(\) \{/);
  assert.match(html, /\[\[\.\.\.selFilters\]\.map\(function \(k\) \{ return ratingLabels\[k\]; \}\)\.join\('\+'\), \.\.\.selCountries,/);
  assert.match(html, /\.filter\(Boolean\)\.join\(' · '\) \|\| null;/);
  assert.match(html, /getTotal: function \(\) \{ return allBooks\.length; \}/);
  const m = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, '应存在内嵌 script');
  assert.doesNotThrow(() => new Function(m[1]), '接线后内嵌脚本仍应通过语法检查');
});

test('标题栏：刊头与横幅合并成卡，搜索行在卡上（下拉露出），年份字体不变', () => {
  const files = [
    'index.html',
    'template.js',
    'reading archive/all.html',
    ...[2019, 2020, 2021, 2022, 2023, 2024, 2025].map(y => 'reading archive/' + y + '_reading_tracker.html')
  ];
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8');
    const card = html.indexOf('<section class="masthead-card');
    const header = html.indexOf('<header>', card);
    const banner = html.indexOf('id="globalSummary"', header);
    const cardEnd = html.indexOf('</section>', banner);
    const search = html.indexOf('class="search-wrap"');
    assert.ok(card !== -1 && header > card && banner > header && cardEnd > banner && search !== -1 && search < card,
      f + ' 应为搜索行在刊头卡上方');
    assert.match(html, /\.year-badge \{\n      font-family: 'DM Serif Display', serif;\n      font-size: 3rem;\n      font-weight: 900;\n      color: var\(--year-watermark\);/,
      f + ' 年份应保留 DM Serif Display、3rem 与 900 字重');
    assert.match(html, /--year-watermark: #e9e5e0;/, f + ' 浅色年份水印色应为 #e9e5e0');
    assert.match(html, /--year-watermark: #242428;/, f + ' 深色年份水印色应为 #242428');
    assert.match(html, /inset-block-start: -0\.16em;/, f + ' 年份数字应上移与中文标题顶边光学对齐');
    assert.match(html, /\.title-block h1 \{\n      font-family: 'Noto Serif SC', serif;\n      font-size: 1\.75rem;\n      font-weight: 900;\n      letter-spacing: 0\.01em;/,
      f + ' 标题应为 Noto Serif SC 900');
    assert.match(html, /\.title-block p \{[\s\S]*?letter-spacing: 0\.16em;/, f + ' 桌面副标题字距应收紧到 0.16em');
    assert.match(html, /\.masthead-card \.title-block p \{ letter-spacing: 0\.12em; margin-inline-start: 1\.5px;(?: margin-top: \d+px;)? \}/, f + ' 手机副标题字距应再收紧到 0.12em 并与标题左对齐');
    assert.match(html, /margin-inline-start: 2px;/, f + ' 桌面副标题应右移 2px 与宋体标题光学对齐');
    assert.match(html, /family=Noto\+Serif\+SC:wght@((600|700);900|900)/, f + ' 应加载 Noto Serif SC 900，否则标题回落系统衬线且副标题对齐失效');
    if (f === 'index.html') {
      assert.match(html, /\.masthead-card \.year-badge \{ font-size: 2\.5rem; \}/, '首页手机年份区间应收至 40px 避免与标题拥挤');
      assert.match(html, /class="masthead-card cover-bg" id="mastheadCard"/, '首页默认墨纸版封面背景标题卡');
      if (!f.includes('2026')) assert.match(html, /masthead-toggle-label/, '首页应有隐蔽开关切换标题卡新旧样式');
      assert.match(html, /\.summary-nums \{[^}]*pointer-events: none;/, '统计层不得挡住整卡跳转链接');
      assert.match(html, /\.masthead-toggle-label \{[^}]*pointer-events: auto;[^}]*z-index: 3;/, '隐蔽开关两版都应压在跳转链接之上，否则窗景版切不回来');
      if (!f.includes('2026')) assert.match(html, /reading-tracker-masthead/, '标题卡新旧选择应记在本机');
      assert.match(html, /\.masthead-card\.cover-bg \{[^}]*aspect-ratio: 3\.691;/, '墨纸版桌面应为 16×3 自然高度');
      assert.match(html, /\.masthead-card\.cover-bg \{ aspect-ratio: 1\.845; \}/, '墨纸版手机应为 8×3 自然高度（390px 宽时 198px）');
    } else {
      assert.doesNotMatch(html, /\.masthead-card \.year-badge \{ font-size: 2\.5rem; \}/, f + ' 年度/全部年份页手机年份应保持 48px');
      if (!html.includes('ct-arrow')) assert.match(html, /\.country-badge \{[^}]*font-size: 12px;\s*font-weight: 600;\s*letter-spacing: 0\.04em;/, f + ' 国家标签字体应与筛选标签统一为 12px/600/0.04em');
      if (!html.includes('ct-arrow')) assert.match(html, /button\.country-badge \{ font-family: inherit;/, f + ' 国家标签按钮不得用 font: inherit 覆盖字号字重');
      if (!html.includes('ct-arrow')) assert.doesNotMatch(html, /button\.country-badge \{ font: inherit;/, f + ' 国家标签按钮不应残留 font: inherit');
      assert.match(html, /fc-band/, f + ' 评分分布书脊尺应存在'); assert.match(html, /评分分布/, f + ' 评分分布标题应存在');
      if (!f.includes('2026')) assert.match(html, /class="masthead-card cover-bg" id="mastheadCard"/, f + ' 默认墨纸版封面背景标题卡');
      if (!f.includes('2026')) assert.match(html, /masthead-toggle-label/, f + ' 应有点统计「页」切换墨纸/窗景');
      if (!f.includes('2026')) assert.match(html, /reading-tracker-masthead/, f + ' 墨纸/窗景选择应与首页共用 localStorage 键');
      if (!f.includes('2026')) assert.match(html, /const WALL_SIZE = 48;/, f + ' 墨纸版桌面应为 16×3=48 格');
      if (!f.includes('2026')) assert.match(html, /function fillWallCells/, f + ' 书少时应贪心填墙避相邻同封面');
      if (!f.includes('2026')) assert.match(html, /function flipWallCell/, f + ' 应有翻页钟换图');
    }
    assert.doesNotMatch(html, /letter-spacing: 0\.(24|32)em;/, f + ' 不应残留旧副标题字距');
  }
});

test('已生成的年度页：与模板一致的导出接线（含筛选标签与新标题）', () => {
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
  for (const y of years) {
    const html = fs.readFileSync('reading archive/' + y + '_reading_tracker.html', 'utf8');
    assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/, y + ' 年页应引用导出脚本');
    assert.match(html, /initWallExport\(\{/, y + ' 年页应有导出初始化');
    assert.match(html, /\.wall-header h2\.wall-export/, y + ' 年页应有可点击标题样式');
    // 往年页也要带筛选接线与去 My 的标题（模板改动后须同步到往年页，见 AGENTS.md）
    assert.match(html, /getFilterLabel: function \(\) \{/, y + ' 年页应有筛选标签接线');
    assert.match(html, /getTotal: function \(\) \{ return allBooks\.length; \}/, y + ' 年页应有总数接线');
    assert.match(html, /return 'Reading in ' \+ YEAR;/, y + ' 年页标题应为 Reading in YYYY');
    assert.doesNotMatch(html, /My Reading/, y + ' 年页标题不应再带 My');
    if (y < 2026) { // 2026 本地为过期副本，CI 按模板重建
      assert.match(html, /class="masthead-card cover-bg" id="mastheadCard"/, y + ' 年页应同步墨纸版标题卡');
      assert.match(html, /function flipWallCell/, y + ' 年页应同步翻页钟');
    }
    const m = html.match(/<script>([\s\S]*?)<\/script>/);
    assert.ok(m, y + ' 年页应存在内嵌 script');
    assert.doesNotThrow(() => new Function(m[1]), y + ' 年页内嵌脚本应通过语法检查');
  }
});
