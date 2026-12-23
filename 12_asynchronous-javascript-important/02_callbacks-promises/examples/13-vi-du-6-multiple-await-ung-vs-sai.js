// ❌ Sai: tuần tự, chậm
async function bad() {
  const a = await fetch("/a");
  const b = await fetch("/b");
  const c = await fetch("/c");
}

// ✅ Đúng: song song, nhanh
async function good() {
  const [a, b, c] = await Promise.all([
    fetch("/a"), fetch("/b"), fetch("/c")
  ]);
}
