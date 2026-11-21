// Vẽ ở web worker, không block UI — hữu ích khi có hàng chục nghìn object
const offscreen = new OffscreenCanvas(800, 600);
const octx = offscreen.getContext("2d");
// ...vẽ trong worker...
// Chuyển kết quả về main thread: transferToImageBitmap() hoặc postMessage transfer
