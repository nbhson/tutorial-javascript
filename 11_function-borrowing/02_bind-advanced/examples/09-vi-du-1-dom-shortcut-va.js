const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// An toàn ở mọi nơi, even trong nested callback
function initApp() {
  const header = $(".header");
  const items = $$("li");
  items.forEach(item => header.appendChild(item));
}

// Thử bỏ bind:
const bad$ = document.querySelector; // ❌
bad$(".header"); // TypeError: this is undefined
