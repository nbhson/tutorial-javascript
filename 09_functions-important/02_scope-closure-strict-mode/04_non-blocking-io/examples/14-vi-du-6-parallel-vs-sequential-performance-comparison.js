// ❌ Sequential — slow, each wait for previous
async function sequential() {
  const t0 = Date.now();
  await fetch("/api/a"); // 500ms
  await fetch("/api/b"); // 500ms
  await fetch("/api/c"); // 500ms
  console.log(`Sequential: ${Date.now() - t0}ms`); // ~1500ms
}

// ✅ Parallel — fast, all fetch simultaneously
async function parallel() {
  const t0 = Date.now();
  await Promise.all([
    fetch("/api/a"),
    fetch("/api/b"),
    fetch("/api/c")
  ]);
  console.log(`Parallel: ${Date.now() - t0}ms`); // ~500ms
}
