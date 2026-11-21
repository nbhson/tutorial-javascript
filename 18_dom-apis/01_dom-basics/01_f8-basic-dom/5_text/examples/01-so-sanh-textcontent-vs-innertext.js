const el = document.querySelector(".container");
// HTML: <div class="container">Hello <span style="display:none">Hidden</span> World</div>

console.log(el.textContent); // "Hello Hidden World" (bao gồm hidden span text)
console.log(el.innerText);   // "Hello World" (bỏ hidden do CSS)
