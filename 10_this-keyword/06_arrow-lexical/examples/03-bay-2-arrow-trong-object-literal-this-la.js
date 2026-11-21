const o = {
  x: 1,
  method: () => console.log(this.x)  // undefined — this = globalThis
};
o.method();
