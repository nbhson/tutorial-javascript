const condition = true;
const output = condition
  ? (console.log("true branch"), "yes")
  : (console.log("false branch"), "no");
console.log(output); // "true branch" rồi "yes"
