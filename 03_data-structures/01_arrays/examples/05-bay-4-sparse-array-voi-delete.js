const arr = [1, 2, 3];
delete arr[1];        // [1, empty, 3]
arr.length;           // 3 — length KHÔNG giảm
arr[1];               // undefined (hole, không phải explicitly set)
arr.forEach((v, i) => console.log(i, v)); // 0:1, 1:undefined(skips hole), 2:3
// Dùng undefined thay delete
arr[1] = undefined;   // [1, undefined, 3] — forEach vẫn gọi index 1
