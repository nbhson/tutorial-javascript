// Truoc ES2026: vòng vèo qua string, dễ sai với binary
const bin = new Uint8Array([72, 105]);

// Browser: btoa chỉ nhận "binary string"
const b64 = btoa(String.fromCharCode(...bin)); // 'SGk='

// Byte lớn > 127 sẽ SAI nếu không cẩn thận:
const bytes = new Uint8Array([200]);
btoa(String.fromCharCode(...bytes)); // ✔ nhưng String.fromCharCode với mảng lớn → stack overflow
// Node: Buffer.from(bytes).toString('base64') — không chuẩn ECMAScript
