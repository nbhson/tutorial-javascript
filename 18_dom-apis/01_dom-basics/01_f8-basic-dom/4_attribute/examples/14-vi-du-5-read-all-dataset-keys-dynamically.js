const elements = document.querySelectorAll('[data-*]');
elements.forEach(el => {
  const data = {};
  for (const key in el.dataset) {
    data[`data-${key}`] = el.dataset[key];
  }
  console.log(el.tagName, data);
});
