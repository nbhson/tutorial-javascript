const err = new TypeError("bad value");
console.log(err.name);    // "TypeError"
console.log(err.message); // "bad value"
console.log(err.stack);   // "TypeError: bad value\n    at ...".split('\n')[0]
