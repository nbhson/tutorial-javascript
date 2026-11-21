//ByID — nhanh nhất
const box = document.getElementById("app");

// By class — HTMLCollection live
const btns = document.getElementsByClassName("btn");
console.log(typeof btns.forEach); // undefined — không phải array

// By tag — HTMLCollection live
const lis = document.getElementsByTagName("li");

// By selector — NodeList static
const firstP = document.querySelector("p.highlight");
const allLinks = document.querySelectorAll("a[href^='https://']");
