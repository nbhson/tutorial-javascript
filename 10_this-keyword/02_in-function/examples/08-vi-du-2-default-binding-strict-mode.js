"use strict";
function showUndefined() {
  console.log(this); // undefined
  // this.name → TypeError: Cannot read properties of undefined
}
showUndefined();
