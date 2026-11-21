// const dùng trỏ tới các phần tử DOM cố định
const button = document.getElementById("btn");
const container = document.querySelector(".container");

// Nội dung bên trong vẫn thay đổi được
button.textContent = "Click me";
button.classList.add("active");
container.innerHTML = "<p>New content</p>";

// Nhưng không thể gán lại biến
// button = document.getElementById("other"); // ❌ TypeError
