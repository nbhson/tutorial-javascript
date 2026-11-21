// + quyết định theo sự hiện diện của string
console.log(1 + "2");        // "12"  — có string → nối chuỗi
console.log("1" + 2 + 3);    // "123" — left-to-right: "1"+2="12", then "12"+3="123"

// Các toán tử số học LUÔN ép sang number
console.log("5" - 3);        // 2
console.log("5" * 2);        // 10
console.log("10" / 2);       // 5
console.log("10" % 3);       // 1

// Boolean context → truthy/falsy check
console.log(Boolean("hello")); // true — string không rỗng là truthy
console.log(Boolean(0));       // false
console.log(Boolean([]));      // true — array rỗng vẫn truthy!
console.log(Boolean({}));      // true — object rỗng vẫn truthy!
