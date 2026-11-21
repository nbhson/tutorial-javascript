const person = { firstName: 'Nguyễn', lastName: 'Sơn', age: 25 };
const proxy = new Proxy(person, {
  get(target, key) {
    if (key === 'fullName') return `${target.firstName} ${target.lastName}`;
    if (key === 'isAdult') return target.age >= 18;
    return Reflect.get(target, key);
  },
  set(target, key, value) {
    const result = Reflect.set(target, key, value);
    if (key === 'firstName' || key === 'lastName') {
      console.log('fullName changed to:', `${target.firstName} ${target.lastName}`);
    }
    return result;
  }
});
