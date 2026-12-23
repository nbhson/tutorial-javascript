// Factory function tạo bộ nhân
function taoBộNhân(nhânSố) {
  // Trả về một hàm "nhớ" nhânSố từ scope ngoài
  return function (số) {
    return số * nhânSố;
  };
}

const nhânBa = taoBộNhân(3);
const nhânMười = taoBộNhân(10);
console.log(nhânBa(7));              // 21
console.log(nhânMười(7));            // 70
// Nhân số 3 và 10 được "nhớ" trong closure của mỗi hàm
