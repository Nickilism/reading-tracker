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

test('版式：年度墙（49 本）5 列，全部年份（332 本）自动加列且高度受限', () => {
  const annual = wallExport.computeLayout(49);
  assert.equal(annual.cols, 5);
  assert.equal(annual.width, 1080);
  assert.ok(annual.height < 4000, '年度墙不应过高：' + annual.height);

  const all = wallExport.computeLayout(332);
  assert.ok(all.cols > 5, '全部年份应自动加列：' + all.cols);
  assert.ok(all.height <= 12000, '全部年份高度应受限：' + all.height);
  assert.ok(all.width * all.height < 16.7e6, '总像素应在移动端 Safari 画布限制内');
});

test('页脚：来源网址固定为 GitHub 地址，不随当前域名变化', () => {
  const source = fs.readFileSync('export-wall.js', 'utf8');
  assert.match(source, /var SOURCE_URL = 'https:\/\/nickilism\.github\.io\/reading-tracker';/);
  assert.doesNotMatch(source, /window\.location\.origin/);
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
