// DOM ready — attach handlers
document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM ready — safe to query elements');
});

// All resources loaded
window.addEventListener('load', function () {
  console.log('All resources loaded');
});

// Before unload — warn unsaved changes
window.addEventListener('beforeunload', (event) => {
  if (hasUnsavedChanges) {
    event.returnValue = ''; // modern browsers show confirm dialog
  }
});

// Hash change — SPA routing
window.addEventListener('hashchange', () => {
  console.log('Hash changed to:', window.location.hash);
});

// Resize — responsive adjustments
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    console.log('Window resized to:', window.innerWidth, 'x', window.innerHeight);
  }, 150);
});
