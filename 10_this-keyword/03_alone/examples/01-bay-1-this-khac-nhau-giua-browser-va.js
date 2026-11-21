// Browser:
console.log(this === window);    // true
// Node.js:
console.log(this === module.exports); // true (ở module level)
