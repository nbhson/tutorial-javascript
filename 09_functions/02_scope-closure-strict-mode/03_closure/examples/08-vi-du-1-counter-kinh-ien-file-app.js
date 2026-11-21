// Nội dung app.js trong thư mục
function createCounter() {
  let counter = 0;
  function increase() {
    return ++counter; // tham chiếu biến ngoài phạm vi
  }
  return increase;
}

const _counter1 = createCounter();   // một phạm vi riêng
console.log(_counter1()); // 1
console.log(_counter1()); // 2
console.log(_counter1()); // 3

// Mỗi lần gọi createCounter() tạo closure MỚI, ĐỘC LẬP
const _counter2 = createCounter();
console.log(_counter2()); // 1 ← bắt đầu từ 0, không ảnh hưởng _counter1
console.log(_counter1()); // 4 ← _counter1 vẫn tiếp tục từ 3
