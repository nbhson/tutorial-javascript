//fix 1: Always use let/const
function fixGlobal() {
  let safeVar = new Array(1e6).fill(0); // ✅ scoped
}

//fix 2: Remove listener in cleanup
function fixListener(component) {
  const handler = (e) => console.log(e);
  component.addEventListener('click', handler);
  return () => component.removeEventListener('click', handler); // cleanup function
}

//fix 3: Clear timer in cleanup
function fixTimer() {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}

//fix 4: Null detached references
function fixDetached() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  div.remove();
  return () => { div.textContent = ''; }; // null references in cleanup
}
