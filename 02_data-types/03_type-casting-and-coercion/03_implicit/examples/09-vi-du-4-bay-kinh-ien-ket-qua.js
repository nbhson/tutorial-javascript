// These are famous coercion surprises:
console.log([] + []);         // ""     — both [] → "" (toString), then "" + "" = ""
console.log({} + []);         // 0      — {} parsed as empty block, [] → 0
console.log([] + {});         // "[object Object]" — [] → "", {} → "[object Object]"
console.log({} + {});         // "[object Object]" — {} block + {} → "[object Object]"
console.log("9" > "10");      // true   — string comparison: '9' > '1' (first char)
console.log([1] == "1");      // true   — [1] → "1", then "1" == "1"
console.log([1] === "1");     // false  — array vs string, different types
console.log(![]);             // true   — [] is truthy, ![] → false
console.log(!![]);            // true   — double negation restores truthiness
