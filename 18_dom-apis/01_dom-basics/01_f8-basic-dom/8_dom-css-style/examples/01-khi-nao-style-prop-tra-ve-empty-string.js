// CSS file: .box { color: red; }
const box = document.querySelector('.box');
console.log(box.style.color); // "" — empty! Vì color đến từ CSS class, không phải inline
box.style.color = 'blue';     // giờ có inline style
console.log(box.style.color); // "blue"
