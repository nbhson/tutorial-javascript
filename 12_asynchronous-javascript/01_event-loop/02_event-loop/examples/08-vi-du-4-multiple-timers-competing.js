console.log("Start");

setTimeout(() => console.log("T1"), 100);
setTimeout(() => console.log("T2"), 50);
setTimeout(() => console.log("T3"), 0);

console.log("End");
// Start → End → T3 → T2 → T1
// (Thứ tự chạy phụ thuộc thời gian thực, không phải khai báo)
