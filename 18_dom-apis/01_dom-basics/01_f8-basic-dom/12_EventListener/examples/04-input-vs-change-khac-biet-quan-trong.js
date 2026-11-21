input.addEventListener('input', (e) => {
  // Fire mỗi lần keystroke — real-time
  console.log('input:', e.target.value);
});

input.addEventListener('change', (e) => {
  // Fire khi input blur HOẶC enter — sau khi thay đổi xong
  console.log('change:', e.target.value);
});
