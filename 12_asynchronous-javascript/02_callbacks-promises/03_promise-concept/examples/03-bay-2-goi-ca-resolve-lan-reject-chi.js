const p = new Promise((resolve, reject) => {
  resolve(1);
  reject(2); // bị bỏ qua
});
p.then(v => console.log(v)); // 1
