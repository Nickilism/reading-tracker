const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

for (const file of ['index.html', 'template.js', 'reading archive/all.html']) {
  test(file + ' 光斑仅在可见的窗景版巡游，切换版本后指针跟随同步生效', () => {
    const source = fs.readFileSync(file, 'utf8');
    const init = source.match(/function initCoverBar\(\) \{[\s\S]*?\n    \}/)[0];
    let ink = true, frame, visibility, move;
    const writes = [];
    const bar = {
      clientWidth: 400, clientHeight: 100,
      closest: selector => selector === '.cover-bg' && ink ? bar : null,
      getBoundingClientRect: () => ({ left: 10, top: 20 }),
      style: { setProperty: (key, value) => writes.push([key, value]) },
      classList: { add() {} },
      addEventListener(name, fn) { if (name === 'pointermove') move = fn; }
    };
    vm.runInNewContext(init + '\ninitCoverBar();', {
      document: { getElementById: id => id === 'globalSummary' ? bar : null },
      clearTimeout,
      window: { matchMedia: () => ({ matches: false }) },
      wallCycle: { visible: true },
      IntersectionObserver: class {
        constructor(callback) { visibility = callback; }
        observe() {}
      },
      requestAnimationFrame: callback => { frame = callback; }
    });
    frame(1000);
    assert.deepEqual(writes, []);
    ink = false;
    frame(1100);
    assert.deepEqual(writes.map(([key]) => key), ['--x', '--y']);
    writes.length = 0;
    visibility([{ isIntersecting: false }]);
    frame(1200);
    assert.deepEqual(writes, []);
    visibility([{ isIntersecting: true }]);
    frame(1250);
    assert.equal(writes.length, 2);
    writes.length = 0;
    ink = true;
    frame(1300);
    const pointer = { pointerType: 'mouse', clientX: 60, clientY: 45 };
    move(pointer);
    assert.deepEqual(writes, []);
    ink = false;
    move(pointer);
    assert.deepEqual(writes, [['--x', '50px'], ['--y', '25px']]);
  });
}
