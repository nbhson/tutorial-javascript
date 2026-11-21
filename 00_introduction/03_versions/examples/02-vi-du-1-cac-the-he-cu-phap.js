// ── ES5 (2009): var + function expression + callback ──
var mang = [1, 2, 3];
var gapDoi = mang.map(function (n) { return n * 2; });

// ── ES6 / ES2015 (2015): arrow + template string + let/const ──
const gapBa = mang.map((n) => n * 3);
console.log(`ES5: ${gapDoi.join(",")} | ES6: ${gapBa.join(",")}`);
// ES5: 2, 4, 6 | ES6: 3, 6, 9

// ── ES2016 (2016): includes, exponentiation ──
console.log(mang.includes(2));   // true
console.log(2 ** 10);            // 1024

// ── ES2017 (2017): async/await ──
async function layDuLieu() {
  const p = await Promise.resolve(42);
  return p;
}

// ── ES2020 (2020): optional chaining + nullish coalescing ──
const cauHinh = {};
console.log(cauHinh?.server?.port ?? 3000); // 3000 — ?? chỉ thay nullish, không thay falsy
console.log(cauHinh?.server?.port || 3000); // 3000 — || thay mọi falsy ((bao gồm 0, ""))
