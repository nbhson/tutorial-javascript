"use strict";
const obj = Object.defineProperty({}, "secret", {
  value: 42,
  writable: false, // read-only
  configurable: false
});

try {
  obj.secret = 100; // TypeError — không thể gán cho writable: false
} catch (e) {
  console.log(e.message); // "Cannot assign to read only property 'secret'"
}

// Non-strict: silently fails, obj.secret vẫn = 42
