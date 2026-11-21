async function example() {
  console.log("Async start");
  await Promise.resolve(); // tạo microtask
  console.log("After await");
}

example();
console.log("Sync after call");
// Async start → Sync after call → After await
// (await tạo microtask, chạy sau sync code)
