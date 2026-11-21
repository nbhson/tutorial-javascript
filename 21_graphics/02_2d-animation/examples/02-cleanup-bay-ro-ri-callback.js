let rafId;

function loop() {
  // ...vẽ...
  rafId = requestAnimationFrame(loop);
}

function start() {
  cancelAnimationFrame(rafId); // hủy loop cũ trước khi tạo mới (no-op nếu chưa chạy)
  rafId = requestAnimationFrame(loop);
}

function stop() {
  cancelAnimationFrame(rafId);
}

// Ví dụ thực chiến: dừng animation khi user rời khỏi section
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => (entry.isIntersecting ? start() : stop()));
});
observer.observe(document.querySelector("canvas"));
