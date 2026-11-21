const data = await fetch("/api"); // ❌ SyntaxError
async function main() {
  const data = await fetch("/api"); // ✅
}
