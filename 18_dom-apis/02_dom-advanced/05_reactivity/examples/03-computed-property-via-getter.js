const person = { firstName: 'Nguyễn', lastName: 'Sơn' };
const proxy = new Proxy(person, {
  get(target, key) {
    if (key === 'fullName') {
      return `${target.firstName} ${target.lastName}`; // computed on-the-fly
    }
    return Reflect.get(target, key);
  }
});
console.log(proxy.fullName); // "Nguyễn Sơn" — computed, không lưu storage
