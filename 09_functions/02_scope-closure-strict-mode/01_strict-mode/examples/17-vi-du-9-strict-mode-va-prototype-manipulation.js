"use strict";
// Không thể delete prototype properties
function Person(name) { this.name = name; }
try {
  delete Person.prototype; // TypeError in strict mode
} catch (e) {
  console.log(e.message); // "Cannot delete property 'prototype' of function..."
}

// Non-strict: delete Person.prototype returns true (silently fails)
