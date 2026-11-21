const input = document.querySelector('#search-input');

input.addEventListener('input', (e) => {
  console.log('[input]', e.target.value); // mỗi keystroke
});

input.addEventListener('change', (e) => {
  console.log('[change]', e.target.value); // chỉ khi blur hoặc enter
});
// Type "hello":
// [input] h
// [input] he
// [input] hel
// [input] hell
// [input] hello
// (blur or enter)
// [change] hello
