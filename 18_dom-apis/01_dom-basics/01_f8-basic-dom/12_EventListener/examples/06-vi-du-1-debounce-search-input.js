function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const searchInput = document.querySelector('#search');
searchInput.addEventListener("input", debounce((e) => {
  const query = e.target.value.trim();
  if (query.length < 2) {
    clearResults();
    return;
  }
  fetch(`/api/search?q=${encodeURIComponent(query)}`)
    .then(r => r.json())
    .then(renderResults);
}, 300));
