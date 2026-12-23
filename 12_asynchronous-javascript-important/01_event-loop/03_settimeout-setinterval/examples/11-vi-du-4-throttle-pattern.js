function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

const scrollHandler = throttle(() => {
  console.log("Scroll at:", Date.now());
}, 200);

window.addEventListener("scroll", scrollHandler);
// Chỉ log mỗi 200ms dù scroll liên tục
