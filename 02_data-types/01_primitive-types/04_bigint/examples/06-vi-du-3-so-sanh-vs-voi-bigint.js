console.log(1n == 1);       // true  — loose equality ép kiểu number→bigint
console.log(1n === 1);      // false — strict: khác kiểu (bigint vs number)
console.log(Object.is(1n, BigInt(1))); // true — cùng giá trị, cùng kiểu

// Pattern an toàn: luôn cùng kiểu trước khi so sánh
const a = 100n;
const b = BigInt(100);
console.log(a === b);       // true — cùng bigint, cùng giá trị

const c = 100;
console.log(a === BigInt(c)); // true — chuyển cùng kiểu trước
