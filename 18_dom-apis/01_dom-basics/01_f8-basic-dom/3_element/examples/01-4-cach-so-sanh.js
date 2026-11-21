// 1. getElementById — nhanh nhất, 1 element duy nhất
const box = document.getElementById("app");

// 2. getElementsByClassName — HTMLCollection (live)
const btns = document.getElementsByClassName("btn");
// btns.length tự tăng/giảm khi DOM đổi

// 3. getElementsByTagName — HTMLCollection (live)
const lis = document.getElementsByTagName("li");

// 4. querySelector / querySelectorAll — NodeList (static)
const firstP = document.querySelector("p.highlight");
const allLinks = document.querySelectorAll("a[href^='https://']");
