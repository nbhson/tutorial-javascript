const ul = document.querySelector("ul");

// HTMLCollection — LIVE
const lis_live = ul.getElementsByTagName("li");
console.log(lis_live.length); // 3

const newLi = document.createElement("li");
newLi.textContent = "New item";
ul.appendChild(newLi);
console.log(lis_live.length); // 4 — tự update! ✅

// NodeList — STATIC
const lis_static = ul.querySelectorAll("li");
console.log(lis_static.length); // 4 (snapshot tại thời điểm query)

const anotherLi = document.createElement("li");
anotherLi.textContent = "Another";
ul.appendChild(anotherLi);
console.log(lis_static.length); // vẫn 4 — không update! ⚠️
