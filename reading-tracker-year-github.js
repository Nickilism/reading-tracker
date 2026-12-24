/**
 * reading-tracker-year-github.js - 交互式阅读记录生成器
 *
 * 环境要求:
 *   - Node.js 14+
 *
 * 依赖文件:
 *   - template.js (必须，与本脚本同目录)
 *
 * 运行方式:
 *   node reading-tracker-year-github.js
 *   运行后输入年份，直接回车使用当前年份
 *
 * 环境变量:
 *   AIRTABLE_API_KEY - Airtable API Key（必须）
 *
 * 功能说明:
 *   交互式输入年份，从 Airtable 获取该年阅读数据，生成 reading archive/{年份}_reading_tracker.html 文件
 *
 * 输出文件:
 *   reading archive/{年份}_reading_tracker.html (如 reading archive/2026_reading_tracker.html)
 */

const https = require('https');
const fs = require('fs');
const readline = require('readline');
process.env.DOTENV_CONFIG_QUIET = 'true';
require('dotenv').config({ debug: false });
const { buildReportPage } = require('./report-pages');
const { mirrorCovers } = require('./cover-mirror');
const { collectBody } = require('./http-body');

// API Key 从环境变量读取
const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
if (!AIRTABLE_API_KEY) {
  console.error('错误: 请设置 AIRTABLE_API_KEY 环境变量');
  process.exit(1);
}

// Load template: read file as raw string, extract template literal content
const templateContent = fs.readFileSync('./template.js', 'utf8');
const TEMPLATE = templateContent.match(/const template = `([\s\S]*)`;/)[1];
const BASE_ID = 'appJJmTgbDFTEnJxz';
const TABLE_NAME = 'Books';

const COUNTRY_PREFIX_MAP = {
  '[日]': '日本', '[日本]': '日本', '[美]': '美国', '[德]': '德国', '[英]': '英国',
  '[法]': '法国', '[哥伦比亚]': '哥伦比亚', '[秘]': '秘鲁', '[秘鲁]': '秘鲁', '[塞尔维亚]': '塞尔维亚', '[韩]': '韩国', '[俄]': '俄罗斯',
  '[以色列]': '以色列', '[爱尔兰]': '爱尔兰', '[英美]': '英美', '[荷]': '荷兰',
  '[意大利]': '意大利', '[奥]': '奥地利', '[奥地利]': '奥地利', '[阿根廷]': '阿根廷',
  '[波兰]': '波兰', '[葡萄牙]': '葡萄牙', '[古希腊]': '古希腊',
  '[瑞典]': '瑞典', '[加拿大]': '加拿大', '[澳]': '澳大利亚',
  '[挪]': '挪威', '[南非]': '南非',
  '[英国]': '英国', '[加]': '加拿大', '[意]': '意大利', '[波]': '波兰',
  '[阿]': '阿根廷', '[捷克]': '捷克', '[西]': '西班牙',
  '(日)': '日本', '(美)': '美国', '(德)': '德国', '(英)': '英国',
  '(法)': '法国', '(韩)': '韩国', '(俄)': '俄罗斯', '(荷)': '荷兰',
  '(意)': '意大利', '(奥)': '奥地利', '(葡萄牙)': '葡萄牙',
  '(古希腊)': '古希腊', '(俄罗斯)': '俄罗斯',
  '（日）': '日本', '（美）': '美国', '（德）': '德国', '（英）': '英国',
  '（法）': '法国', '（韩）': '韩国', '（俄）': '俄罗斯',
  '（意）': '意大利', '（葡萄牙）': '葡萄牙',
  '〔美〕': '美国', '〔英〕': '英国', '〔日〕': '日本', '〔德〕': '德国',
  '〔法〕': '法国', '〔俄〕': '俄罗斯', '〔意〕': '意大利', '〔波〕': '波兰',
};


// 括号内的简称/别名 → 国名（补充 COUNTRY_PREFIX_MAP 去掉括号后的文字）
const COUNTRY_ALIASES = {
  '中': '中国', '中国': '中国', '清': '中国', '明': '中国', '唐': '中国',
  '宋': '中国', '元': '中国', '汉': '中国', '丹': '丹麦', '丹麦': '丹麦',
  '徳': '德国',
};

const UNKNOWN_COUNTRY = '未标注';

function lookupCountryAlias(text) {
  for (const [prefix, country] of Object.entries(COUNTRY_PREFIX_MAP)) {
    if (prefix.slice(1, -1) === text) return country;
  }
  return COUNTRY_ALIASES[text] || '';
}

