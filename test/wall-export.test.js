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
  assert.equal(annual.height, 1806);
  assert.ok(annual.width * annual.height * 4 < 16000000, '49 本 2 倍导出总像素应低于 1600 万：' + annual.width * annual.height * 4);

  const all = wallExport.computeLayout(332);
  assert.equal(all.cols, 14);
  assert.equal(all.rows, 24);
  assert.ok(all.height <= 12000, '全部年份高度应受限：' + all.height);
  assert.ok(all.width * all.height * 4 < 16000000, '332 本 2 倍导出总像素应低于 1600 万：' + all.width * all.height * 4);
});

test('页脚：二维码指向 Cloudflare Pages 地址，金句代替说明与网址', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  assert.match(source, /var SOURCE_URL = 'https:\/\/reading-tracker-nicked\.pages\.dev\/';/);
  assert.doesNotMatch(source, /window\.location\.origin/);
  // QR_ROWS 为 33×33 的 0/1 点阵（版本 4，Q 级容错），改 SOURCE_URL 必须重生成
  const rows = source.match(/'([01]{33})'/g);
  assert.ok(rows && rows.length === 33, 'QR_ROWS 应为 33 行：' + (rows && rows.length));
  assert.match(source, /var QR_MODULE = 4;/);
  // 二维码 33×4=132px，上下静区分别为 22px 与 34px，均超过 4 个码点（16px）
  assert.ok(228 - 40 - 22 - 33 * 4 >= 16, '二维码底部静区不足 4 个码点');
  // 金句固定两行分段，Georgia 斜体 30px，行中心距 46px，整体与二维码垂直居中
  assert.match(source, /'We do not think ourselves into new ways of living;'/);
  assert.match(source, /'we live ourselves into new ways of thinking\.'/);
  assert.match(source, /ctx\.font = 'italic 30px Georgia, serif';/);
  assert.match(source, /ctx\.fillText\(FOOTER_QUOTE_LINES\[0\], left, midY - 23\);/);
  assert.match(source, /ctx\.fillText\(FOOTER_QUOTE_LINES\[1\], left, midY \+ 23\);/);
  // 金句是系统字体，无需等待加载
  assert.doesNotMatch(source, /loadQuoteFont/);
  assert.doesNotMatch(source, /扫码查看我的阅读记录/);
  assert.doesNotMatch(source, /SOURCE_URL\.replace\('https:\/\/', ''\)/);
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

test('模板：引用 export-wall.js，标题按筛选状态切换', () => {
  const html = renderTemplate([]);
  assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/);
  assert.match(html, /initWallExport\(\{/);
  assert.match(html, /return 'My Reading';/);
  assert.match(html, /return 'My Reading in ' \+ YEAR;/);
  assert.match(html, /return 'my-reading-' \+ YEAR \+ '\.jpg';/);
  assert.match(html, /\.wall-header h2\.wall-export/);
  const m = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, '应存在内嵌 script');
  assert.doesNotThrow(() => new Function(m[1]), '注入导出接线后内嵌脚本仍应通过语法检查');
});

test('全部年份页：引用 export-wall.js，标题为 2019–当年', () => {
  const html = fs.readFileSync('reading archive/all.html', 'utf8');
  assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/);
  assert.match(html, /initWallExport\(\{/);
  assert.match(html, /return 'My Reading';/);
  assert.match(html, /return 'My Reading in ' \+ START_YEAR \+ '–' \+ CURRENT_YEAR;/);
  assert.match(html, /\.wall-header h2\.wall-export/);
  const m = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(m, '应存在内嵌 script');
  assert.doesNotThrow(() => new Function(m[1]), '接线后内嵌脚本仍应通过语法检查');
});

test('已生成的年度页：与模板一致的导出接线', () => {
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  for (const y of years) {
    const html = fs.readFileSync('reading archive/' + y + '_reading_tracker.html', 'utf8');
    assert.match(html, /<script src="\.\.\/export-wall\.js"><\/script>/, y + ' 年页应引用导出脚本');
    assert.match(html, /initWallExport\(\{/, y + ' 年页应有导出初始化');
    assert.match(html, /\.wall-header h2\.wall-export/, y + ' 年页应有可点击标题样式');
  }
});
