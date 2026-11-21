// Debounce: chờ đến khi user ngưng gõ mới xử lý
function debounce(hàm, trễ = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);             // hủy timer cũ
    timer = setTimeout(() => {
      hàm.apply(this, args);         // gọi hàm sau `trễ` ms
    }, trễ);
  };
}

const tìmKiếm = debounce((query) => {
  console.log(`Tìm kiếm: ${query}`);
  // Gọi API tìm kiếm tại đây
}, 500);

// Khi user gõ "javascript", chỉ gọi API khi ngưng gõ 500ms
// Input: j → a → v → a → không gọi API
// Input: ... → t → (ngưng 500ms) → gọi API với "javascript"
