// counter.js
let count = 0;
export function increment() { count++; return count; }
export function getCount() { return count; }
console.log('counter.js evaluated'); // chỉ in 1 lần dù import ở nhiều nơi

// a.js
import { increment } from './counter.js';
increment();

// b.js
import { getCount } from './counter.js';
console.log(getCount()); // 1 — cùng instance, không reset
