const ctx = canvas.getContext("2d");

// Rectangle
ctx.fillStyle = "teal";
ctx.fillRect(10, 10, 80, 60);
ctx.strokeStyle = "#333";
ctx.lineWidth = 2;
ctx.strokeRect(10, 10, 80, 60);

// Circle
ctx.beginPath();
ctx.arc(120, 40, 30, 0, Math.PI * 2);
ctx.fillStyle = "crimson";
ctx.fill();

// Line
ctx.beginPath();
ctx.moveTo(10, 100);
ctx.lineTo(200, 150);
ctx.strokeStyle = "purple";
ctx.lineWidth = 3;
ctx.stroke();

// Triangle
ctx.beginPath();
ctx.moveTo(100, 200);
ctx.lineTo(150, 280);
ctx.lineTo(50, 280);
ctx.closePath();
ctx.fillStyle = "orange";
ctx.fill();
