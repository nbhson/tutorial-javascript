const circles = [{ x: 100, y: 100, r: 30 }];

canvas.addEventListener("click", (e) => {
  // đổi tọa độ chuột về hệ tọa độ canvas
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  // hit-test thủ công: duyệt các shape đã vẽ (bạn phải tự lưu chúng)
  const hit = circles.find((c) => {
    const dx = mx - c.x, dy = my - c.y;
    return mx * mx + my * my <= c.r * c.r; // nằm trong đường tròn
  });
  if (hit) console.log("Clicked circle at", hit.x, hit.y);
});
