// Vẽ 5 hình vuông xoay quanh một điểm, mỗi cái lệch 72°
ctx.save();
ctx.translate(150, 150);        // dời gốc tọa độ về tâm
for (let i = 0; i < 5; i++) {
  ctx.rotate((Math.PI * 2) / 5);
  ctx.fillStyle = `hsl(${i * 72}, 70%, 60%)`;
  ctx.fillRect(40, -10, 50, 20);
}
ctx.restore(); // trở về trạng thái trước khi translate/rotate — như chưa có gì xảy ra

// Sau dòng này, vẽ tiếp ở (0,0) vẫn là góc trên trái như thường
ctx.fillRect(0, 0, 20, 20);
