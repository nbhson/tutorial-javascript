const divs = [...document.querySelectorAll("div.box")];
divs.reverse(); // giờ có array methods
const ids = divs.map(d => d.id).filter(id => id);
console.log(ids);
