class AnimationLoop {
  constructor(renderFn) {
    this.renderFn = renderFn;
    this.lastTime = 0;
    this.rafId = null;
    this.running = false;
  }

  start() {
    if (this.running) return; // tránh chạy 2 loop song song
    this.running = true;
    this.lastTime = performance.now();
    const frame = (now) => {
      const delta = Math.min((now - this.lastTime) / 1000, 0.1); // clamp: tránh "teleport" sau khi tab ẩn lâu
      this.lastTime = now;
      this.renderFn(delta);
      if (this.running) this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }
}

// Sử dụng
const loop = new AnimationLoop((delta) => {
  // update + draw với delta
});
loop.start();
window.addEventListener("beforeunload", () => loop.stop()); // cleanup
