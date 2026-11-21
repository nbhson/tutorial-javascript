console.log([] + []);         // ""     — both coerce to "" and concat
console.log({} + []);         // 0      — {} parsed as empty block, then +[] → 0
console.log([] + {});         // "[object Object]"
console.log({} + {});         // "[object Object]" — parse {} as block
console.log("9" > "10");      // true   — string comparison by character: '9' > '1'

// Loophole: == bắt cả null và undefined
const val = null;
if (val == null) console.log("null or undefined"); // "null or undefined"

// NaN propagation
console.log(NaN + 1);         // NaN
console.log("abc" - 1);       // NaN
