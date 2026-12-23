function myFunction(param) {
  if (typeof param === "function") {
    param("Sơn Nguyễn");      // gọi callback
  }
}
function myCallback(value) {
  console.log("Value: ", value);
}
myFunction(myCallback);        // Value: Sơn Nguyễn
