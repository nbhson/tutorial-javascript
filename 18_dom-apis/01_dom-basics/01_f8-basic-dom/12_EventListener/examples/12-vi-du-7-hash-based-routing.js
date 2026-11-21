function route() {
  const hash = window.location.hash || '#home';
  const page = hash.slice(1) || 'home';
  console.log(`Navigating to: ${page}`);
  // render page based on hash
}

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route); // initial load
