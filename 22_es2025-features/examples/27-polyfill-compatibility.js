// Dùng core-js v3.33+ cho target cũ:
// import 'core-js/actual/iterator';
// import 'core-js/actual/set';
// import 'core-js/actual/promise';

// Hoặc feature detect thủ công
if (!Promise.try) {
  Promise.try = function (fn, ...args) {
    return new Promise((resolve, reject) => {
      try { resolve(fn(...args)); } catch (e) { reject(e); }
    });
  };
}
