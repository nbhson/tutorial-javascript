const result = await fetch("/api"); // ❌ SyntaxError ở top-level
async function main() {
  const result = await fetch("/api"); // ✅
}
