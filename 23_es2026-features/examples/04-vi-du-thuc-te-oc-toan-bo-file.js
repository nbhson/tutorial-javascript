// 1. Array.fromAsync la ASYNC — quen await se nhan ve Promise, khong phai array
const wrong = Array.fromAsync(gen);   // Promise<Array>
const right = await Array.fromAsync(gen); // Array

// 2. Array.fromAsync KHÔNG truyền mapFn như Array.from
// Array.from(arr, mapFn) ✅ | Array.fromAsync(arr, mapFn) ❌ — map bằng for-await bên ngoài

// 3. Với iterable chứa Promise, thực thi TUẦN TỰ — cần song song thì dùng Promise.all
await Array.fromAsync([slow(), slow()]);      // mỗi promise chờ cái trước xong mới chạy
await Promise.all([slow(), slow()]);          // cả hai chạy đồng thời
