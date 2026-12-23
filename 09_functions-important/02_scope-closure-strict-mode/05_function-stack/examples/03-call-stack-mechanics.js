// Mỗi function call = push execution context lên stack
function first() {
  second(); // push second
  console.log("first done"); // pop second, tiếp tục first
}

function second() {
  third(); // push third
  console.log("second done"); // pop third
}

function third() {
  console.log("third running"); // pop third (return)
}

first();
// Stack: [first] → [first, second] → [first, second, third]
// Pop: third → second → first
