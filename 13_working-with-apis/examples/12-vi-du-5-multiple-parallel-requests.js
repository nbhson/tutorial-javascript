async function loadDashboard() {
  const [postsRes, usersRes, commentsRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/users"),
    fetch("https://jsonplaceholder.typicode.com/comments")
  ]);
  
  const [posts, users, comments] = await Promise.all([
    postsRes.json(),
    usersRes.json(),
    commentsRes.json()
  ]);
  
  return { posts, users, comments };
}
