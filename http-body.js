/**
 * http-body.js - 收集 HTTP 响应体并整体解码
 *
 * 必须先把所有数据块以 Buffer 形式收集齐，再一次性 toString('utf8')。
 * 若逐块 `data += chunk`，一个多字节字符（汉字 3 字节）被切在两个
 * 数据块之间时，两半都会解码成替换字符 �，数据就此损坏。
 */

function collectBody(res) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    res.on('data', (chunk) => chunks.push(chunk));
    res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    res.on('error', reject);
  });
}

module.exports = { collectBody };
