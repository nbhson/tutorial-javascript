// Callback: 7 cấp indent, 21 dòng
async1((a) => async2(a, (b) => async3(b, (c) => console.log("hell result", c))));

// Promise: 5 dòng, flat
Promise.resolve(1)
  .then((x) => x + 1)
  .then((x) => x + 1)
  .then(console.log); // 3

// Async/await: 4 dòng, linear
(async () => {
  let x = await Promise.resolve(1);
  x = await Promise.resolve(x + 1);
  x = await Promise.resolve(x + 1);
  console.log(x);
})();
