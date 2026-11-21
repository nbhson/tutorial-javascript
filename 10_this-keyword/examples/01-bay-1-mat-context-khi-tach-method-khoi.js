const obj = {
  name: "A",
  hi() { console.log(this.name); }
};
obj.hi();           // "A" — this = obj (implicit)
const detached = obj.hi;
detached();         // undefined — this = window/undefined (default binding)
