const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Readable } = require('stream');
const { collectBody } = require('../http-body');

function streamOf(chunks) {
  return Readable.from(chunks);
}

test('collectBody: 汉字被切在数据块边界时不损坏', async () => {
  const text = '{"title":"阅读记录","review":"绵绵不绝的眷恋"}';
  const buf = Buffer.from(text, 'utf8');
  // 在每一个可能的字节位置切一刀，逐一验证
  for (let i = 1; i < buf.length; i++) {
    const body = await collectBody(streamOf([buf.subarray(0, i), buf.subarray(i)]));
    assert.equal(body, text, `split at byte ${i}`);
    assert.ok(!body.includes('�'), `no replacement char at byte ${i}`);
  }
});

test('collectBody: 逐字节到达也能正确拼回', async () => {
  const text = '金阁寺三岛由纪夫';
  const buf = Buffer.from(text, 'utf8');
  const chunks = [...buf].map((b) => Buffer.from([b]));
  assert.equal(await collectBody(streamOf(chunks)), text);
});

test('collectBody: 空响应与纯 ASCII', async () => {
  assert.equal(await collectBody(streamOf([])), '');
  assert.equal(await collectBody(streamOf([Buffer.from('{"ok":true}')])), '{"ok":true}');
});
