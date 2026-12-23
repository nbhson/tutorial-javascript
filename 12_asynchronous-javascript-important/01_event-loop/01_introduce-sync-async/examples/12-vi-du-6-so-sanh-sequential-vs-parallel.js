// Sequential — chậm: 3s + 2s + 1s = 6s
async function slow() {
  const a = await fetch("/api/a"); // 3s
  const b = await fetch("/api/b"); // 2s
  const c = await fetch("/api/c"); // 1s
}

// Parallel — nhanh: max(3,2,1) = 3s
async function fast() {
  const [a, b, c] = await Promise.all([
    fetch("/api/a"),
    fetch("/api/b"),
    fetch("/api/c")
  ]);
}
