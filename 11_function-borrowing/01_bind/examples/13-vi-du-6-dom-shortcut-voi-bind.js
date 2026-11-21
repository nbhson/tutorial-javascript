const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// Dùng an toàn ở bất kỳ đâu, this luôn = document
$(".header").style.color = "red";
$$("li").forEach(li => li.classList.add("item"));
