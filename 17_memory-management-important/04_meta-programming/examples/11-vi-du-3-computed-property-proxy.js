const person = { firstName: 'Nguyễn', lastName: 'Sơn' };
const proxy = new Proxy(person, {
  get(target, prop) {
    if (prop === 'fullName') {
      return `${target.firstName} ${target.lastName}`; // computed on-the-fly
    }
    return Reflect.get(target, prop);
  }
});
console.log(proxy.fullName); // 'Nguyễn Sơn' — computed từ firstName + lastName
person.firstName = 'Trần';
console.log(proxy.fullName); // 'Trần Sơn' — tự động cập nhật
