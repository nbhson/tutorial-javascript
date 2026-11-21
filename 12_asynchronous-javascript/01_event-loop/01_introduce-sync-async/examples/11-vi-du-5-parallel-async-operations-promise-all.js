async function loadDashboard() {
  console.log("Loading dashboard...");
  const [postsRes, usersRes, statsRes] = await Promise.all([
    fetch("/api/posts"),
    fetch("/api/users"),
    fetch("/api/stats")
  ]);
  const [posts, users, stats] = await Promise.all([
    postsRes.json(),
    usersRes.json(),
    statsRes.json()
  ]);
  renderDashboard(posts, users, stats);
  // 3 requests chạy song song, chờ tất cả xong rồi render
}
