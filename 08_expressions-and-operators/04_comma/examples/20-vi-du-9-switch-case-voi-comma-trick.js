const value = 2;
let result;

switch (value) {
  case 1:
    result = (console.log("case 1"), "one");
    break;
  case 2:
    result = (console.log("case 2"), "two");
    break;
  default:
    result = "other";
}
console.log(result); // "case 2" rồi "two"
