const userInput = prompt("Nhập tên:");

// ✅ AN TOÀN — escapes < > & " '
const greeting = document.createElement("p");
greeting.textContent = "Xin chào, " + userInput;
document.body.appendChild(greeting);

// ❌ NGUY HIỂM — nếu userInput chứa <script>alert(1)</script>
// greeting.innerHTML = "Xin chào, " + userInput; // KHÔNG DÙNG với user input
