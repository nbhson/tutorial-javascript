// ❌ Chain dài khó đọc
fetch("/a").then(a => fetch(`/b/${a.id}`))
  .then(b => fetch(`/c/${b.id}`))
  .then(c => render(c))
  .catch(err => handleError(err));

// ✅ async/await cleaner
async function load() {
  try {
    const a = await fetch("/a").then(r => r.json());
    const b = await fetch(`/b/${a.id}`).then(r => r.json());
    const c = await fetch(`/c/${b.id}`).then(r => r.json());
    render(c);
  } catch (err) {
    handleError(err);
  }
}
