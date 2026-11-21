var a = 69;
var b = a++; // b nhận giá trị CŨ (69), sau đó a tăng thành 70
console.log(a, b); // 70 69

var number = 6;
var output1 = number++; // output1 = 6 (cũ)
var output2 = --number; // number giảm thành 6, output2 = 6 (mới)
console.log(output1 + output2); // 12
