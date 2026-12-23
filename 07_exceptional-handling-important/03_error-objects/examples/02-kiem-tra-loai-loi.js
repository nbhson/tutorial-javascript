try {
  riskyOperation();
} catch (e) {
  // Cách 1: instanceof
  if (e instanceof TypeError) { /* handle type error */ }

  // Cách 2: check name
  if (e.name === "TypeError") { /* handle type error */ }

  // Cách 3: check constructor
  if (e.constructor === TypeError) { /* handle type error */ }
}
