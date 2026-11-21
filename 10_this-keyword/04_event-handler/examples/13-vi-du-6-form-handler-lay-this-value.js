const input = document.querySelector('input[name="username"]');

input.addEventListener("input", function () {
  // this === input, lấy value trực tiếp
  console.log("Typed:", this.value);
  this.dataset.typed = this.value; // thêm data attribute
});
