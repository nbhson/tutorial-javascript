function myFunction(param) {
  if (typeof param === "function") {
    param("Sơn Nguyễn");
  }
}
function myCallback(value) {
  console.log("Value:", value);
}
myFunction(myCallback);
