let user = { name: "John" };
let admin = user;   // 2 tham chiếu, chưa bị GC
user = null;        // vẫn reachable qua admin
admin = null;       // giờ unreachable -> GC sẽ thu hồi
