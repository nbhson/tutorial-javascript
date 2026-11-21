const user = {};

// Define property with descriptor
Object.defineProperty(user, 'id', {
  value: 'USER001',
  enumerable: false,     // not shown in Object.keys()
  writable: false,       // cannot be changed
  configurable: false,   // cannot be deleted or reconfigured
});

user.id = 'CHANGED';      // silently fails (or TypeError in strict mode)
console.log(user.id);     // "USER001" — not changed!
console.log(Object.keys(user)); // [] — id not enumerable

// Regular property (writable, enumerable, configurable = true by default)
user.name = "Sơn";
console.log(Object.keys(user)); // ["name"]

// Get descriptor
console.log(Object.getOwnPropertyDescriptor(user, 'id'));
// { value: 'USER001', writable: false, enumerable: false, configurable: false }
