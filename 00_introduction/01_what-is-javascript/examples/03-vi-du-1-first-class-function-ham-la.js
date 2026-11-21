// Gán hàm cho biến
const chao = (ten) => `Xin chào, ${ten}!`;
console.log(chao("Nam"));            // "Xin chào, Nam!"

// Truyền hàm làm đối số (callback)
function xuLy(x, fn) { return fn(x); }
console.log(xuLy(5, chao));          // "Xin chào, 5!"
