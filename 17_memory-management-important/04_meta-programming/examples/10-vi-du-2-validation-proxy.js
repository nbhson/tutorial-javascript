function createValidatedPerson(initial) {
  return new Proxy(initial, {
    set(target, key, value) {
      if (key === 'age') {
        if (!Number.isInteger(value)) throw new TypeError('age must be integer');
        if (value < 0 || value > 150) throw new RangeError('age out of range');
      }
      if (key === 'email' && !value.includes('@')) {
        throw new TypeError('invalid email');
      }
      return Reflect.set(target, key, value);
    }
  });
}

const person = createValidatedPerson({ name: 'Sơn', age: 25, email: 'son@example.com' });
person.age = 30;        // ✅
person.age = 'abc';     // ❌ TypeError: age must be integer
person.email = 'bad';   // ❌ TypeError: invalid email
