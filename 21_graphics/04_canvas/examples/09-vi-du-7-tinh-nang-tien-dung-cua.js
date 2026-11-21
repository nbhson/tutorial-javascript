// roundRect — Baseline 2023, không cần tự viết path bo góc nữa
ctx.roundRect(10, 10, 100, 50, 12); // cạnh cuối có bán kính bo
ctx.fill();

// Gradients, patterns
const pattern = ctx.createPattern(img, "repeat");

// Shadow
ctx.shadowColor = "rgba(0,0,0,0.3)";
ctx.shadowBlur = 8;
ctx.shadowOffsetY = 3;

// Compositing — vẽ sprite với blend mode
ctx.globalCompositeOperation = "multiply";

// Export
canvas.toDataURL("image/png");           // string data URL
canvas.toBlob((blob) => save(blob));      // Blob — nhẹ hơn cho file lớn
