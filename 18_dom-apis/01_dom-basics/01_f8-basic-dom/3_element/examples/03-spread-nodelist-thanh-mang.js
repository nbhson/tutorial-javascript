const arr = [...document.querySelectorAll("div.box")];
arr.reverse();       // giờ có array methods
arr.map(el => el.id);
arr.filter(el => el.classList.contains('active'));

// Hoặc Array.from
const arr2 = Array.from(document.querySelectorAll("span"));
