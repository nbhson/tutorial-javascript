const boxes = document.querySelectorAll('.box');

// ❌ BAD — read then write in same loop → layout thrashing
boxes.forEach(box => {
  const height = box.offsetHeight; // read → trigger layout recalc
  box.style.height = (height * 2) + 'px'; // write → trigger another layout
});

// ✅ GOOD — batch reads then batch writes
const heights = [...boxes].map(box => box.offsetHeight); // all reads first
boxes.forEach((box, i) => {
  box.style.height = (heights[i] * 2) + 'px'; // then all writes
});
