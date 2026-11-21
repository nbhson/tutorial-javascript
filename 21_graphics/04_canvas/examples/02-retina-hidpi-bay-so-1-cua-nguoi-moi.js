function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;   // buffer thật lớn hơn
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);               // hệ tọa độ code vẫn dùng CSS pixel
  return ctx;
}
// Từ đây bạn vẽ theo tọa độ CSS pixel, browser tự scale sắc nét.
