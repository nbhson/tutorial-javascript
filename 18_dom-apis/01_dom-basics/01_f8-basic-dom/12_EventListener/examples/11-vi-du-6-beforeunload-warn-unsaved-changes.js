let hasUnsavedChanges = false;

document.querySelector('#editor').addEventListener('input', () => {
  hasUnsavedChanges = true;
});

window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges) {
    e.preventDefault();
    e.returnValue = ''; // required for modern browsers
  }
});
