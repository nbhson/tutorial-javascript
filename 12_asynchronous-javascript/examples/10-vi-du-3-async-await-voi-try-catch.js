async function getPost() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const post = await res.json();
    console.log(post.title);
  } catch (err) {
    console.error("Failed:", err.message);
  }
}
getPost();
