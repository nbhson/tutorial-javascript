// ❌ XẤU: thêm property khác nhau → nhánh hidden class riêng
function flaky(x) { this.a = x; }
const p1 = new flaky(1);
p1.b = 2;  // thêm property thứ 2
p1.c = 3;  // thêm property thứ 3

const p2 = new flaky(1);
p2.c = 2;  // property thứ 2 là 'c', khác p1 (b)
p2.b = 3;  // property thứ 3 là 'b', khác p1 (c)
// p1 và p2 có cùng properties {a, b, c} nhưng khác thứ tự → khác hidden class
// → inline cache miss khi swap giữa p1 và p2
