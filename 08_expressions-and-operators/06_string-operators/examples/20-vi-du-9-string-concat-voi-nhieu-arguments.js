// .concat() chấp nhận nhiều arguments
console.log("hello".concat(" ", "world"));           // "hello world"
console.log("hello".concat(" ", "world", "!"));      // "hello world!"
console.log("a".concat(1, 2, 3));                    // "a123"
console.log("foo".concat(undefined, null));          // "fooundefinednull"

// + tương đương nhưng cần nhiều + signs
console.log("hello" + " " + "world" + "!");          // "hello world!"
