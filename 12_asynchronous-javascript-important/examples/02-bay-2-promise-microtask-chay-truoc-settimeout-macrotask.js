setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
// Output: promise → timeout (dù setTimeout khai báo trước)
