// Named export — bao nhiêu cũng được
export const PI = 3.14159;
export function greet(name) { return `Hello ${name}`; }
export class Person { constructor(name) { this.name = name; } }

// Default export — tối đa 1 per file
export default function main() { console.log('main'); }
// hoặc
const helper = () => {};
export { helper as default };
