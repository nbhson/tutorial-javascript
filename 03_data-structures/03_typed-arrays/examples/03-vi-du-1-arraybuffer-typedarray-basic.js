// Tạo buffer 8 bytes
const buf = new ArrayBuffer(8);
console.log(buf.byteLength); // 8

// Uint8 view
const u8 = new Uint8Array(buf);
u8[0] = 255;   // 0xFF
u8[1] = 128;   // 0x80
console.log(u8); // Uint8Array [255, 128, 0, 0, 0, 0, 0, 0]

// Float32 view trên cùng buffer
const f32 = new Float32Array(buf);
console.log(f32); // [2147483648, 0] — cùng 8 bytes, hiểu là float

// Đọc riêng view mới từ buffer (không shared)
const buf2 = new ArrayBuffer(8);
const f32_2 = new Float32Array(buf2);
f32_2[0] = 1.5;
f32_2[1] = 2.5;
console.log(f32_2); // Float32Array [1.5, 2.5]
console.log(f32_2.byteLength); // 8 bytes
