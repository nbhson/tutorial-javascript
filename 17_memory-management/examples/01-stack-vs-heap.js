let a = 42;           // 42 nằm trên stack (nguyên thủy)
let b = { x: 10 };    // { x: 10 } nằm trên heap, b giữ reference (địa chỉ)
let c = b;            // c cũng trỏ cùng địa chỉ trên heap — không copy object
b.x = 20;
console.log(c.x);     // 20 — vì b và c trỏ cùng object
