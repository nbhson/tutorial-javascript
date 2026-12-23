"use strict";
function test() {
  console.log(this); // undefined (không phải window/global)
}
test();
