// Clone array (shallow)
const original = [1, 2, [3, 4]];
const clone = [...original];
clone[0] = 99;
console.log(original[0]); // 1 (không đổi)

// Merge object
const defaults = { theme: "light", lang: "vi" };
const userPrefs = { theme: "dark" };
const config = { ...defaults, ...userPrefs };
// { theme: "dark", lang: "vi" }

// Spread vào function call
const nums = [1, 2, 3];
console.log(Math.max(...nums)); // 3
console.log(Math.min(...nums)); // 1

function add(a, b, c) { return a + b + c; }
console.log(add(...nums)); // 6

// Combine arrays
const a = [1, 2];
const b = [3, 4];
const c = [0, ...a, ...b, 5];
// [0, 1, 2, 3, 4, 5]

// Redux-style immutable update
const state = { items: [1, 2, 3], filter: "all" };
const newState = { ...state, items: [...state.items, 4] };
// state.items vẫn [1,2,3], newState.items = [1,2,3,4]
