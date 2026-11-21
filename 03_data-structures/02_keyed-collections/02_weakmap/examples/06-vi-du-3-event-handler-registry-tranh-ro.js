// Vấn đề: listener giữ closure -> closure giữ object -> object không bao giờ GC
const handlers = new WeakMap();

function bind(el, handler) {
  const wrapped = (e) => handler(e);
  handlers.set(el, wrapped);   // tra ngược được wrapped khi cần removeEventListener
  el.addEventListener("click", wrapped);
}

function unbind(el) {
  const wrapped = handlers.get(el);
  if (wrapped) el.removeEventListener("click", wrapped);
  handlers.delete(el);
}
