async function getCommentsAndUsers() {
  const commentsRes = await fetch("/api/comments");
  const comments = await commentsRes.json();
  
  const userIds = [...new Set(comments.map(c => c.userId))];
  const usersRes = await fetch(`/api/users?id=${userIds.join(",")}`);
  const users = await usersRes.json();
  
  return { comments, users };
}
