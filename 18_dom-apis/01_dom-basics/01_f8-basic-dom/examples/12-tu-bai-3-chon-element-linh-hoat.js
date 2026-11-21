// ID — nhanh nhất
const box = document.getElementById("app");

// Class — HTMLCollection live
const items = document.getElementsByClassName("item");

// Tag — HTMLCollection live
const lis = document.getElementsByTagName("li");

// CSS selector — NodeList static
const firstActive = document.querySelector(".item.active");
const allLinks = document.querySelectorAll("a[href^='https://']");

// Spread NodeList thành array
const arr = [...document.querySelectorAll("div.box")];
arr.reverse(); // giờ có array methods
