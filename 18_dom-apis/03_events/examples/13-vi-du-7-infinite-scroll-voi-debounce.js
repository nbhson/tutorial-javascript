let scrollTimer;
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
    if (atBottom) loadMore();
  }, 100);
}, { passive: true });
