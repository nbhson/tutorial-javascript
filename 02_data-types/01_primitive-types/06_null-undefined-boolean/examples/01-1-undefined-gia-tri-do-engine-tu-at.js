let x;
console.log(x);          // undefined
console.log(typeof x);   // "undefined"

function f() {}         // không có return
console.log(f());        // undefined

const o = {};
console.log(o.ten);      // undefined — property không tồn tại

const arr = [1, , 3];  // sparse array — phần tử giữa undefined
console.log(arr[1]);     // undefined
