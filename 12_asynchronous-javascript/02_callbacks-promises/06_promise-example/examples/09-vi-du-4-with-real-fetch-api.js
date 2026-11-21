async function renderCommentsLive() {
  try {
    const [commentsRes, usersRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/comments"),
      fetch("https://jsonplaceholder.typicode.com/users")
    ]);
    
    const comments = await commentsRes.json();
    const users = await usersRes.json();
    
    const html = comments.slice(0, 10) // show first 10
      .map((c) => {
        const u = users.find((u) => u.id === c.userId);
        return `<li><strong>${u ? u.name : "Unknown"}</strong>: ${c.body}</li>`;
      })
      .join("");
    
    document.querySelector("#comments-block").innerHTML = html;
  } catch (err) {
    console.error("Failed:", err);
  }
}
renderCommentsLive();
