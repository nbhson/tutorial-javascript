let n = 0;
const id = setInterval(() => {
  console.log("interval", ++n);
  if (n >= 2) clearInterval(id); // dừng vòng lặp
}, 10);
// interval 1 → interval 2 (rồi dừng)
