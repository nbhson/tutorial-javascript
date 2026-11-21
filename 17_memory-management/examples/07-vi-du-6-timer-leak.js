const id = setInterval(() => {
  console.log('tick');
}, 1000);
// Quên clearInterval → tick mãi, callback + closure giữ mọi thứ
clearInterval(id); // ✅ gọi khi component unmount
