// npm install lodash
// import _ from "lodash";

const complex = {
  name: "Sơn",
  address: { city: "SG" },
  callback: function () { return "hi"; },  // function preserved!
  createdAt: new Date(),
};

const cloned = _.cloneDeep(complex);
cloned.address.city = "HN";

console.log(complex.address.city);    // "SG" — original unchanged ✓
console.log(typeof cloned.callback);  // "function" — function preserved ✓
console.log(cloned.callback());       // "hi" — still works ✓
console.log(cloned.createdAt instanceof Date); // true ✓
