const container = document.querySelector("#list");

// Ghi — thay thế toàn bộ children
container.innerHTML = `
  <li>Apple</li>
  <li>Banana</li>
  <li>Cherry</li>
`;

// Đọc — trả về HTML string của children
console.log(container.innerHTML);
// "<li>Apple</li><li>Banana</li><li>Cherry</li>"
