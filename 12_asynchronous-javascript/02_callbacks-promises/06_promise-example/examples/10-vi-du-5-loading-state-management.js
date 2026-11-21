async function renderCommentsWithLoading() {
  const block = document.querySelector("#comments-block");
  block.innerHTML = "<li>Loading...</li>";
  
  try {
    const [commentsRes, usersRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/comments"),
      fetch("https://jsonplaceholder.typicode.com/users")
    ]);
    
    const comments = await commentsRes.json();
    const users = await usersRes.json();
    
    const html = comments
      .map((c) => {
        const u = users.find((u) => u.id === c.userId);
        return `<li><strong>${u ? u.name : "?"}</strong>: ${c.body}</li>`;
      })
      .join("");
    
    block.innerHTML = html || "<li>No comments found</li>";
  } catch (err) {
    block.innerHTML = `<li class="error">Failed to load: ${err.message}</li>`;
  }
}
