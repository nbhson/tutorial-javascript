"use strict";
// JSON.parse trong strict mode — same behavior, nhưng detect more errors
const valid = JSON.parse('{"name": "Sơn"}');
console.log(valid); // { name: "Sơn" }

try {
  JSON.parse('{name: "Sơn"}'); // missing quotes around key
} catch (e) {
  console.log(e.name); // "SyntaxError"
}
