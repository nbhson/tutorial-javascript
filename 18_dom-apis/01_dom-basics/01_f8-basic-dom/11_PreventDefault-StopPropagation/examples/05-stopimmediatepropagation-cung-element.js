const btn = document.querySelector('button');
btn.addEventListener('click', () => console.log('first'));
btn.addEventListener('click', (e) => {
  e.stopImmediatePropagation();
  console.log('second');
});
btn.addEventListener('click', () => console.log('third'));
// click → chỉ in "second"
