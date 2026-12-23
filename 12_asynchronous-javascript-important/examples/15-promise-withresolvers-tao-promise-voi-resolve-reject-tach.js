// ❌ Trước: rườm rà
let resolveFn, rejectFn;
const p1 = new Promise((resolve, reject) => {
  resolveFn = resolve;
  rejectFn = reject;
});

// ✅ Mới: một dòng, dùng được ở scope ngoài
const { promise, resolve, reject } = Promise.withResolvers();

// Use case kinh điển: resolve từ event listener
document.getElementById("submit-btn")
  .addEventListener("click", () => resolve("submitted"));
setTimeout(() => reject(new Error("Timeout!")), 5000);

promise
  .then(value => console.log(value))
  .catch(err => console.error(err.message));
