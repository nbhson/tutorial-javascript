const p = new Promise((resolve) => {
  resolve(1);
  resolve(2); // bị bỏ qua — promise đã fulfilled
});
p.then(v => console.log(v)); // 1
