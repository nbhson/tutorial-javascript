const validator = {
  set(target, prop, value) {
    if (prop === 'age' && !Number.isInteger(value)) {
      throw new TypeError(`age must be integer, got ${typeof value}`);
    }
    if (prop === 'age' && value < 0) {
      throw new TypeError('age cannot be negative');
    }
    return Reflect.set(target, prop, value);
  }
};
const person = new Proxy({ age: 0 }, validator);
person.age = 25;   // ✅
person.age = 'abc'; // ❌ TypeError
