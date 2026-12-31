const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(__dirname + '/../web/newyear.js','utf8');
const code = source.slice(source.indexOf('  const p2 ='), source.indexOf('  const sync ='));
const boundary = Date.UTC(2026,11,31,21);
function launch(now, winter) {
  let active = false, pending, observer;
  const listeners = {};
  const bar = { prepend(el) { el.parentNode = this; this.item = el; } };
  const listen = (event, fn) => { listeners[event] = fn; };
  const env = {
    Date: { parse: Date.parse, now: () => now }, on: () => winter, chipTxt: {},
    root: { hasAttribute: () => active, setAttribute: () => { active = true; } },
    document: { createElement: () => ({ setAttribute() {} }), getElementById: () => bar, addEventListener: listen },
    MutationObserver: class { constructor(fn) { observer = fn; } observe() {} },
    addEventListener: listen, clearTimeout: () => { pending = null; },
    setTimeout: (fn, delay) => { pending = { fn, delay }; }
  };
  vm.runInNewContext(code + 'tick()', env);
  if (now < boundary) {
    assert.equal(active,false);
    assert.equal(pending.delay,1);
    if (winter) assert.equal(env.chipTxt.textContent,'1');
    now++;
    pending.fn();
  }
  assert.equal(bar.item.textContent,'Mutlu Yıllar 2027');
  assert.equal(env.chipTxt.textContent,bar.item.textContent);
  assert.ok(!pending);
  bar.item.parentNode = null;
  delete bar.item;
  observer();
  assert.ok(bar.item);
  listeners.visibilitychange();
  assert.ok(!pending);
}
for (const winter of [true,false]) {
  for (const offset of [-1,0,1,365*86400000]) launch(boundary+offset,winter);
}
