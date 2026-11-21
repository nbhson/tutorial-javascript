"use strict";
function whatIsThis() {
  return this;
}
whatIsThis(); // undefined — không phải window!
