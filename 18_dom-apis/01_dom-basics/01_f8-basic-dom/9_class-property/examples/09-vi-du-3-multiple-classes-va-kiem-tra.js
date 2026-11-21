const box = document.querySelector(".box");
box.classList.add("red", "large", "shadow");
console.log(box.classList.contains("red"));    // true
console.log(box.classList.contains("green"));  // false
box.classList.replace("red", "blue");
console.log(box.className); // "box large shadow blue"
