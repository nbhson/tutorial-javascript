const outer = `a is ${`b is ${2 + 2}`}`;
// inner ${} evaluated first: "b is 4"
// outer: "a is b is 4"
