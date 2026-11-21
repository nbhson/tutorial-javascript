function moveToTop(item) {
  if (item.parentElement.firstChild !== item) {
    item.parentElement.insertBefore(item, item.parentElement.firstChild);
  }
}
