// Non-strict mode — arguments và parameter linked
function linked(a, b) {
  console.log(a, arguments[0]); // 10 10 — linked
  a = 99;
  console.log(a, arguments[0]); // 99 99 — thay đổi cả hai
}
linked(10, 20);

// ✅ Strict mode — decoupled
"use strict";
function decoupled(a, b) {
  console.log(a, arguments[0]); // 10 10
  a = 99;
  console.log(a, arguments[0]); // 99 10 — KHÔNG linked!
}
decoupled(10, 20);
