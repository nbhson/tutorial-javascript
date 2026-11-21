function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // hủy timer cũ
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const search = debounce((query) => {
  console.log("Searching:", query);
}, 300);

search("a"); // chưa search
search("ab"); // chưa search
search("abc"); // sau 300ms → "Searching: abc"
