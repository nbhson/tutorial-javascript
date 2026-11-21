// Web Animations API — khi muốn điều khiển animation bằng JS mà vẫn để engine tối ưu
element.animate(
  [{ transform: "translateX(0)" }, { transform: "translateX(200px)" }],
  { duration: 1000, easing: "ease-in-out", fill: "forwards" }
);
