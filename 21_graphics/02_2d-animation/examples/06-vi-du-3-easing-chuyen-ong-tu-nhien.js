// t: 0 → 1 (tiến độ animation)
const easings = {
  linear: (t) => t,
  easeInQuad: (t) => t * t,
  easeOutQuad: (t) => t * (2 - t),
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
};

function animateValue(from, to, duration, ease, onFrame) {
  const start = performance.now();
  function frame(now) {
    const t = Math.min((now - start) / duration, 1); // clamp về 1
    onFrame(from + (to - from) * ease(t));
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Trượt panel từ -300px về 0 trong 600ms
animateValue(-300, 0, 600, easings.easeOutCubic, (v) => {
  panel.style.transform = `translateX(${v}px)`;
});
