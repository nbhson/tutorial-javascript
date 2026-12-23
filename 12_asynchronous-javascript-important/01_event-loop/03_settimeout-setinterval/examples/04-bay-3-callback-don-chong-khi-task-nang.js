setInterval(() => {
  // giả sử fetch mất 2 giây
  fetch("/api").then(...);
}, 1000); // mỗi 1s trigger, nhưng fetch mất 2s → requests dồn chồng!
