// Tạo ArrayBuffer 8 bytes
const buf = new ArrayBuffer(8);
console.log(buf.byteLength); // 8

// Views — đọc/ghi dữ liệu từ ArrayBuffer theo kiểu cụ thể
const u8 = new Uint8Array(buf);
u8[0] = 255;   // byte 0 = 0xFF
u8[1] = 128;   // byte 1 = 0x80
console.log(u8); // Uint8Array [255, 128, 0, 0, 0, 0, 0, 0]

// Float32 view — đọc cùng 8 bytes như số float
const f32 = new Float32Array(buf);
console.log(f32[0]); // số float được encode từ 8 bytes đó
