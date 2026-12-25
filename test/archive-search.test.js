const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync('index.html', 'utf8');
const section = (from, to) => source.slice(source.indexOf(from), source.indexOf(to, source.indexOf(from)));

// 只模拟卡片容器。让首页真实的加载和筛选逻辑处理乱序到达的数据。
test('年度加载中搜索和改词：只显示最新命中，清空后恢复年度顺序与总数', async () => {
  const years = [2026, 2025, 2024];
  const requests = new Map(years.map(y => [y, Promise.withResolvers()]));
  const elements = {};
  const children = [];
  function element(id) {
    const names = new Set();
    return elements[id] = {
      id, style: {}, classList: {
        add: name => names.add(name), remove: name => names.delete(name),
        contains: name => names.has(name),
        toggle: (name, on) => on ? names.add(name) : names.delete(name)
      },
      querySelector: () => null, getBoundingClientRect: () => ({}),
      set outerHTML(year) {
        children[children.indexOf(this)] = element('card-' + year);
        delete elements[id];
      }
    };
  }
  const grid = element('cardGrid');
  grid.querySelectorAll = selector => children.filter(c => c.id.startsWith(selector === '.card' ? 'card-' : 'slot-'));
  grid.querySelector = () => children.find(c => !c.classList.contains('search-hidden'));
  grid.appendChild = child => { children.splice(children.indexOf(child), 1); children.push(child); };
  years.forEach(year => children.push(element('slot-' + year)));
  ['summaryNums', 'searchClear', 'noResults', 'globalSummary', 'searchInput'].forEach(element);
  let totals;
  const context = vm.createContext({
    YEARS: years, CURRENT_YEAR: years[0], location: { protocol: 'http:' },
    document: { getElementById: id => elements[id] },
    loadYear: year => requests.get(year).promise,
    renderGlobalSummary: stats => { totals = { ...stats }; },
    renderCard: year => year, skeletonHTML: () => '', wallStarted: true,
    setupCardCycle() {}, feedWallPool() {}, fmt: String,
    window: { matchMedia: () => ({ matches: true }) }
  });
  const pending = vm.runInContext([
    section('let globalTotals', 'let summaryShown'), 'const yearBooks = {};',
    section('async function init()', '// ── 年度卡片封面轮换'),
    section('const cardCycles =', 'function buildCardQueue'),
    section('const searchInput =', '// Reset search state on bfcache'), 'init()'
  ].join('\n'), context);
  const visible = () => grid.querySelectorAll('.card').filter(c => !c.classList.contains('search-hidden')).map(c => c.id);
  const resolveYear = async (year, title) => {
    requests.get(year).resolve({ count: 1, totalPages: 100, books: [{ title, pages: 100 }] });
    await new Promise(resolve => setImmediate(resolve));
  };
  context.applySearch('甲');
  assert.equal(elements.noResults.style.display, 'none');
  await resolveYear(2024, '甲');
  assert.deepEqual(visible(), ['card-2024']);
  context.applySearch('乙');
  await resolveYear(2026, '甲');
  assert.deepEqual(visible(), []);
  await resolveYear(2025, '乙');
  await pending;
  assert.deepEqual(visible(), ['card-2025']);
  assert.equal(elements.noResults.style.display, 'none');
  assert.deepEqual(totals, { totalBooks: 1, years: 1, totalPages: 100 });
  context.applySearch('丙');
  assert.equal(elements.noResults.style.display, '');
  context.applySearch('');
  assert.deepEqual(visible(), ['card-2026', 'card-2025', 'card-2024']);
  assert.deepEqual(totals, { totalBooks: 3, years: 3, totalPages: 300 });
});

test('卡片先加载六个槽位，开始轮播时才预载其余封面，重复悬停不重复预载', () => {
  const requests = [];
  const events = {};
  const wrap = { replaceChildren() {}, appendChild() {} };
  const card = {
    querySelector: () => wrap, classList: { add() {}, remove() {} },
    addEventListener: (name, fn) => { events[name] = fn; }
  };
  const covers = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const context = vm.createContext({
    yearBooks: { 2026: covers.map(cover => ({ cover, rating: 9 })) },
    document: { getElementById: () => card },
    window: { matchMedia: () => ({ matches: false }) },
    performance: { now: () => 0 }, requestAnimationFrame() {},
    IntersectionObserver: class {
      constructor(callback) { this.callback = callback; }
      observe() { this.callback([{ isIntersecting: true }]); }
    },
    Image: class {
      style = {};
      set src(value) { requests.push(value); }
    }
  });
  vm.runInContext(section('const CARD_SLOTS =', 'function refreshCardCycle'), context);
  context.setupCardCycle(2026);
  context.cardFlowTick(16);
  assert.deepEqual(requests, covers.slice(0, 6));
  events.pointerenter({ pointerType: 'mouse' });
  context.cardFlowTick(32);
  assert.deepEqual(requests, covers);
  events.pointerleave({ pointerType: 'mouse' });
  events.pointerenter({ pointerType: 'mouse' });
  context.cardFlowTick(48);
  assert.deepEqual(requests, covers);
});
