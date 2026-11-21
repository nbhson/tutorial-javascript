const obj = { name: "A", hi() { console.log(this.name); } };

obj.hi();          // implicit → this = obj → "A"
const fn = obj.hi;
fn();              // default → this = window/undefined → undefined
