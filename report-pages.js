/**
 * report-pages.js - 阅读报告静态页构建（纯函数，不访问网络/文件系统）
 *
 * 依赖文件:
 *   - marked (devDependency, 构建期 Markdown 转换)
 *
 * 导出:
 *   - escapeHtml(str): string
 *   - buildReportPage({ year, title, author, content, isHtml }): string
 */

const { marked } = require('marked');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildReportPage({ year, title, author, content, isHtml }) {
  const safeTitle = escapeHtml(title);
  const safeAuthor = escapeHtml(author);
  const bodyContent = isHtml
    ? '<iframe class="report-frame" id="reportFrame" srcdoc="' + escapeHtml(content) + '"></iframe>\n' +
      '<script>\n' +
      "  const reportFrame = document.getElementById('reportFrame');\n" +
      '  function fitReportFrame() {\n' +
      '    const doc = reportFrame.contentDocument;\n' +
      '    if (doc && doc.body && doc.body.childElementCount > 0) {\n' +
      '      reportFrame.style.height = (doc.documentElement.scrollHeight + 24) + "px";\n' +
      '      return true;\n' +
      '    }\n' +
      '    return false;\n' +
      '  }\n' +
      "  if (!fitReportFrame()) {\n" +
      "    reportFrame.addEventListener('load', fitReportFrame);\n" +
      '  }\n' +
      '</script>'
    : '<div class="report-content">' + marked.parse(content) + '</div>';

  return '<!DOCTYPE html>\n' +
    '<html lang="zh-CN">\n' +
    '<head>\n' +
    '  <meta charset="utf-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '  <script>(function(){var p=\'auto\';try{p=localStorage.getItem(\'reading-tracker-theme\')||\'auto\';}catch(e){}var d=p===\'dark\'||(p===\'auto\'&&window.matchMedia(\'(prefers-color-scheme: dark)\').matches);document.documentElement.dataset.theme=d?\'dark\':\'light\';})();</script>\n' +
    '  <title>' + safeTitle + ' 阅读报告</title>\n' +
    '  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap" rel="stylesheet">\n' +
    '  <style>\n' +
    '    :root {\n' +
    '      --bg: #f8f6f1; --bar: #f3f0ea; --paper-base: linear-gradient(var(--bg), var(--bg)); --paper-grain: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix values=\'0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .18 0 0 0 .11 0\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\'/%3E%3C/svg%3E"); --bg-alt: #f1ede4; --bg-card: #fcfaf5; --text: #1a1817;\n' +
    '      --text-secondary: #5c5855; --text-muted: #9c9793; --border: rgba(90, 70, 40, 0.08);\n' +
    '      --accent: #0066cc; --accent-hover: #004d99;\n' +
    '    }\n' +
    '    html[data-theme="dark"] {\n' +
    '      & {\n' +
    '        --bg: #0f0f11; --bar: #0f0f11; --paper-grain: none; --bg-alt: #1a1a1d; --bg-card: #161618;\n' +
    '        --text: rgba(255, 255, 255, 0.91); --text-secondary: #a19d98; --text-muted: #6e6a65;\n' +
    '        --border: rgba(255, 255, 255, 0.06); --accent: #5ba4f0; --accent-hover: #7cb8f5;\n' +
    '      }\n' +
    '    }\n' +
    '    * { box-sizing: border-box; margin: 0; padding: 0; }\n' +
    '    html { background-color: var(--bar); }\n' +
    '    body { background-color: var(--bar); background-image: var(--paper-grain), var(--paper-base); color: var(--text); font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; padding: 2.5rem 1rem 2rem; }\n' +
    '    .page { max-width: 780px; margin: 0 auto; }\n' +
    '    .report-head { margin-bottom: 2rem; }\n' +
    '    .report-back { color: var(--accent); text-decoration: none; font-size: 13px; font-weight: 600; }\n' +
    '    .report-back:hover { color: var(--accent-hover); }\n' +
    '    .report-title { font-family: "DM Serif Display", "Noto Serif SC", serif; font-size: 1.8rem; line-height: 1.25; margin-top: 0.75rem; }\n' +
    '    .report-author { color: var(--text-muted); margin-top: 0.35rem; font-size: 14px; }\n' +
    '    .report-content { line-height: 1.75; font-size: 15px; color: var(--text-secondary); overflow-wrap: break-word; }\n' +
    '    .report-content h1, .report-content h2, .report-content h3 { color: var(--text); margin: 1.4em 0 0.6em; line-height: 1.3; font-family: "DM Serif Display", "Noto Serif SC", serif; }\n' +
    '    .report-content h1 { font-size: 1.5rem; }\n' +
    '    .report-content h2 { font-size: 1.3rem; }\n' +
    '    .report-content h3 { font-size: 1.1rem; }\n' +
    '    .report-content p { margin: 0.8em 0; }\n' +
    '    .report-content ul, .report-content ol { padding-left: 1.4em; margin: 0.8em 0; }\n' +
    '    .report-content blockquote { border-left: 3px solid var(--accent); padding-left: 1em; color: var(--text-muted); margin: 1em 0; }\n' +
    '    .report-content code { background: var(--bg-alt); padding: 0.15em 0.35em; border-radius: 4px; font-size: 0.9em; }\n' +
    '    .report-content pre { background: var(--bg-alt); padding: 1em; border-radius: 8px; overflow-x: auto; margin: 1em 0; }\n' +
    '    .report-content pre code { background: none; padding: 0; }\n' +
    '    .report-content img { max-width: 100%; height: auto; border-radius: 6px; }\n' +
    '    .report-content table { border-collapse: collapse; margin: 1em 0; }\n' +
    '    .report-content th, .report-content td { border: 1px solid var(--border); padding: 0.5em 0.75em; }\n' +
    '    .report-frame { width: 100%; border: 1px solid var(--border); border-radius: 8px; background: var(--bg-card); }\n' +
    '  </style>\n' +
    '</head>\n' +
    '<body>\n' +
    '  <div class="page">\n' +
    '    <div class="report-head">\n' +
    '      <a class="report-back" href="../../' + year + '_reading_tracker.html">&larr; 返回 ' + year + ' 阅读记录</a>\n' +
    '      <h1 class="report-title">' + safeTitle + '</h1>\n' +
    '      <div class="report-author">' + safeAuthor + '</div>\n' +
    '    </div>\n' +
    bodyContent + '\n' +
    '  </div>\n' +
    '</body>\n' +
    '</html>\n';
}

module.exports = { escapeHtml, buildReportPage };
