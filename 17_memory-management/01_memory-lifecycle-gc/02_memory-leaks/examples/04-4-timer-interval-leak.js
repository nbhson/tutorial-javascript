const id = setInterval(() => {
  console.log('tick');
}, 1000);
// Quên clearInterval(id) → tick mãi, mọi closure trong handler sống mãi
clearInterval(id); // ✅ phải gọi khi không cần
