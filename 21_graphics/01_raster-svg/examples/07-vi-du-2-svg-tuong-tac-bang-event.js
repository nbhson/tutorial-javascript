// SVG element = DOM node bình thường, mọi thứ bạn học ở 18_dom-apis đều áp dụng được
document.querySelectorAll("circle").forEach((circle) => {
  circle.addEventListener("mouseenter", () => {
    circle.setAttribute("fill", "navy");
    circle.setAttribute("r", 45); // phồng lên khi hover
  });
  circle.addEventListener("mouseleave", () => {
    circle.setAttribute("fill", "red");
    circle.setAttribute("r", 40);
  });
});
