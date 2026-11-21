box.addEventListener("mouseenter", () => {
  const current = getComputedStyle(box).width;
  box.style.width = `calc(${current} * 1.2)`;
});
box.addEventListener("mouseleave", () => {
  box.style.width = ""; // revert về CSS class
});
