console.log(fullName);
// ❌ ReferenceError: Cannot access 'fullName' before initialization
let fullName = "Sơn Nguyễn";
// Quy trình thực tế:
// let fullName;        ← creation phase: binding tồn tại nhưng trong TDZ
// console.log(fullName); ← execution phase: TDZ → ReferenceError
// fullName = "Sơn Nguyễn"; ← initialization (gán giá trị)
