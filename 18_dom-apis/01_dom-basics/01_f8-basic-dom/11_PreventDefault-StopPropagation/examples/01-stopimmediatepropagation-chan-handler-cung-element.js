el.addEventListener('click', () => console.log('handler 1'));
el.addEventListener('click', (e) => {
  e.stopImmediatePropagation();
  console.log('handler 2');
});
el.addEventListener('click', () => console.log('handler 3'));
// Click → chỉ in "handler 2", handler 1 và 3 không chạy
