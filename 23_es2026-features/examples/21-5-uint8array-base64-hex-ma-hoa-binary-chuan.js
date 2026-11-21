// 1. setFromBase64 / setFromHex CẦN buffer đủ lớn và độ dài chẵn (hex: 2 ký tự = 1 byte)
const buf = new Uint8Array(3);
buf.setFromHex('aabbccddeeff'); // ✅ ghi 3 bytes, trả { read, written }

// 2. Chuỗi base64 chứa khoảng trắng/ký tự sai → throw (không như atob bỏ qua im lặng)
Uint8Array.fromBase64('SGk=!'); // throws SyntaxError

// 3. Chỉ có trên Uint8Array — không có trên DataView/ArrayBuffer
