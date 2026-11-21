"use strict";
function test() {
  console.log(this); // undefined (không phải window/global)
}
test();

// Trong non-strict: this === window (browser) hoặc global (Node)
