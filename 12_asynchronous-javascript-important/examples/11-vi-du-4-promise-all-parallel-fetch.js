async function loadAll() {
  const [postsRes, usersRes] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/users")
  ]);
  const [posts, users] = await Promise.all([
    postsRes.json(),
    usersRes.json()
  ]);
  console.log(`Posts: ${posts.length}, Users: ${users.length}`);
}
loadAll();
