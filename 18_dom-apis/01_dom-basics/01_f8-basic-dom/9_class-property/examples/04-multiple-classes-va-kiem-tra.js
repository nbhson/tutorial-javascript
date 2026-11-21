const box = document.querySelector(".box");
box.classList.add("red", "large", "shadow"); // thêm nhiều class cùng lúc
console.log(box.classList.contains("red"));   // true
console.log(box.classList.contains("green")); // false
box.classList.replace("red", "blue");          // đổi red → blue
