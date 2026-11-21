let x = 0;
const speed = 200; // pixels per second

let lastTime = performance.now();
function move(timestamp) {
  const delta = (timestamp - lastTime) / 1000; // seconds
  lastTime = timestamp;
  x += speed * delta; // pixels moved this frame — độc lập với fps!
  if (x > canvas.width) x = 0;
  // ...draw...
  requestAnimationFrame(move);
}
requestAnimationFrame(move);
