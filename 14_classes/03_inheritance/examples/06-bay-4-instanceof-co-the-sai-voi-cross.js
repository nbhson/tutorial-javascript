// Trong iframe khác
iframeWindow.Array instanceof window.Array // false!
// Fix: dùng Array.isArray() hoặc Object.prototype.toString.call()
