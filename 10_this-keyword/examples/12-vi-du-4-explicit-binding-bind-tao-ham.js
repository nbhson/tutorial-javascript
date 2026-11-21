const user = { name: "Lan" };

function greet(greeting) {
  return `${greeting}, ${this.name}!`;
}

const boundGreet = greet.bind(user); // không gọi ngay, trả về hàm mới
boundGreet("Xin chào"); // "Xin chào, Lan!"
// bind không thể bị ép lại bằng call sau đó
boundGreet.call({ name: "Hoa" }, "Hi"); // vẫn là "Xin chào, Lan!" — đã bind rồi
