async function processUser(userId) {
  const userRes = await fetch(`/api/users/${userId}`);
  if (!userRes.ok) throw new Error("User not found");
  
  const user = await userRes.json();
  
  // conditional: chỉ fetch posts nếu user có posts
  if (user.hasPosts) {
    const postsRes = await fetch(`/api/users/${userId}/posts`);
    user.posts = await postsRes.json();
  }
  
  return user;
}
