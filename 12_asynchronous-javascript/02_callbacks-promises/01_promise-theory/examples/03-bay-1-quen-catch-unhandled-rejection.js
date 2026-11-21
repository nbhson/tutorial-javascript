const p = new Promise((_, reject) => reject("Error"));
p.then(value => console.log(value));
// UnhandledPromiseRejection: Error
// Fix: thêm .catch(err => console.error(err))
