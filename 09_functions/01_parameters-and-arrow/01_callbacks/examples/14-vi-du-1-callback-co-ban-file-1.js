function myFunction(param) {
  if (typeof param === "function") {
    param("Sơn Nguyễn"); // gọi callback với argument
  }
}
function myCallback(value) {
  console.log("Value:", value);
}
myFunction(myCallback); // "Value: Sơn Nguyễn"

// Arrow callback version
myFunction((value) => console.log("Arrow:", value));
