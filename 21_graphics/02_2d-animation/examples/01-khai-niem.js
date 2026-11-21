let lastTime = 0;
function animate(timestamp) {
  const delta = (timestamp - lastTime) / 1000; // seconds
  lastTime = timestamp;
  // update position based on delta
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
