let page = 1;
let isLoading = false;

function loadMore() {
  if (isLoading) return;
  isLoading = true;
  
  fetch(`/api/items?page=${page}`)
    .then(res => res.json())
    .then(data => {
      const fragment = document.createDocumentFragment();
      data.items.forEach(item => {
        const div = document.createElement('div');
        div.textContent = item.name;
        fragment.appendChild(div);
      });
      document.getElementById('list').appendChild(fragment);
      page++;
      isLoading = false;
    });
}

window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 500) {
    loadMore();
  }
}, { passive: true });
