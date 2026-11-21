// Web Crypto: tai sao can API nay?
const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
const raw = await crypto.subtle.exportKey('raw', key);
const keyB64 = new Uint8Array(raw).toBase64(); // luu vao DB / in ra config

// Decode khi nhan tu server (JWT payload, data URI...)
const payload = Uint8Array.fromBase64(token.split('.')[1]);

// So sánh 2 hash an toàn (timing-safe hơn là so chuỗi hex trực tiếp)
const hash1 = new Uint8Array(await crypto.digest('SHA-256', data)).toHex();
