// a.js
import { b } from './b.js';
export const a = 'A';
export const bVal = b;  // b chưa được gán vì b.js đang import a.js

// b.js
import { a } from './a.js';
export const b = 'B';
