// ✅ transfer(): move ownership, buffer gốc bị detached
const original = new Uint8Array([1, 2, 3]).buffer;
console.log(original.byteLength); // 3

const transferred = original.transfer();  // chuyển sang buffer mới
console.log(original.byteLength);         // 0 — detached!
console.log(transferred.byteLength);      // 3

// ✅ transferToFixedLength(): transfer với kích thước cố định
const fixed = new ArrayBuffer(8);
const moved = fixed.transferToFixedLength(4); // giữ nguyên pool cũ
