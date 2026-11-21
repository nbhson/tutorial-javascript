function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // hủy timer cũ
    timer = setTimeout(() => {
      fn.apply(this, args); // gọi sau delay ms
    }, delay);
  };
}

const search = debounce((query) => {
  console.log("Searching:", query);
}, 300);

// Input "hello" → chỉ log "Searching: hello" sau 300ms kể từ keystroke cuối
search("h");
search("he");
search("hel");
search("hell");
search("hello");
