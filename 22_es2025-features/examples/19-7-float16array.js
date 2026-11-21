const f16 = new Float16Array([1.5, 2.5, 3.14159, -100.75]);
console.log(f16[0]);              // 1
console.log(f16[2]);              // 3.140625 — mất chính xác (16-bit)
console.log(f16.byteLength);      // 8 (2 bytes/phần tử)

// Chuyển đổi số thường ↔ float16
console.log(Math.f16round(3.14159)); // 3.140625

const buffer = new ArrayBuffer(4);
const view = new DataView(buffer);
view.setFloat16(0, 1.5, true); // little-endian
console.log(view.getFloat16(0, true)); // 1.5
