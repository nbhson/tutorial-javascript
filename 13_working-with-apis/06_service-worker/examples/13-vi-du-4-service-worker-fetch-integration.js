// main.js — fetch data, SW cache it
async function loadData() {
  const res = await fetch("/api/posts");
  const posts = await res.json();
  renderPosts(posts);
}

// Lần sau (offline): SW serve từ cache, không cần network
