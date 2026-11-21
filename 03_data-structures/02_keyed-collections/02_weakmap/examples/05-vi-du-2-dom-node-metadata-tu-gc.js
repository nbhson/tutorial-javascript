// DOM node metadata — tự GC khi node remove
const nodeData = new WeakMap();
document.querySelectorAll('.item').forEach(el => {
  nodeData.set(el, { clickCount: 0, createdAt: Date.now() });
  el.addEventListener('click', () => {
    const d = nodeData.get(el);
    if (d) d.clickCount++;
  });
});
// Khi el bị remove từ DOM và không còn ref -> entry tự GC
