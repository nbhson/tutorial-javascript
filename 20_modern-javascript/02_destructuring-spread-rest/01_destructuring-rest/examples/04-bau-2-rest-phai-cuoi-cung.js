const [first, ...rest, last] = arr;  // SyntaxError! rest phải cuối
const { a, ...rest, b } = obj;       // SyntaxError! rest phải cuối
