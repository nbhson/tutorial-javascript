document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM ready');
  initApp();
});

window.addEventListener('load', function () {
  console.log('All resources loaded');
  initLazyLoading();
});

window.addEventListener('beforeunload', (event) => {
  if (hasUnsavedChanges()) {
    event.returnValue = '';
  }
});

window.addEventListener('hashchange', () => {
  console.log('Hash changed to:', location.hash);
  routeTo(location.hash);
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    adjustLayout();
  }, 150);
});
