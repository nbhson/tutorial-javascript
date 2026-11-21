function test(x = 10) { return x; }
test(null);  // null -- KHÔNG phải 10
test(undefined); // 10
test(); // 10
