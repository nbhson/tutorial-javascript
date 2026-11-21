const buf = new ArrayBuffer(4);
const dv = new DataView(buf);

// Write in different formats
dv.setUint8(0, 0xFF);          // byte 0
dv.setInt16(1, -100, true);    // little-endian int16 tại offset 1
dv.setFloat32(3, 3.14, false); // big-endian float32 tại offset 3

console.log(dv.getUint8(0));   // 255
console.log(dv.getInt16(1, true));  // -100
console.log(dv.getFloat32(3, false)); // 3.14
