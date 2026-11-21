function showGlobal() {
  console.log("this === window:", this === window); // true
  console.log("this === globalThis:", this === globalThis); // true
}
showGlobal();
