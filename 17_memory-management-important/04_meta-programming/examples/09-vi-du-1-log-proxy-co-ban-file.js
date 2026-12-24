const employee = {
  firstName: 'Tapas',
  lastName: 'Adhikary'
};

const logHandler = {
  get(target, field) {
    console.log('GET', field);              // truy vấn trước
    return Reflect.get(target, field);      // forward hành vi mặc định
  },
  set(target, key, value) {
    console.log('SET', key, '=', value);
    return Reflect.set(target, key, value); // forward hành vi mặc định
  }
};

const p = new Proxy(employee, logHandler);
console.log(p.firstName);   // GET firstName -> Tapas
console.log(p.lastName);    // GET lastName -> Adhikary
p.age = 15;                 // SET age = 15
console.log(p.age);         // GET age -> 15
console.log(p);             // handler & target both visible
console.log(employee);      // target cũng có age = 15 (shared)
