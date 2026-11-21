const el = document.querySelector(".large-container");
const iterations = 10000;

// textContent — nhanh
const t0 = performance.now();
for (let i = 0; i < iterations; i++) {
  el.textContent = `Item ${i}`;
}
console.log(`textContent: ${(performance.now() - t0).toFixed(2)}ms`);

// innerText — chậm hơn (layout recalc mỗi lần)
const t1 = performance.now();
for (let i = 0; i < iterations; i++) {
  el.innerText = `Item ${i}`;
}
console.log(`innerText: ${(performance.now() - t1).toFixed(2)}ms`);
