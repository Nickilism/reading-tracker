/**
 * export-wall.js — 书影墙导出（年度页 + 全部年份页共用）
 *
 * 用法（在页面内嵌脚本末尾调用一次）：
 *   initWallExport({
 *     getBooks: function () { return getSortedList(getFilteredBooks()); },
 *     getTitle: function () { return 'My Reading in ' + YEAR; },
 *     getFilename: function () { return 'my-reading-' + YEAR + '.jpg'; }
 *   });
 *
 * 行为：
 *   - 点击 .wall-header h2（“书影留存”）即导出当前墙面上的书；
 *   - 图片为 JPG（0.92），宽 1080px；顶部是标题，中间是封面墙，底部是来源网址；
 *   - 触屏设备优先调系统分享菜单（可存相册或发给其他 App），否则直接下载；
 *   - 封面加载失败时用书名占位块代替，不中断整图；
 *   - 零第三方依赖，不改动页面原有数据与渲染逻辑。
 */

(function () {
  'use strict';

  var WIDTH = 1080;
  var PAD_X = 64;
  var GAP = 16;
  var COVER_RATIO = 1.5; // 封面高 : 宽 = 3 : 2
  var TITLE_BLOCK = 216; // 顶部留白 + 标题 + 分隔线 + 与墙面的间距
  var TITLE_Y = 104; // 标题基线中心
  var DIVIDER_Y = 168; // 标题下分隔线
  var TITLE_FONT = '64px "DM Serif Display"';
  var FOOTER_BLOCK = 132; // 与墙面的间距 + 页脚文字 + 底部留白
  var MAX_HEIGHT = 12000; // 画布高度上限（兼顾移动端 Safari 的画布限制）
  var BG = '#fafaf9';
  var INK = '#1a1817';
  var MUTED = '#9c9793';
  var TILE_BG = '#f2f0ee';
  var TILE_TEXT = '#8a8580';
  // 页脚来源网址跟随当前站点：GitHub Pages 上就是原来的地址，
  // Gitee 镜像站上自动变成 Gitee 的地址；Node 环境下回落到默认地址。
  var SOURCE_URL = (function () {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.origin) {
        return window.location.origin + '/reading-tracker';
      }
    } catch (e) { /* 回落到默认 */ }
    return 'https://nickilism.github.io/reading-tracker';
  })();

  var exporting = false;

  /**
   * 按书本数量算版式：书少时 5 列，书多时自动加列，
   * 保证整图高度不超过 MAX_HEIGHT（全部年份 332 本时为 7 列）。
   */
  function computeLayout(count) {
    var options = [5, 6, 7, 8, 10];
    var i, cols, rows, coverW, coverH, height;
    for (i = 0; i < options.length; i++) {
      cols = options[i];
      rows = Math.ceil(count / cols);
      coverW = Math.floor((WIDTH - PAD_X * 2 - GAP * (cols - 1)) / cols);
      coverH = Math.round(coverW * COVER_RATIO);
      height = TITLE_BLOCK + rows * coverH + Math.max(0, rows - 1) * GAP + FOOTER_BLOCK;
      if (height <= MAX_HEIGHT || i === options.length - 1) {
        return {
          width: WIDTH, height: height, cols: cols, rows: rows,
          coverW: coverW, coverH: coverH,
          padX: PAD_X, gap: GAP,
          titleBlock: TITLE_BLOCK, footerBlock: FOOTER_BLOCK
        };
      }
    }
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

  // 等标题字体真正可用再画：DM Serif Display 笔画很细，未加载完就画会
  // 回落到其他字体；加载不出来时（弱网）也不要无限等，4 秒后用 Georgia 画。
  function loadTitleFont() {
    function loaded() {
      try {
        return document.fonts && document.fonts.check(TITLE_FONT);
      } catch (e) {
        return true;
      }
    }
    try {
      if (document.fonts && document.fonts.load) {
        document.fonts.load(TITLE_FONT).catch(function () { /* 忽略，走回落 */ });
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

  function drawCoverFit(ctx, img, x, y, w, h) {
    var scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    var sw = w / scale;
    var sh = h / scale;
    var sx = (img.naturalWidth - sw) / 2;
    var sy = (img.naturalHeight - sh) / 2;
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 10);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
  }

  function drawPlaceholder(ctx, title, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 10);
    ctx.fillStyle = TILE_BG;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = TILE_TEXT;
    ctx.font = '20px Inter, "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var lines = wrapLines(ctx, title || '', w - 20, 4);
    var lineHeight = 26;
    var startY = y + h / 2 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach(function (line, i) {
      ctx.fillText(line, x + w / 2, startY + i * lineHeight);
    });
    ctx.restore();
  }

  function drawWall(ctx, layout, title, books, images) {
    var i, row, col, x, y;
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, layout.width, layout.height);

    // 标题：恢复原来的 64px 常规粗细；只留 0.75px 同色描边，
    // 细笔画多一点点厚度防断纹，视觉上基本就是原来的样子
    ctx.font = TITLE_FONT + ', Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 0.75;
    ctx.strokeText(title, layout.width / 2, TITLE_Y);
    ctx.fillStyle = INK;
    ctx.fillText(title, layout.width / 2, TITLE_Y);
    // 标题下短分隔线
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(layout.width / 2 - 60, DIVIDER_Y, 120, 2);

    // 封面墙
    for (i = 0; i < books.length; i++) {
      row = Math.floor(i / layout.cols);
      col = i % layout.cols;
      x = layout.padX + col * (layout.coverW + layout.gap);
      y = layout.titleBlock + row * (layout.coverH + layout.gap);
      if (images[i]) {
        drawCoverFit(ctx, images[i], x, y, layout.coverW, layout.coverH);
      } else {
        drawPlaceholder(ctx, books[i].title, x, y, layout.coverW, layout.coverH);
      }
    }

    // 底部来源网址
    ctx.fillStyle = MUTED;
    ctx.font = '22px Inter, "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(SOURCE_URL, layout.width / 2, layout.height - 64);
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
    var books = (config.getBooks && config.getBooks()) || [];
    if (!books.length) return Promise.resolve(); // 数据尚未加载完时不做任何事
    exporting = true;
    heading.classList.add('wall-exporting');
    return loadTitleFont()
      .then(function () {
        return loadAll(books.map(function (b) { return b.cover; }), 12);
      })
      .then(function (images) {
        var layout = computeLayout(books.length);
        var canvas = document.createElement('canvas');
        canvas.width = layout.width;
        canvas.height = layout.height;
        var ctx = canvas.getContext('2d');
        drawWall(ctx, layout, config.getTitle(), books, images);
        return new Promise(function (resolve, reject) {
          canvas.toBlob(function (blob) {
            if (blob) resolve(blob);
            else reject(new Error('图片生成失败'));
          }, 'image/jpeg', 0.92);
        });
      })
      .then(function (blob) {
        return shareOrDownload(blob, config.getFilename());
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
    module.exports = { computeLayout: computeLayout, initWallExport: initWallExport };
  }
})();
