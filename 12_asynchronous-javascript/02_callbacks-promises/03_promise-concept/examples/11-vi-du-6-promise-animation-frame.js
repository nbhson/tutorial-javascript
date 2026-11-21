function animate(duration) {
  return new Promise((resolve) => {
    const start = performance.now();
    function step() {
      const elapsed = performance.now() - start;
      if (elapsed < duration) {
        requestAnimationFrame(step);
      } else {
        resolve();
      }
    }
    requestAnimationFrame(step);
  });
}
animate(1000).then(() => console.log("Animation done"));
