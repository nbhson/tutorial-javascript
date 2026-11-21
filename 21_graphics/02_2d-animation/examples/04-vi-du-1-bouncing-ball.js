const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let x = 50, y = 50, vx = 3, vy = 3;
const gravity = 0.5;
const bounce = 0.8;
const radius = 20;

function loop() {
  vy += gravity;
  x += vx;
  y += vy;

  // Floor collision
  if (y > canvas.height - radius) {
    y = canvas.height - radius;
    vy *= -bounce;
  }
  // Wall collision
  if (x > canvas.width - radius || x < radius) {
    vx *= -1;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = "coral";
  ctx.fill();
  ctx.strokeStyle = "#333";
  ctx.stroke();

  requestAnimationFrame(loop);
}
loop();
