// Full syntax
const add = (a, b) => { return a + b; };

// Implicit return (1 expression)
const add = (a, b) => a + b;

// Return object — cần ()
const createUser = (name) => ({ name });

// No params
const now = () => new Date();

// One param — () optional
const square = x => x * x;
