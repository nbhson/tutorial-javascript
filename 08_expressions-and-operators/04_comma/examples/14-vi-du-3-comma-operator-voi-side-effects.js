// Cả ba log đều chạy, chỉ giá trị cuối được gán
let result = (
  console.log("step 1: init"),
  console.log("step 2: validate"),
  console.log("step 3: compute"),
  42
);
console.log("result:", result);
// step 1: init
// step 2: validate
// step 3: compute
// result: 42
