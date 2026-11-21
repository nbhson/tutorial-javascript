// Bước 1: lấy list users
fetch("/api/users")
  .then(res => res.json())
  // Bước 2: với mỗi user, lấy posts
  .then(users => Promise.all(
    users.map(user => 
      fetch(`/api/users/${user.id}/posts`)
        .then(res => res.json())
        .then(posts => ({ user, posts }))
    )
  ))
  // Bước 3: render
  .then(userPosts => {
    userPosts.forEach(({ user, posts }) => {
      console.log(`${user.name}: ${posts.length} posts`);
    });
  })
  .catch(err => console.error("Failed:", err));
