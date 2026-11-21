async function getData() {
  const response = fetch("/api"); // ❌ quên await — response là Promise
  const data = await response.json(); // TypeError: response.json is not a function
}
