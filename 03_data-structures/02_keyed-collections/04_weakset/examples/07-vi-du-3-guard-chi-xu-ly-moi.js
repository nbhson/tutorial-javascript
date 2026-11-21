const processed = new WeakSet();

function processNode(el) {
  if (processed.has(el)) return; // idempotent — gọi nhiều lần vô hại
  processed.add(el);
  initWidget(el);
}

// An toàn khi gọi lại, ví dụ do MutationObserver bắn nhiều lần
const observer = new MutationObserver((mutations) => {
  document.querySelectorAll(".widget:not(.ready)").forEach(processNode);
});
observer.observe(document.body, { childList: true, subtree: true });
