// Bằng ID (nhanh nhất — O(1))
const el = document.getElementById('myId');

// Bằng CSS selector (linh hoạt nhất)
const el = document.querySelector('.class');           // phần tử đầu tiên
const els = document.querySelectorAll('div.active');   // tất cả → NodeList

// Bằng tag/class (HTMLCollection — live)
const divs = document.getElementsByTagName('div');
const items = document.getElementsByClassName('item');