// 返回 { country, reason }；reason: prefix | bracket | chinese | translit | translator | latin
function deriveCountryInfo(author, translator) {
  const a = String(author || '');
  // 1. 开头任意括号：[] () （） 【】 〔〕 ［］
  const m = a.match(/^\s*[\[(（【〔［]\s*([^\])）】〕］]+?)\s*[\])）】〕］]/);
  if (m) {
    const known = lookupCountryAlias(m[1]);
    return known ? { country: known, reason: 'prefix' } : { country: m[1], reason: 'bracket' };
  }
  // 2. 名字中间出现的已知前缀
  for (const [prefix, country] of Object.entries(COUNTRY_PREFIX_MAP)) {
    if (a.includes(prefix)) return { country, reason: 'prefix' };
  }
  // 3. 无前缀：去掉括号内容（常为外文原名）后判断
  const nameOnly = a.replace(/[\[(（【〔［《][^\])）】〕］》]*[\])）】〕］》]/g, '').trim();
  if (/[\u4e00-\u9fa5]/.test(nameOnly)) {
    if (/[·.•・．‧]/.test(nameOnly)) return { country: UNKNOWN_COUNTRY, reason: 'translit' };
    if (String(translator || '').trim()) return { country: UNKNOWN_COUNTRY, reason: 'translator' };
    return { country: '中国', reason: 'chinese' };
  }
  return { country: UNKNOWN_COUNTRY, reason: 'latin' };
}

function deriveCountry(author, translator) {
  return deriveCountryInfo(author, translator).country;
}

function processBooks(records) {
  return records.map(r => {
    const b = r.fields || r;
    const start = b['Start Time'] ? new Date(b['Start Time']).toISOString().split('T')[0] : '';
    const finish = b['Finish Time'] ? new Date(b['Finish Time']).toISOString().split('T')[0] : '';
    const rating = b['My Rating'];
    const reportAttachments =
      (Array.isArray(b.Report) && b.Report.length > 0)
        ? b.Report
        : (Array.isArray(b.report) && b.report.length > 0 ? b.report : null);
    if (reportAttachments && reportAttachments.length > 1) {
      console.warn('  注意: ' + (b.Title || '(未命名)') + ' 的 Report 字段有 ' + reportAttachments.length + ' 个附件，仅使用第一个');
    }
    return {
      title: b.Title || '',
      author: b.Author || '',
      translator: b.Translator || '',
      start,
      finish,
      rating: rating !== undefined && rating !== null ? rating : '',
      pages: b.Pages || '',
      doubanLink: b['Douban Link'] || '',
      cover: b['Douban Cover Link'] || '',
      review: b.Review || '',
      id: r.id || '',
      report: reportAttachments
        ? { url: reportAttachments[0].url || '', filename: reportAttachments[0].filename || '' }
        : '',
    };
  });
}

function addDerived(books) {
  books.forEach(b => {
    b.month = b.finish ? new Date(b.finish + 'T00:00:00').getMonth() + 1 : 0;
    b.country = deriveCountry(b.author, b.translator);
  });
  return books;
}

// 国别构建提醒：只警告，不让构建失败
function warnCountries(books) {
  const flagBlock = (templateContent.match(/const COUNTRY_FLAGS = \{([\s\S]*?)\};/) || [])[1] || '';
  const flagged = new Set([...flagBlock.matchAll(/'([^']+)'\s*:/g)].map(x => x[1]));
  const unknown = [], unmapped = [], noFlag = [];
  books.forEach(b => {
    const info = deriveCountryInfo(b.author, b.translator);
    const label = '《' + (b.title || '(未命名)') + '》 ' + b.author;
    if (info.country === UNKNOWN_COUNTRY) unknown.push(label);
    else if (info.reason === 'bracket') unmapped.push(label + ' → ' + info.country);
    if (!flagged.has(info.country)) noFlag.push(label + ' → ' + info.country);
  });
  const show = (title, list) => {
    if (!list.length) return;
    console.warn('\n⚠️ 国别提醒 · ' + title + '（' + list.length + '）:');
    list.forEach(s => console.warn('  ' + s));
  };
  show('未标注，可在 Airtable Author 前补 [国别] 前缀', unknown);
  show('括号文字不在简称表，已直接用作国名', unmapped);
  show('该国别没有国旗', noFlag);
}

function downloadUrl(url) {
  return new Promise((resolve, reject) => {
    let redirects = 0;
    const get = (target) => {
      const req = https.get(target, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          if (++redirects > 5) {
            reject(new Error('重定向次数过多'));
            return;
          }
          get(new URL(res.headers.location, target).toString());
          return;
        }
        if (res.statusCode !== 200) {
          res.resume();
          reject(new Error('HTTP ' + res.statusCode));
          return;
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      });
      req.setTimeout(30000, () => req.destroy(new Error('下载超时')));
      req.on('error', reject);
    };
    get(url);
  });
}

