// test/builder-offline-cover.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { encodeLocalCover, serializeOfflineBooks } = require('../builder_offline');

test('离线书目只内联封面，重复地址可复用，原书目不变', () => {
  const url = '../covers/a.jpg';
  const uri = 'data:image/jpeg;base64,AA==';
  const books = [{ title: url, cover: url, review: url }, { cover: url }];
  const before = structuredClone(books);
  const json = serializeOfflineBooks(books, new Map([[url, uri]]));
  assert.deepEqual(JSON.parse(json), [{ title: url, cover: uri, review: url }, { cover: uri }]);
  assert.deepEqual(books, before);
});

test('离线书目保留缺失、空、失败和未收录的封面', () => {
  const books = [{}, { cover: '' }, { cover: null }, { cover: 'failed' }, { cover: 'toString' }];
  assert.deepEqual(JSON.parse(serializeOfflineBooks(books, new Map([['failed', null]]))), books);
});

test('离线书目支持带引号的地址，正文不能提前闭合脚本', () => {
  const url = 'https://example.org/封面?name="A"';
  const review = "</script> $& $' $$";
  const uri = 'data:image/png;base64,AA==';
  const json = serializeOfflineBooks([{ cover: url, review }], new Map([[url, uri]]));
  assert.doesNotMatch(json, /<\/script/i);
  assert.deepEqual(JSON.parse(json), [{ cover: uri, review }]);
});

test('encodeLocalCover 读取本地封面转 data URI', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'builder-cover-'));
  fs.mkdirSync(path.join(dir, 'covers'));
  fs.writeFileSync(path.join(dir, 'covers', 'a.jpg'), Buffer.from([0xff, 0xd8, 0xff]));
  const uri = encodeLocalCover('../covers/a.jpg', dir);
  assert.match(uri, /^data:image\/jpeg;base64,/);
  assert.ok(uri.length > 'data:image/jpeg;base64,'.length);
});

test('encodeLocalCover 拒绝 covers/ 之外路径', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'builder-cover-'));
  fs.writeFileSync(path.join(dir, 'x.png'), 'x');
  assert.throws(() => encodeLocalCover('../x.png', dir), /未知本地封面路径/);
});

test('encodeLocalCover 拒绝路径穿越', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'builder-cover-'));
  fs.writeFileSync(path.join(dir, 'x.png'), 'x');
  assert.throws(() => encodeLocalCover('../covers/../x.png', dir), /未知本地封面路径/);
});
