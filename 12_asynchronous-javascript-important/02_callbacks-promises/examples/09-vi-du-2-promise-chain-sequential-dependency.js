fetch("/api/posts")
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then(posts => {
    return Promise.all(posts.map(post => 
      fetch(`/api/users/${post.userId}`).then(r => r.json())
    ));
  })
  .then(users => {
    console.log("Users:", users.length);
  })
  .catch(err => console.error("Failed:", err));
