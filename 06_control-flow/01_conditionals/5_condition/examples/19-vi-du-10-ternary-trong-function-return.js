const getLabel = (count) => count > 0 ? `${count} sản phẩm` : "Không có sản phẩm";
console.log(getLabel(5));    // "5 sản phẩm"
console.log(getLabel(0));    // "Không có sản phẩm"

// Ternary chọn icon
const isConnected = true;
console.log(isConnected ? "🟢" : "🔴"); // "🟢"
