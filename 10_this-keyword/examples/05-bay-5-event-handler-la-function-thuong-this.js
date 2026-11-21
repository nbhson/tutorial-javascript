btn.addEventListener("click", () => {
  console.log(this);  // global/undefined, KHÔNG phải btn
});
btn.addEventListener("click", function () {
  console.log(this);  // btn — đúng!
});
