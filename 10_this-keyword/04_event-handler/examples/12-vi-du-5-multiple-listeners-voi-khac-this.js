const box = document.getElementById("box");

box.addEventListener("click", function () {
  console.log("Listener 1 (function):", this === box); // true
});

box.addEventListener("click", () => {
  console.log("Listener 2 (arrow):", this === window); // true (hoặc outer scope)
});
