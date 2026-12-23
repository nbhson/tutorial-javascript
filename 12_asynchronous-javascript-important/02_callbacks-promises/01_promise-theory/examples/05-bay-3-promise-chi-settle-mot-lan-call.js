const p = new Promise((resolve) => {
  resolve(1);
  resolve(2); // bị ignore
  setTimeout(() => resolve(3), 100); // cũng ignore
});
p.then(v => console.log(v)); // 1
