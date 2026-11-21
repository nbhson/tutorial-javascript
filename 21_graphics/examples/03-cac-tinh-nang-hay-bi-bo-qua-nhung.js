   const star = new Path2D();
   star.moveTo(100, 10);
   for (let i = 0; i < 5; i++) {
     star.lineTo(Math.cos((i * 4 * Math.PI) / 5 - Math.PI / 2) * 90 + 100,
                 Math.sin((i * 4 * Math.PI) / 5 - Math.PI / 2) * 90 + 100);
   }
   star.closePath();
   ctx.stroke(star); ctx.fill(star); // dùng lại nhiều lần
