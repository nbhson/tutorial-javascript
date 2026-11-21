const el = document.querySelector('.box');
console.log([...el.classList]); // ['box', 'active', 'large']
console.log(el.classList.length); // 3
console.log(el.classList.item(0)); // "box"
console.log(el.classList.toString()); // "box active large"
