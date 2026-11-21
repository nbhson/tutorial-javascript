const el = document.querySelector(".container");
// <div class="container">Hello <span style="display:none">Hidden</span> World</div>

console.log(el.textContent); // "Hello Hidden World" (bao gồm hidden)
console.log(el.innerText);   // "Hello World" (bỏ hidden do CSS)

// Element hoàn toàn ẩn
const fullyHidden = document.querySelector(".fully-hidden");
console.log(fullyHidden.textContent); // "I exist" (vẫn đọc được)
console.log(fullyHidden.innerText);   // "" (rỗng vì display:none)
