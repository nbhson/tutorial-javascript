const a = {}, b = {};
a.ref = b;
b.ref = a;
// Khi không còn tham chiếu từ root:
a = null;
b = null;
// Mark & Sweep: cả a và b đều unreachable → GC thu hồi
