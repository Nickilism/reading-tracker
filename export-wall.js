/**
 * export-wall.js — 书影墙导出（年度页 + 全部年份页共用）
 *
 * 用法（在页面内嵌脚本末尾调用一次）：
 *   initWallExport({
 *     getBooks: function () { return getSortedList(getFilteredBooks()); },
 *     getTitle: function () { return 'Reading in ' + YEAR; },
 *     getFilename: function () { return 'my-reading-' + YEAR + '.jpg'; }
 *   });
 *
 * 行为：
 *   - 点击 .wall-header h2（“书影留存”）即导出当前墙面上的书；
 *   - 图片为 JPG（0.92），宽最高 2160px；页眉是标题和阅读数量，中间是封面墙，页脚是金句、二维码与项目名；
 *   - 触屏设备优先调系统分享菜单（可存相册或发给其他 App），否则直接下载；
 *   - 封面加载失败时用书名占位块代替，不中断整图；
 *   - 零第三方依赖，不改动页面原有数据与渲染逻辑。
 */

(function () {
  'use strict';

  // 版式尺寸均为“设计稿像素”（宽 1080），导出时按 EXPORT_SCALE 放大，保证清晰。
  var WIDTH = 1080;
  var PAD_X = 56;
  var GAP = 14;
  var COVER_RATIO = 1.45; // 封面高 : 宽，接近常见书籍开本，减少裁切
  var COVER_RADIUS = 4; // 小圆角，更像书而不是 App 图标
  var HEADER_BLOCK = 212; // 页眉：标题 + 数量 + 分隔线 + 与墙面的间距
  var HEADER_BASELINE = 128;
  var HEADER_RULE_Y = 164;
  var HEADER_EXTRA = 44; // 有筛选时页眉加高：副标题占位，分隔线与封面墙整体下移 44px
  var SUBTITLE_GAP = 46; // 副标题基线在标题基线下方 46px
  var FOOTER_BLOCK = 244; // 页脚：分隔线 + 金句 / 二维码 + 项目名 + 底部留白
  var EXPORT_SCALE = 2;
  var MAX_HEIGHT = 12000; // 设计稿高度上限
  var MAX_PIXELS = 16000000; // 画布总像素上限（移动端 Safari 限制）
  var TITLE_FAMILY = '"DM Serif Display"';
  var TITLE_FONT = '68px ' + TITLE_FAMILY;
  var QUOTE_FONT = '500 26px "Dancing Script"'; // 金句：Google Fonts 手写体，500 重
  var TEXT_FAMILY = 'Inter, "Noto Sans SC", sans-serif';
  var BG = '#f7f5f0';
  var INK = '#1f1c19';
  var MUTED = '#8c857c';
  var QR_COLOR = '#4a453f'; // 二维码深灰，比正文墨色浅一档
  var RULE = 'rgba(31, 28, 25, 0.14)';
  var TILE_BG = '#ebe7df';
  var TILE_TEXT = '#6f685f';
  var SHADOW_COLOR = 'rgba(48, 38, 26, 0.18)'; // 封面投影
  var OUTLINE_COLOR = 'rgba(0, 0, 0, 0.08)'; // 封面 1px 描边
  // 深色模式：每次导出前按浏览器 prefers-color-scheme 重设全部配色（与网站现有的
  // 深色变量一致）；浅色是默认值。Node 下跑测试时 window 不存在，直接走浅色。
  var LIGHT_COLORS = {
    bg: '#f7f5f0', ink: '#1f1c19', muted: '#8c857c', qr: '#4a453f',
    rule: 'rgba(31, 28, 25, 0.14)', tileBg: '#ebe7df', tileText: '#6f685f',
    shadow: 'rgba(48, 38, 26, 0.18)', outline: 'rgba(0, 0, 0, 0.08)'
  };
  var DARK_COLORS = {
    bg: '#0f0f11', ink: 'rgba(255, 255, 255, 0.91)', muted: '#a19d98', qr: '#e9e7e4',
    rule: 'rgba(255, 255, 255, 0.12)', tileBg: '#1a1a1d', tileText: '#a19d98',
    shadow: 'rgba(0, 0, 0, 0.35)', outline: 'rgba(255, 255, 255, 0.12)'
  };
  function applyColorScheme() {
    var dark = typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var c = dark ? DARK_COLORS : LIGHT_COLORS;
    BG = c.bg; INK = c.ink; MUTED = c.muted; QR_COLOR = c.qr;
    RULE = c.rule; TILE_BG = c.tileBg; TILE_TEXT = c.tileText;
    SHADOW_COLOR = c.shadow; OUTLINE_COLOR = c.outline;
  }
  // 来源网址固定为 Cloudflare Pages 地址（大陆可直连），不随当前域名变化。
  var SOURCE_URL = 'https://reading-tracker-nicked.pages.dev/';
  // SOURCE_URL 的二维码点阵（33×33，版本 4，Q 级容错，预先生成，无需第三方库）。
  // 注意：修改 SOURCE_URL 时必须同时重新生成这份点阵。
  var QR_ROWS = [
    '111111100000001001111001001111111', '100000101100101010100111101000001',
    '101110101111001011000010001011101', '101110100011110000011011101011101',
    '101110100101110101001100001011101', '100000100011100110111100101000001',
    '111111101010101010101010101111111', '000000000110111101101000000000000',
    '011101100111100011110100000000110', '010001011001010010011101001101101',
    '000110110010101101000011010111011', '101101010101000000100010111101011',
    '101101110011111100100010010111011', '010110011100111001100000110001110',
    '101011100100010111100100101011000', '110111010000100010111110011001100',
    '001111101011010101011101011011100', '000000010111110110001011101011011',
    '110101110000000110001110000110110', '111101011000101010001011001010011',
    '111110111111100110010100000001101', '101000010111100010100011001000101',
    '000101111000111011001011101100111', '010001011011010101010001111111000',
    '101001101010000101100010111110001', '000000001000111000010011100011000',
    '111111100011000111010101101010010', '100000101001100111010101100011101',
    '101110100100000000101101111110101', '101110101110111110110011000100111',
    '101110101011100010001111101101000', '100000101000110000110001101110001',
    '111111100100010010101101000010100'
  ];
  var QR_MODULE = 4; // 每个码点的边长（33×33 点阵，整体 132px；116px 是旧 29×29 点阵的算法）
  // 页脚金句（固定两行分段；代替原来的“扫码查看”说明与网址）。
  var FOOTER_QUOTE_LINES = [
    'We do not think ourselves into new ways of living;',
    'we live ourselves into new ways of thinking.'
  ];

  var exporting = false;

  /**
   * 按书本数量算版式：优先让最后一行尽量排满，同时让整图比例适合手机查看
   * （49 本时正好 7×7）。书很多时自动加列。
   */
  function computeLayout(count, filtered) {
    var titleBlock = HEADER_BLOCK + (filtered ? HEADER_EXTRA : 0);
    var ruleY = HEADER_RULE_Y + (filtered ? HEADER_EXTRA : 0);
    // 本数不超过 12 时固定 4 列；其余按末行排满程度与整图比例打分选列
    var options = count <= 12 ? [4] : (count > 120 ? [8, 9, 10, 12, 14] : [5, 6, 7, 8]);
    var best = null;
    options.forEach(function (cols) {
      var rows = Math.ceil(count / cols);
      var coverW = (WIDTH - PAD_X * 2 - GAP * (cols - 1)) / cols;
      var coverH = coverW * COVER_RATIO;
      var height = Math.ceil(titleBlock + rows * coverH + Math.max(0, rows - 1) * GAP + FOOTER_BLOCK);
      var empty = (rows * cols - count) / cols; // 末行空缺比例
      var score = empty + Math.abs(height / WIDTH - 1.8) * 0.35 + (height > MAX_HEIGHT ? 100 : 0);
      if (!best || score < best.score) {
        best = {
          score: score, width: WIDTH, height: height, cols: cols, rows: rows,
          coverW: coverW, coverH: coverH,
          padX: PAD_X, gap: GAP,
          titleBlock: titleBlock, footerBlock: FOOTER_BLOCK, ruleY: ruleY
        };
      }
    });
    return best;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // 按行居中排布文字（中英文混排按字切分），返回实际行数
  function wrapLines(ctx, text, maxWidth, maxLines) {
    var lines = [];
    var line = '';
    var i, ch, test;
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
        if (lines.length >= maxLines) return lines;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines.slice(0, maxLines);
  }

  function loadImage(src, timeoutMs) {
    return new Promise(function (resolve) {
      var img = new Image();
      var done = false;
      var timer = setTimeout(function () {
        if (!done) { done = true; resolve(null); }
      }, timeoutMs || 8000);
      // anonymous 跨域：同源封面正常加载；外站无 CORS 时直接失败走占位块，
      // 不会污染画布导致整图无法导出。
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        if (!done) { done = true; clearTimeout(timer); resolve(img); }
      };
      img.onerror = function () {
        if (!done) { done = true; clearTimeout(timer); resolve(null); }
      };
      img.src = src;
    });
  }

  function loadAll(urls, concurrency) {
    var results = new Array(urls.length);
    var next = 0;
    function worker() {
      if (next >= urls.length) return Promise.resolve();
      var i = next++;
      return loadImage(urls[i]).then(function (img) {
        results[i] = img;
        return worker();
      });
    }
    var workers = [];
    var n = Math.min(concurrency, urls.length);
    for (var w = 0; w < n; w++) workers.push(worker());
    return Promise.all(workers).then(function () { return results; });
  }

  // 等标题与金句字体真正可用再画：笔画细，未加载完就画会回落到其他字体；
  // 加载不出来时（弱网）也不要无限等，4 秒后走回落。注意：不用
  // document.fonts.check —— 它在字体未加载时也会因“可用回落”而返回 true；
  // 改为直接查 FontFace，必须有已加载的正体字形才算数。
  function waitForFont(family, loadSpec) {
    function loaded() {
      try {
        if (!document.fonts) return true;
        var ok = false;
        document.fonts.forEach(function (f) {
          if (f.family === family && f.style === 'normal' && f.status === 'loaded') ok = true;
        });
        return ok;
      } catch (e) {
        return true;
      }
    }
    try {
      if (document.fonts && document.fonts.load) {
        document.fonts.load(loadSpec).catch(function () { /* 忽略，走回落 */ });
      }
    } catch (e) { /* 忽略，走回落 */ }
    if (loaded()) return Promise.resolve();
    var waited = 0;
    return new Promise(function (resolve) {
      var timer = setInterval(function () {
        waited += 250;
        if (loaded() || waited >= 4000) {
          clearInterval(timer);
          resolve();
        }
      }, 250);
    });
  }

  function loadTitleFont() {
    return waitForFont('DM Serif Display', TITLE_FONT);
  }

  // 金句字体 Dancing Script 同样是 Google Fonts 字体，导出前也要等它加载，
  // 否则金句会回落成通用手写体。
  function loadQuoteFont() {
    return waitForFont('Dancing Script', QUOTE_FONT);
  }

  // 封面下的柔和投影，让白底封面不会融进背景
  function drawShadow(ctx, x, y, w, h) {
    ctx.save();
    ctx.shadowColor = SHADOW_COLOR;
    // 阴影参数不受画布缩放影响，需要手动乘上缩放倍数
    var k = ctx.getTransform ? ctx.getTransform().a : 1;
    ctx.shadowBlur = 10 * k;
    ctx.shadowOffsetY = 4 * k;
    roundRectPath(ctx, x, y, w, h, COVER_RADIUS);
    ctx.fillStyle = TILE_BG;
    ctx.fill();
    ctx.restore();
  }

  function drawOutline(ctx, x, y, w, h) {
    roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, COVER_RADIUS);
    ctx.strokeStyle = OUTLINE_COLOR;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function drawCoverFit(ctx, img, x, y, w, h) {
    var scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    var sw = w / scale;
    var sh = h / scale;
    var sx = (img.naturalWidth - sw) / 2;
    var sy = (img.naturalHeight - sh) / 2;
    ctx.save();
    roundRectPath(ctx, x, y, w, h, COVER_RADIUS);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function drawPlaceholder(ctx, title, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, COVER_RADIUS);
    ctx.fillStyle = TILE_BG;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = TILE_TEXT;
    var size = Math.max(12, Math.round(w / 8));
    ctx.font = size + 'px ' + TEXT_FAMILY;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var lines = wrapLines(ctx, title || '', w - 20, 4);
    var lineHeight = Math.round(size * 1.4);
    var startY = y + h / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach(function (line, i) {
      ctx.fillText(line, x + w / 2, startY + i * lineHeight);
    });
    ctx.restore();
  }

  // 页眉：左侧标题，右侧大号阅读数量，两者基线对齐
  // 筛选副标题：标签本身不带 emoji 与数量，文案按标签种类定——
  // 国家（英国）→“英国作者”，高分/普通/低分→“高分作品”，
  // 阅读报告→“有阅读报告”，月份（3月）/年份（2024年）→“3月读过”，
  // Selected Reads 直接用标签本身。
  function filterSubtitle(label) {
    if (label === '阅读报告') return '有阅读报告';
    if (/^\d{1,2}月$/.test(label)) return label + '读过';
    if (/^\d{4}年$/.test(label)) return label + '读过';
    if (label === '高分' || label === '普通' || label === '低分') return label + '作品';
    if (label === 'Selected Reads') return label;
    return label + '作者';
  }

  function drawHeader(ctx, layout, title, count, filter) {
    var left = layout.padX;
    var right = layout.width - layout.padX;
    // 有筛选时小字是“/ 总数 books”，否则是 book/books
    var unit = filter ? '/ ' + filter.total + ' books' : (count === 1 ? 'book' : 'books');
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'right';

    ctx.fillStyle = MUTED;
    ctx.font = '22px ' + TEXT_FAMILY;
    ctx.fillText(unit, right, HEADER_BASELINE);
    var unitW = ctx.measureText(unit).width;

    ctx.fillStyle = INK;
    ctx.font = '88px ' + TITLE_FAMILY + ', Georgia, serif';
    ctx.fillText(String(count), right - unitW - 12, HEADER_BASELINE);
    var countW = ctx.measureText(String(count)).width + unitW + 12;

    // 标题过长时自动缩小，避免和数量重叠
    var maxW = right - left - countW - 40;
    var size = 68;
    ctx.textAlign = 'left';
    ctx.font = size + 'px ' + TITLE_FAMILY + ', Georgia, serif';
    while (size > 36 && ctx.measureText(title).width > maxW) {
      size -= 2;
      ctx.font = size + 'px ' + TITLE_FAMILY + ', Georgia, serif';
    }
    ctx.fillText(title, left, HEADER_BASELINE);

    // 有筛选时标题下方加一行副标题
    if (filter) {
      ctx.fillStyle = MUTED;
      ctx.font = '26px ' + TEXT_FAMILY;
      ctx.fillText(filterSubtitle(filter.label), left, HEADER_BASELINE + SUBTITLE_GAP);
    }

    ctx.fillStyle = RULE;
    ctx.fillRect(left, layout.ruleY, right - left, 1);
  }

  // 页脚：左侧金句，右侧二维码
  function drawFooter(ctx, layout) {
    var left = layout.padX;
    var right = layout.width - layout.padX;
    var top = layout.height - layout.footerBlock + 40; // 分隔线位置
    var qrSize = QR_ROWS.length * QR_MODULE; // 33×4=132px
    var qrX = right - qrSize;
    var qrY = top + 24; // 距分隔线 24px（6 个码点）
    var captionY = qrY + qrSize + 30; // “SCAN TO EXPLORE” 基线
    // “二维码 + 提示语”整组：顶部是码顶，底部是提示语基线（全大写，无下伸）
    var groupMid = (qrY + captionY) / 2;
    var r, c;

    ctx.fillStyle = RULE;
    ctx.fillRect(left, top, right - left, 1);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = INK;
    // 金句用 Dancing Script 手写体：比 DM Serif Display 更轻、更随意；它是 Google
    // Fonts 字体（500 重），导出前与标题字体一起等待加载，超时走回落（通用手写体）。
    ctx.font = QUOTE_FONT + ', cursive';
    // 固定两行分段，行中心距 40px，整体与“二维码 + 提示语”整组垂直居中
    ctx.fillText(FOOTER_QUOTE_LINES[0], left, groupMid - 20);
    ctx.fillText(FOOTER_QUOTE_LINES[1], left, groupMid + 20);

    ctx.fillStyle = QR_COLOR;
    for (r = 0; r < QR_ROWS.length; r++) {
      for (c = 0; c < QR_ROWS[r].length; c++) {
        if (QR_ROWS[r][c] === '1') {
          ctx.fillRect(qrX + c * QR_MODULE, qrY + r * QR_MODULE, QR_MODULE, QR_MODULE);
        }
      }
    }

    // 提示语：与副标题同款无衬线（TEXT_FAMILY），相对二维码水平居中，基线在码底下方 30px；
    // 比二维码宽时按比例缩小，刚好与二维码边到边对齐
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = MUTED;
    var captionSize = 17;
    ctx.font = captionSize + 'px ' + TEXT_FAMILY;
    var captionW = ctx.measureText('SCAN TO EXPLORE').width;
    if (captionW > qrSize) captionSize = captionSize * qrSize / captionW;
    ctx.font = captionSize + 'px ' + TEXT_FAMILY;
    ctx.fillText('SCAN TO EXPLORE', qrX + qrSize / 2, captionY);
  }

  function drawWall(ctx, layout, title, books, images, filter) {
    var i, row, col, x, y;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, layout.width, layout.height);

    drawHeader(ctx, layout, title, books.length, filter);

    for (i = 0; i < books.length; i++) {
      row = Math.floor(i / layout.cols);
      col = i % layout.cols;
      x = layout.padX + col * (layout.coverW + layout.gap);
      y = layout.titleBlock + row * (layout.coverH + layout.gap);
      drawShadow(ctx, x, y, layout.coverW, layout.coverH);
      if (images[i]) {
        drawCoverFit(ctx, images[i], x, y, layout.coverW, layout.coverH);
      } else {
        drawPlaceholder(ctx, books[i].title, x, y, layout.coverW, layout.coverH);
      }
      drawOutline(ctx, x, y, layout.coverW, layout.coverH);
    }

    drawFooter(ctx, layout);
  }

  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  function isCoarsePointer() {
    try {
      return window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    } catch (e) {
      return false;
    }
  }

  function shareOrDownload(blob, filename) {
    var file = new File([blob], filename, { type: 'image/jpeg' });
    // 仅触屏设备走系统分享菜单（可存相册或发给其他 App）；桌面端直接下载。
    if (isCoarsePointer() && navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file] }).catch(function (err) {
        if (err && err.name === 'AbortError') return; // 用户取消分享
        downloadBlob(blob, filename); // 分享不可用时回落到下载
      });
    }
    downloadBlob(blob, filename);
    return Promise.resolve();
  }

  function flashError(heading) {
    var original = heading.textContent;
    heading.textContent = '导出失败，请重试';
    setTimeout(function () { heading.textContent = original; }, 2000);
  }

  function exportWall(config, heading) {
    if (exporting) return Promise.resolve();
    applyColorScheme(); // 导出那一刻按浏览器当前深色/浅色定调色板
    var books = (config.getBooks && config.getBooks()) || [];
    if (!books.length) return Promise.resolve(); // 数据尚未加载完时不做任何事
    // 筛选标签：页面没接 getFilterLabel（旧页面）时当作无筛选；总数缺省时用本次本数
    var filterLabel = (config.getFilterLabel && config.getFilterLabel()) || null;
    var filterTotal = (config.getTotal && config.getTotal()) || books.length;
    var filter = filterLabel ? { label: filterLabel, total: filterTotal } : null;
    exporting = true;
    heading.classList.add('wall-exporting');
    return Promise.all([loadTitleFont(), loadQuoteFont()])
      .then(function () {
        return loadAll(books.map(function (b) { return b.cover; }), 12);
      })
      .then(function (images) {
        var layout = computeLayout(books.length, !!filter);
        var canvas = document.createElement('canvas');
        var scale = Math.min(EXPORT_SCALE, Math.sqrt(MAX_PIXELS / (layout.width * layout.height)));
        canvas.width = Math.floor(layout.width * scale);
        canvas.height = Math.floor(layout.height * scale);
        var ctx = canvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.imageSmoothingQuality = 'high';
        drawWall(ctx, layout, config.getTitle(), books, images, filter);
        return new Promise(function (resolve, reject) {
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error('图片生成失败'));
          }, 'image/jpeg', 0.92);
        });
      })
      .then(function (blob) {
        // 有筛选时文件名加上标签，避免与无筛选的导出互相覆盖
        var filename = config.getFilename();
        if (filter) filename = filename.replace(/\.jpg$/i, '-' + filter.label + '.jpg');
        return shareOrDownload(blob, filename);
      })
      .catch(function (err) {
        if (err && err.name === 'AbortError') return; // 用户取消分享，不是错误
        // eslint-disable-next-line no-console
        console.error('[wall-export]', err);
        flashError(heading);
      })
      .then(function () {
        exporting = false;
        heading.classList.remove('wall-exporting');
      });
  }

  function initWallExport(config) {
    if (!config) return;
    var heading = document.querySelector('.wall-header h2');
    if (!heading) return;
    heading.classList.add('wall-export');
    heading.setAttribute('title', '点击导出书影墙图片');
    heading.setAttribute('role', 'button');
    heading.setAttribute('tabindex', '0');
    heading.addEventListener('click', function () { exportWall(config, heading); });
    heading.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        exportWall(config, heading);
      }
    });
  }

  if (typeof window !== 'undefined') {
    window.initWallExport = initWallExport;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { computeLayout: computeLayout, initWallExport: initWallExport, filterSubtitle: filterSubtitle };
  }
})();
