Promise.resolve(1)
  .then(v => { throw new Error("fail"); })
  .then(v => console.log(v))     // BỎ QUA
  .then(v => console.log(v))     // BỎ QUA
  .catch(err => console.log(err)); // "fail" ✅
