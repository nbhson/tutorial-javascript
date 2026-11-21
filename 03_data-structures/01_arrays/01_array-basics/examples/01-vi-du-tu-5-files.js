// 1_mang.js — basic ops
const arr = [1, 2, 3, 4, 5];
arr.push(6);          // thêm cuối → [1,2,3,4,5,6]
arr.pop();            // xóa cuối → 6, arr=[1,2,3,4,5]
arr.shift();          // xóa đầu → 1, arr=[2,3,4,5]
arr.unshift(0);       // thêm đầu → [0,2,3,4,5]
arr.splice(1, 1);     // xóa 1 phần tử tại index 1 → [0,3,4,5]

// 2_foreach.js
arr.forEach((v, i) => console.log(`[${i}]: ${v}`));
// forEach KHÔNG thể break — dùng for...of thay thế

// 3_filter.js
const evens = arr.filter(x => x % 2 === 0);
// filter tạo array mới với các phần tử thỏa condition

// 4_map.js
const doubled = arr.map(x => x * 2);
// map transform mỗi phần tử, trả array cùng length

// 5_reduce.js
const sum = arr.reduce((acc, x) => acc + x, 0);
// reduce gom tất cả thành 1 giá trị (initial=0)
