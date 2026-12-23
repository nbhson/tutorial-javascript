async function broken() {
  throw new Error("sync error"); // ✅ được catch bởi try/catch
  const data = await fetch("/api");
}
