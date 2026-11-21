const listState = new Proxy({ items: [] }, {
  set(target, key, value) {
    if (key === 'items' && Array.isArray(value)) {
      target[key] = value;
      renderList(value);
    } else {
      target[key] = value;
    }
    return true;
  }
});

function renderList(items) {
  const ul = document.getElementById('list');
  ul.innerHTML = items.map(item => `<li>${item}</li>`).join('');
}

listState.items = ['Apple', 'Banana', 'Cherry'];
