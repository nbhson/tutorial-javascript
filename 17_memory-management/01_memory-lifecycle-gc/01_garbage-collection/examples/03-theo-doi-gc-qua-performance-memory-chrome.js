const mem = performance.memory;
console.log({
  used: (mem.usedJSHeapSize / 1024 / 1024).toFixed(2) + ' MB',
  total: (mem.totalJSHeapSize / 1024 / 1024).toFixed(2) + ' MB',
  limit: (mem.jsHeapSizeLimit / 1024 / 1024).toFixed(2) + ' MB'
});
// used ≤ total ≤ limit
// used: bộ nhớ thực tế đang dùng
// total: dung lượng heap đang được cấp (có thể lớn hơn used)
// limit: giới hạn tối đa (thường ~4GB trên 64-bit)
