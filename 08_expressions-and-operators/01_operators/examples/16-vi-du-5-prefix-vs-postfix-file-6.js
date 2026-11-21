var a = 69;
var b = a++; // b = 69 (giá trị CŨ), sau đó a = 70
console.log(a, b); // 70 69

var number = 6;
var output1 = number++; // output1 = 6 (cũ), number = 7
var output2 = --number; // number = 6 (giảm trước), output2 = 6
console.log(output1 + output2); // 12

// Trong biểu thức phức tạp
var x = 5;
var y = x++ + ++x; // y = 5 + 7 = 12, x = 7
console.log(y, x); // 12 7
