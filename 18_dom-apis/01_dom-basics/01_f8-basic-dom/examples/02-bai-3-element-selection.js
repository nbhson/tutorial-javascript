// getElementById — O(1), nhanh nhất
const el = document.getElementById("app");

// querySelector — CSS selector, trả phần tử đầu
const first = document.querySelector(".item.active");

// querySelectorAll — trả NodeList (static)
const all = document.querySelectorAll("div > p.highlight");
[...all].forEach(el => el.style.color = "red");
