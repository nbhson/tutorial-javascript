// Resolve — fulfilled ngay
Promise.resolve("Success!")
  .then((v) => console.log(v)); // Success!

// Reject — rejected ngay
Promise.reject("Fail!")
  .catch((v) => console.log(v)); // Fail!

// Wrap sync value into promise
const syncValue = 42;
Promise.resolve(syncValue)
  .then(v => v * 2); // 84
