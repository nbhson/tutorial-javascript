let user = { name: "John" };
let admin = user;     // cùng object, 2 tham chiếu
user = null;          // vẫn còn admin -> KHÔNG bị GC
admin = null;         // hết tham chiếu -> GC thu hồi
