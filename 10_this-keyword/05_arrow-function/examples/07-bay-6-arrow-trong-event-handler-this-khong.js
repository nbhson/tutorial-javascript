btn.addEventListener("click", () => {
  console.log(this); // globalThis/undefined — KHÔNG phải btn
});
