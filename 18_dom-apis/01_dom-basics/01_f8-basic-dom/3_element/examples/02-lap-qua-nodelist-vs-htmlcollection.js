// NodeList — static, không có .forEach native (nhưng có trong modern browser)
const items = document.querySelectorAll(".item");
items.forEach((el, i) => {
  console.log(i, el.textContent.trim());
});

// Hoặc dùng for...of — an toàn cho cả NodeList và HTMLCollection
for (const el of items) {
  el.style.color = "blue";
}

// HTMLCollection — cũng dùng được for...of
for (const li of lis) {
  li.style.fontWeight = "bold";
}
