const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');

// 客户端 escapeHtml 用 div.textContent 技巧，这里用等价的最小 stub 在 Node 里跑同一份源码
function loadHelpers(source) {
  const names = ['escapeHtml', 'escapeAttr', 'escapeText'];
  const code = names.map((name) => {
    const m = source.match(new RegExp('function ' + name + '\\(str\\) \\{[\\s\\S]*?\\n    \\}'));
    assert.ok(m, '应能提取 ' + name);
    return m[0];
  }).join('\n');
  const document = {
    createElement: () => {
      let text = '';
      return {
        set textContent(v) { text = String(v); },
        get innerHTML() {
          return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }
      };
    }
  };
  return new Function('document', code + '\nreturn { escapeHtml, escapeAttr, escapeText };')(document);
}

for (const file of ['template.js', 'reading archive/all.html']) {
  test(file + ' 转义助手：正文保留 <br/> 与 &nbsp;，其余标记转义', () => {
    const { escapeHtml, escapeAttr, escapeText } = loadHelpers(fs.readFileSync(file, 'utf8'));
    assert.equal(escapeHtml('<致台湾的读者>'), '&lt;致台湾的读者&gt;');
    assert.equal(escapeAttr('a"b<c>&'), 'a&quot;b&lt;c&gt;&amp;');
    assert.equal(
      escapeText('第一段<br/>第二段<br>第三段&nbsp;尾<script>alert(1)</script>'),
      '第一段<br>第二段<br>第三段&nbsp;尾&lt;script&gt;alert(1)&lt;/script&gt;'
    );
    // 数据里字面写着 &lt;br&gt; 时不能被还原成换行
    assert.equal(escapeText('&lt;br&gt;'), '&amp;lt;br&amp;gt;');
    assert.equal(escapeText('&amp;nbsp;'), '&amp;amp;nbsp;');
  });
}

for (const file of ['reading-tracker-github.js', 'reading-tracker-year-github.js']) {
  test(file + ' jsonForScript：</script> 与 $ 替换模式都不破坏注入', () => {
    const source = fs.readFileSync(file, 'utf8');
    const m = source.match(/function jsonForScript\(value\) \{[\s\S]*?\n\}/);
    assert.ok(m, '应能提取 jsonForScript');
    const jsonForScript = new Function(m[0] + '\nreturn jsonForScript;')();
    const books = [{ title: '</script><script>alert(1)</script>', summary: "价格 $& 与 $' 与 $$" }];
    const injected = '{{BOOKS_JSON}}'.replace('{{BOOKS_JSON}}', () => jsonForScript(books));
    assert.ok(!injected.includes('</script>'), '注入结果不应含字面 </script>');
    assert.deepEqual(JSON.parse(injected), books);
  });
}
