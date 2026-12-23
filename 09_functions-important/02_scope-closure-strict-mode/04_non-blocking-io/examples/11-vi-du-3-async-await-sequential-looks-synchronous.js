async function loadDashboard() {
  console.log("1. start loading");

  const [users, posts, settings] = await Promise.all([
    fetch("/api/users").then(r => r.json()),
    fetch("/api/posts").then(r => r.json()),
    fetch("/api/settings").then(r => r.json())
  ]);

  console.log("2. all data loaded");
  console.log("Users:", users.length);
  console.log("Posts:", posts.length);
  console.log("Settings:", settings);
}
// Promise.all — parallel fetch, waits for ALL to complete
// Looks synchronous but actually non-blocking
