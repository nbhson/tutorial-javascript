// utils/math.js — có nhiều function
export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }
export function multiply(a, b) { return a * b; }
export function divide(a, b) { return a / b; }

// app.js — chỉ dùng add
import { add } from './utils/math.js';
console.log(add(2, 3)); // 5

// Bundler sẽ bỏsubtract, multiply, divide ra khỏi bundle (tree-shaking)
