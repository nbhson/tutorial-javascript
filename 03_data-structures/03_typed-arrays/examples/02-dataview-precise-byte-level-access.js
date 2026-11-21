const buf = new ArrayBuffer(8);
const dv = new DataView(buf);

// Write bytes at specific offsets with endianness control
dv.setUint8(0, 0xFF);           // byte 0 = 255
dv.setUint16(1, 0x80, true);    // little-endian uint16 tại offset 1
dv.setInt32(5, -100, true);     // little-endian int32 tại offset 5

// Read
console.log(dv.getUint8(0));    // 255
console.log(dv.getUint16(1, true)); // 32768
console.log(dv.getInt32(5, true));  // -100
