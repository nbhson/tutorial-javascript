// Gradient tuyến tính
const grad = ctx.createLinearGradient(0, 0, 200, 0);
grad.addColorStop(0, "coral");
grad.addColorStop(1, "steelblue");
ctx.fillStyle = grad;
ctx.fillRect(10, 10, 200, 60);

// Text
ctx.fillStyle = "#333";
ctx.font = "16px system-ui, sans-serif";
ctx.fillText("Xin chào Canvas", 10, 100);
ctx.font = "bold 24px sans-serif";
ctx.textAlign = "center";
ctx.fillText("Đậm hơn", 100, 140);
