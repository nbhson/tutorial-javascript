const wm = new WeakMap();
const obj = { name: 'test' };
wm.set(obj, 'secret');
// khi obj bị GC, wm[obj] tự động biến mất