async function fetchReports(books, year) {
  const reportDir = 'reading archive/reports/' + year;
  fs.mkdirSync(reportDir, { recursive: true });
  let reportCount = 0;
  for (const book of books) {
    if (!book.report || typeof book.report !== 'object') continue;
    if (!book.id) {
      console.warn('  跳过报告: ' + (book.title || '(未命名)') + ' 缺少记录 ID');
      book.report = '';
      continue;
    }
    const filename = book.report.filename || '';
    const isHtml = /\.html?$/i.test(filename);
    if (!isHtml && !/\.md$/i.test(filename)) {
      console.warn('  提示: ' + (book.title || '(未命名)') + ' 的报告格式 ' + (filename || '(未知)') + ' 按 Markdown 处理');
    }
    const outPath = reportDir + '/' + book.id + '.html';
    try {
      const content = await downloadUrl(book.report.url);
      const html = buildReportPage({
        year: year,
        title: book.title,
        author: book.author,
        content: content,
        isHtml: isHtml
      });
      fs.writeFileSync(outPath, html, 'utf8');
      book.report = 'reports/' + year + '/' + book.id + '.html';
      reportCount++;
      console.log('  已生成报告: ' + book.title + ' -> ' + outPath);
    } catch (err) {
      console.warn('  报告处理失败，已跳过: ' + (book.title || '(未命名)') + ' - ' + err.message);
      book.report = '';
    }
  }
  if (reportCount > 0) console.log('阅读报告生成完成: ' + reportCount + ' 本');
}

// JSON 注入 <script> 前把 < 转成 \u003c，防止字段里的 </script> 提前闭合脚本；
// replace 用函数形式，避免 JSON 里的 $&、$' 等被当作替换模式
function jsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function generate(year, books) {
  const countryMapStr = JSON.stringify(COUNTRY_PREFIX_MAP).replace(/"/g, "'");
  let output = TEMPLATE
    .replace(/\{\{YEAR\}\}/g, String(year))
    .replace(/\{\{GENERATED_DATE\}\}/g, new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' }))
    .replace('{{COUNTRY_PREFIX_MAP}}', () => countryMapStr)
    .replace('{{BOOKS_JSON}}', () => jsonForScript(books))
    .replace('{{WEREAD_JSON}}', '{}')
    .replace(/\{\{FAVICON_PREFIX\}\}/g, '../');
  return output;
}

function airtableRequest(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.airtable.com',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Authorization': 'Bearer ' + AIRTABLE_API_KEY,
        'Content-Type': 'application/json'
      }
    };
    const req = https.request(options, async (res) => {
      let data;
      try {
        data = await collectBody(res);
      } catch (e) {
        reject(e);
        return;
      }
      if (res.statusCode < 200 || res.statusCode >= 300) {
        reject(new Error('Airtable HTTP ' + res.statusCode + ': ' + data.substring(0, 200)));
        return;
      }
      try { resolve(JSON.parse(data)); }
      catch (e) { reject(new Error('Failed to parse response: ' + data)); }
    });
    req.setTimeout(30000, () => req.destroy(new Error('Airtable 请求超时')));
    req.on('error', reject);
    req.end();
  });
}

async function fetchAirtableRecords(year) {
  const allRecords = [];
  let offset = null;
  do {
    const params = new URLSearchParams({
      'filterByFormula': 'YEAR({Finish Time})=' + year,
      'sort[0][field]': 'Finish Time',
      'sort[0][direction]': 'asc',
      'pageSize': '100'
    });
    if (offset) { params.append('offset', offset); }
    const url = '/v0/' + BASE_ID + '/' + encodeURIComponent(TABLE_NAME) + '?' + params.toString();
    const response = await airtableRequest(url);
    if (response.records) { allRecords.push(...response.records); }
    offset = response.offset;
    await new Promise(r => setTimeout(r, 250));
  } while (offset);
  return allRecords;
}

async function generateForYear(year) {
  if (!/^\d{4}$/.test(year)) {
    console.log('年份格式错误，请输入4位数字年份');
    return;
  }

  const outputFilename = 'reading archive/' + year + '_reading_tracker.html';

  console.log('\n正在从 Airtable 获取 ' + year + ' 年的数据...');
  try {
    const records = await fetchAirtableRecords(year);
    if (!records || records.length === 0) {
      console.log('未找到 ' + year + ' 年的数据');
      return;
    }
    console.log('获取到 ' + records.length + ' 条记录');
    const processed = addDerived(processBooks(records));
    warnCountries(processed);
    await fetchReports(processed, year);
    await mirrorCovers(processed);
    const html = generate(year, processed);
    const cc = {};
    processed.forEach(b => { cc[b.country] = (cc[b.country] || 0) + 1; });
    console.log('\n国别分布:');
    Object.entries(cc).sort((a, b) => b[1] - a[1]).forEach(([c, n]) => console.log('  ' + c + ': ' + n));
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    if (!scripts.length) throw new Error('生成页面无内嵌脚本');
    scripts.forEach((m, i) => {
      try { new Function(m[1]); }
      catch (e) { throw new Error('JS 语法错误（第 ' + (i + 1) + ' 段脚本）: ' + e.message); }
    });
    console.log('\nJS 语法验证: OK（' + scripts.length + ' 段）');
    fs.writeFileSync(outputFilename, html);
    console.log('\n已生成 ' + outputFilename);
  } catch (error) {
    console.error('获取数据失败:', error.message);
  }
}

async function main() {
  const currentYear = String(new Date().getFullYear());
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question('请输入年份（直接回车使用当前年份 ' + currentYear + '）: ', async (year) => {
    rl.close();
    const inputYear = year.trim() || currentYear;
    await generateForYear(inputYear);
  });
}

main().catch(console.error);
