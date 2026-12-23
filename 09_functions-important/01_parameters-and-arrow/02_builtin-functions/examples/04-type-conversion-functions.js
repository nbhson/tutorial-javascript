parseInt("42px");     // 42 — cắt đến ký tự không phải số
parseFloat("3.14a");  // 3.14
isNaN("abc");         // true — ép kiểu ngầm!
Number.isNaN("abc");  // false — không ép kiểu, chính xác hơn
isFinite(Infinity);   // false
encodeURI("a b");     // "a%20b" — encode space
decodeURI("a%20b");   // "a b"
