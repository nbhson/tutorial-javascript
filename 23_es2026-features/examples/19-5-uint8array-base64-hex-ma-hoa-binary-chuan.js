// ES2026: mot bo API hoan chinh tren Uint8Array

// === Base64 ===
const bytes = Uint8Array.fromBase64('SGVsbG8=');       // decode: base64 -> Uint8Array
const out = bytes.toBase64();                           // encode: Uint8Array -> 'SGVsbG8='

// Options: alphabet (base64 / base64url), lastChunkHandling
const urlSafe = bytes.toBase64({ alphabet: 'base64url', omitPadding: true });
const back = Uint8Array.fromBase64(urlSafe, { alphabet: 'base64url' });

// Ghi trực tiếp vào buffer có sẵn (không cấp phát mảng mới):
const target = new Uint8Array(16);
const { read, written } = target.setFromBase64(b64String);
// read: số ký tự base64 đã tiêu thụ, written: số byte đã ghi

// === Hex ===
const hex = bytes.toHex();            // '48656c6c6f'
const fromHex = Uint8Array.fromHex('48656c6c6f');
const target2 = new Uint8Array(8);
target2.setFromHex('48656c6c6f');     // ghi vào buffer sẵn có
