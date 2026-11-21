let count = 0;
button.addEventListener("click", () => {
  count += 1;              // gán lại — cần let
  button.textContent = `Clicked ${count} times`;
});
// const count = 0;        // ❌ không thể gán lại count += 1
