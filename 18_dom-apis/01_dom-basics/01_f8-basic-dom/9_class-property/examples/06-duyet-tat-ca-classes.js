const el = document.querySelector('.box');
// NodeList-like iteration
[...el.classList].forEach(cls => console.log(cls));
// Hoặc
for (const cls of el.classList) {
  console.log(cls);
}
