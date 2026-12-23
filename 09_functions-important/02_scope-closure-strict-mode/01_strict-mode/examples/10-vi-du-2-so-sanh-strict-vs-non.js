// Non-strict
function nonStrictTest() {
  console.log(this); // window (browser) hoặc global (Node)
}
nonStrictTest();

// Strict
"use strict";
function strictTest() {
  console.log(this); // undefined
}
strictTest();
// this === undefined trong strict — giúp detect accidental global access
