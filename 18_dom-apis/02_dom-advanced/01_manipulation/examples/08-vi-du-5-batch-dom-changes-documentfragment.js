function appendMany(parentSelector, items) {
  const parent = document.querySelector(parentSelector);
  const fragment = document.createDocumentFragment();
  
  items.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    fragment.appendChild(li);
  });
  
  parent.appendChild(fragment); // 1 reflow thay vì N reflows
}
