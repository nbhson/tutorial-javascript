const user = { name: null, age: undefined };

// Pattern 1: || (logical OR) — falsy check
const displayName1 = user.name || "Khách";       // "Khách" — null falsy
const displayAge1 = user.age || 0;               // 0 — undefined falsy

// Pattern 2: ?? (nullish coalescing, ES2020) — chỉ null/undefined
const displayName2 = user.name ?? "Khách";        // "Khách" — null → default
const displayAge2 = user.age ?? 0;               // 0 — undefined → default

// DIFFERENCE quan trọng: || thay mọi falsy, ?? chỉ thay nullish
const zeroValue = 0;
console.log(zeroValue || 10);      // 10 — 0 là falsy, || thay thế
console.log(zeroValue ?? 10);      // 0  — 0 không phải nullish, ?? giữ nguyên

const emptyString = "";
console.log(emptyString || "default"); // "default"
console.log(emptyString ?? "default"); // "" — empty string giữ nguyên
