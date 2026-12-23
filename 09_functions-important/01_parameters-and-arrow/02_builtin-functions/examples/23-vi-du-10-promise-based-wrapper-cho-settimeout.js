// Wrap setTimeout thành Promise — dễ chain hơn
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Usage
async function main() {
  console.log("Start");
  await delay(1000);
  console.log("After 1 second");
  await delay(500);
  console.log("After 1.5 seconds total");
}
main();
