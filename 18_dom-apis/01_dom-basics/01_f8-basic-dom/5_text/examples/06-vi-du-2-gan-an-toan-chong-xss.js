const userInput = prompt("Nhập tên:");
// AN TOÀN — escapes < > & " '
const greeting = document.createElement("p");
greeting.textContent = "Xin chào, " + userInput;
document.body.appendChild(greeting);

// Nếu userInput = "<script>alert(1)</script>"
// Kết quả hiển thị: Xin chào, <script>alert(1)</script> (literal text)
// Không execute!
