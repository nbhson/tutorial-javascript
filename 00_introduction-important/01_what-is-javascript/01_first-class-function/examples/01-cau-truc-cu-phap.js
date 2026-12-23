// 1. Gán hàm cho biến (function expression)
const greet = function (name) {
  return `Xin chào, ${name}!`;
};
// Hoặc arrow function (ES6)
const greetArrow = (name) => `Xin chào, ${name}!`;

// 2. Truyền hàm làm đối số (callback)
function chayXửLý(dữLiệu, hàmXửLý) {
  return hàmXửLý(dữLiệu);
}
chayXửLý("Nam", greet);              // "Xin chào, Nam!"

// 3. Trả về hàm từ hàm (higher-order function)
function nhânVới(x) {
  return function (y) {
    return x * y;
  };
}
const nhân3 = nhânVới(3);
console.log(nhân3(10));              // 30
