const boxes = document.querySelectorAll('.box');
// ❌ BAD — read then write in loop → layout thrashing
boxes.forEach(box => {
  const h = box.offsetHeight; // read → trigger layout
  box.style.height = (h * 2) + 'px'; // write → trigger layout
});
// Performance tab: nhiều "Recalculate Style" + "Layout" bars liên tiếp
