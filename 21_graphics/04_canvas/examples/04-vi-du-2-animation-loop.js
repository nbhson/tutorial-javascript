let x = 0;
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(x, 50, 20, 0, Math.PI * 2);
  ctx.fillStyle = "coral";
  ctx.fill();
  x += 2;
  if (x > canvas.width + 20) x = -20;
  requestAnimationFrame(draw);
}
draw();
