let a = {}, b = {};
a.ref = b;
b.ref = a;
// Cả hai đều có ref count = 1 (do nhau)
// Dù không ai dùng ngoài, count không bao giờ về 0 → leak vĩnh viễn
