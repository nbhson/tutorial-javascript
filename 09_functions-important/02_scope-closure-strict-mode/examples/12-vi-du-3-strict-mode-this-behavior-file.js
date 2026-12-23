"use strict";
function test() {
  console.log(this); // undefined (không phải window/global)
}
test();
// Không có strict mode: this === window (browser) hoặc global (Node)
// Có strict mode: this === undefined — rõ ràng hơn
