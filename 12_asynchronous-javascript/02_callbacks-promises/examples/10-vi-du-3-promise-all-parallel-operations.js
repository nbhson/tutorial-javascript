async function loadDashboard() {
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
  
  renderDashboard({ posts, users, stats });
}
