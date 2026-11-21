// String boxing: engine tạm tạo String object, gọi method, discard
console.log("son".toUpperCase());  // "SON" — primitive string có method
console.log(("son").length);       // 3

// Number boxing
console.log((42.7).toFixed(1));    // "42.7" — primitive number có method

// Boolean boxing
console.log(true.toString());      // "true" — primitive boolean có method

// ⚠️ Nhưng KHÔNG dùng new String/Number/Boolean
console.log(typeof new String("x")); // "object" ❌
console.log(typeof String("x"));     // "string" ✅
