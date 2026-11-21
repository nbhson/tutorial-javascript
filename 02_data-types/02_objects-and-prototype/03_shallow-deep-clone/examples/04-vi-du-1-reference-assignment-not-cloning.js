const original = { name: "Sơn", scores: [90, 85, 92] };
const alias = original;     // KHÔNG phải clone — chỉ thêm reference

alias.name = "Nam";
console.log(original.name); // "Nam" — GỐC CŨNG ĐỔI!
console.log(original === alias); // true — cùng object

// Deep modify through alias
alias.scores.push(88);
console.log(original.scores); // [90, 85, 92, 88] — shared nested array!
