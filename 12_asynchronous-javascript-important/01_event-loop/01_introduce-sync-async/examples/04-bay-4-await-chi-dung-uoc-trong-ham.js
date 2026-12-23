const data = await fetch("/api"); // ❌ SyntaxError outside async
// Fix: wrap trong async function
async function main() {
  const data = await fetch("/api");
}
