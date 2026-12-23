function debounce(fn, delay) {
  let timerId;
  return function(...args) {
    clearTimeout(timerId); // hủy timer cũ
    timerId = setTimeout(() => {
      fn.apply(this, args); // chạy sau delay ms
    }, delay);
  };
}

// Usage: search input — chỉ fetch sau khi ngưng gõ 300ms
const searchInput = document.getElementById("search");
const debouncedSearch = debounce(async (query) => {
  const response = await fetch(`/api/search?q=${query}`);
  const results = await response.json();
  renderResults(results);
}, 300);

searchInput.addEventListener("input", (e) => debouncedSearch(e.target.value));
