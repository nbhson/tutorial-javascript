const img = new Image();
img.onload = () => {
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Đọc pixel — nền tảng của mọi image filter
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = imgData.data; // Uint8ClampedArray: [r,g,b,a, r,g,b,a, ...]

  // Filter grayscale — truy cập pixel thô
  for (let i = 0; i < d.length; i += 4) {
    const gray = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    d[i] = d[i + 1] = d[i + 2] = gray;
  }
  ctx.putImageData(imgData, 0, 0);
};
img.src = "photo.jpg"; // cùng origin, hoặc server phải có CORS header
