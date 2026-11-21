const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "coral";
ctx.fillRect(50, 50, 100, 100);
ctx.beginPath();
ctx.arc(150, 100, 50, 0, Math.PI * 2);
ctx.stroke();
