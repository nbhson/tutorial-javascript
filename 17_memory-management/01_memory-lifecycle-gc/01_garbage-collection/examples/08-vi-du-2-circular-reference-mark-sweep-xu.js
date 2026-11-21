const a = {}, b = {};
a.ref = b;
b.ref = a;
a = null;
b = null; // không còn đường từ root -> thu hồi cả hai
// Reference counting sẽ KHÔNG dọn được — đây là điểm khác biệt then chốt
