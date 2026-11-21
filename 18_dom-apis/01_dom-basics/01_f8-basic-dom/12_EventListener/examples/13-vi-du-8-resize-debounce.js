function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

window.addEventListener('resize', debounce(() => {
  const width = window.innerWidth;
  console.log('Viewport width:', width);
  // re-layout based on width
}, 150));
