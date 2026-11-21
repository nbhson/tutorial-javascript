// Pattern 1: Global leak detection
function testGlobalLeak() {
  const before = Object.keys(window).length;
  leakyFunction();
  const after = Object.keys(window).length;
  console.log('New globals:', after - before);
}

// Pattern 2: Timer leak detection
let timerId = null;
function startLeakyTimer() {
  timerId = setInterval(() => console.log('tick'), 1000);
}
function stopLeakyTimer() {
  clearInterval(timerId);
  timerId = null;
}

// Pattern 3: Listener leak detection
function attachLeakyListener() {
  const handler = () => {};
  window.addEventListener('resize', handler);
  // Quên: window.removeEventListener('resize', handler)
}
