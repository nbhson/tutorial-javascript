// Bind document method — this luôn = document
const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// Sử dụng ở bất kỳ scope nào
$(".app").style.display = "none";
$$("button").forEach(btn => btn.disabled = true);
