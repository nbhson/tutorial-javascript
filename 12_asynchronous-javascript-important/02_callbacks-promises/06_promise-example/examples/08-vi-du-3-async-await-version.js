async function renderComments() {
  try {
    const comments = await getComments();
    const userIds = [...new Set(comments.map((c) => c.userId))];
    const users = await getUsersByIds(userIds);
    
    const html = comments
      .map((c) => {
        const u = users.find((u) => u.id === c.userId);
        return `<li><strong>${u ? u.name : "Unknown"}</strong>: ${c.content}</li>`;
      })
      .join("");
    
    document.querySelector("#comments-block").innerHTML = html || "<li>No comments</li>";
  } catch (err) {
    console.error("Failed to render comments:", err);
  }
}
renderComments();
