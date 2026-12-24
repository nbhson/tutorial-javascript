const target = { a: 1, b: 2 };
const handler = {
  has(target, prop) {
    console.log(`Check '${prop}' in target`);
    return prop in target; // hoặc logic custom
  }
};
const proxy = new Proxy(target, handler);
console.log('a' in proxy); // "Check 'a' in target" → true
console.log('z' in proxy); // "Check 'z' in target" → false
