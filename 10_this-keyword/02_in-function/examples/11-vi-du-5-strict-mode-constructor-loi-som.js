"use strict";
function SafePerson(name) {
  if (new.target === undefined) {
    throw new Error("Must use 'new' keyword");
  }
  this.name = name;
}
SafePerson("Bob"); // Throws: Must use 'new' keyword
new SafePerson("Bob"); // ✅ Works fine
