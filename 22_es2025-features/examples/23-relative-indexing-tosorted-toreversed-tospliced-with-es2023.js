const arr = [5, 2, 9, 1, 7];

// ✅ toSorted — sort bản copy
console.log(arr.toSorted());        // [1, 2, 5, 7, 9]
console.log(arr.toSorted((a, b) => b - a)); // [9, 7, 5, 2, 1] (desc)
console.log(arr);                   // [5, 2, 1, 7, 9] — GỐC KHÔNG ĐỔI

// ✅ toReversed — reverse bản copy
console.log(arr.toReversed());      // [7, 1, 9, 2, 5]
console.log(arr);                   // gốc vẫn nguyên

// ✅ toSpliced — splice bản copy (không đổi gốc)
console.log(arr.toSpliced(1, 2, 'x', 'y')); // [5, 'x', 'y', 1, 7]
console.log(arr);                   // gốc không đổi

// ✅ with — thay phần tử tại index, trả mảng mới
console.log(arr.with(0, 'first'));  // ['first', 2, 1, 7, 9]

// ✅ Index âm được hỗ trợ — đếm từ cuối
console.log(arr.with(-1, 'last'));  // [5, 2, 1, 7, 'last']
console.log(arr.at(-1));            // 9 (đã có từ ES2022)
