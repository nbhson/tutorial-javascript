// Bai toan kinh dien cua floating point
[0.1, 0.2].reduce((a, b) => a + b, 0);
// 0.30000000000000004 ❌

// Cộng dồn nhiều số → sai số tích lũy
[0.1, 0.2, 0.3].reduce((a, b) => a + b, 0);
// 0.6000000000000001 ❌
