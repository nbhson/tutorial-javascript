// ✅ ES2025: một dòng, gọn gàng
const { promise, resolve, reject } = Promise.withResolvers();

document.getElementById('submit-btn')
  .addEventListener('click', () => resolve('submitted'));

setTimeout(() => reject(new Error('Timeout!')), 5000);

promise
  .then(value => console.log(value))
  .catch(err => console.error(err.message));
