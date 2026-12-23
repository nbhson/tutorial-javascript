const p1 = Promise.resolve(1);
const p2 = Promise.reject("error");
const p3 = Promise.resolve(3);

Promise.all([p1, p2, p3])
  .then(values => console.log(values))  // KHÔNG chạy
  .catch(err => console.log(err));      // "error"
// p1 và p3 vẫn chạy xong nhưng result bị discard
