function* infinite() { while (true) yield Math.random(); }
// for (const v of infinite()) console.log(v); // ❌ infinite loop!
// Phải:
let count = 0;
for (const v of infinite()) { if (++count >= 10) break; }
