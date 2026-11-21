let isLoading = false;

window.addEventListener('scroll', () => {
  if (isLoading) return;
  
  const scrollHeight = document.documentElement.scrollHeight;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const clientHeight = window.innerHeight;
  
  if (scrollTop + clientHeight >= scrollHeight - 100) {
    isLoading = true;
    loadMoreItems().then(() => { isLoading = false; });
  }
}, { passive: true });
