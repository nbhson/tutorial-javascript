// ❌ BAD — query mỗi iteration
for (let i = 0; i < 1000; i++) {
  document.querySelector(".target").style.left = i + 'px';
}

// ✅ GOOD — cache result
const target = document.querySelector(".target");
for (let i = 0; i < 1000; i++) {
  target.style.left = i + 'px';
}
