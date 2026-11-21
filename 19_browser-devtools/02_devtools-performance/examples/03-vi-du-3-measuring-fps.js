let frameCount = 0;
let lastTime = performance.now();

function animate() {
  frameCount++;
  const now = performance.now();
  if (now - lastTime >= 1000) {
    console.log(`FPS: ${frameCount}`);
    frameCount = 0;
    lastTime = now;
  }
  requestAnimationFrame(animate);
}
animate();
// Mục tiêu: ≥ 60 FPS
