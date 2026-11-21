const btn = document.querySelector("button");
btn.addEventListener("click", () => {
  btn.classList.toggle("active");
  // equivalent to:
  // if (btn.classList.contains("active")) {
  //   btn.classList.remove("active");
  // } else {
  //   btn.classList.add("active");
  // }
});
