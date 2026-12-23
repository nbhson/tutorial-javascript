getComments()
  .then((comments) => {
    const userIds = [...new Set(comments.map((c) => c.userId))];
    return Promise.all([
      Promise.resolve(comments),
      getUsersByIds(userIds)
    ]);
  })
  .then(([comments, users]) => {
    const html = comments
      .map((c) => {
        const u = users.find((u) => u.id === c.userId);
        return `<li><strong>${u ? u.name : "Unknown"}</strong>: ${c.content}</li>`;
      })
      .join("");
    document.querySelector("#comments-block").innerHTML = html;
  });
