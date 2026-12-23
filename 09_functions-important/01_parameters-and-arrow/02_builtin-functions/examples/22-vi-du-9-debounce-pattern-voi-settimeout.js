function debounce(fn, delay) {
  let timerId;
  return function(...args) {
    clearTimeout(timerId); // hủy timeout cũ
    timerId = setTimeout(() => {
      fn.apply(this, args); // gọi sau delay ms
    }, delay);
  };
}

// Ứng dụng: search input — chỉ gọi API sau khi ngưng gõ 300ms
const searchInput = document.querySelector("#search");
const debouncedSearch = debounce((query) => {
  console.log("Searching for:", query);
  // fetch(`/api/search?q=${query}`)
}, 300);
searchInput.addEventListener("input", (e) => debouncedSearch(e.target.value));
