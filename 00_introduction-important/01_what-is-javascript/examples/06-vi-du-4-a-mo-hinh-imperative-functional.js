// Imperative: dùng vòng lặp
let tong = 0;
const so = [1, 2, 3, 4, 5];
for (let i = 0; i < so.length; i++) {
  tong += so[i];
}
console.log(tong);                   // 15

// Functional: dùng reduce
const tongFunctional = so.reduce((t, n) => t + n, 0);
console.log(tongFunctional);         // 15 — cùng kết quả, code ngắn hơn
