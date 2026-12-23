// Mock data
const users = [
  { id: 1, name: "Kien Nguyen" },
  { id: 2, name: "Mai Tran" }
];

const comments = [
  { id: 1, userId: 1, content: "Anh Son chua ra video" },
  { id: 2, userId: 2, content: "Hoan toan dong y" },
  { id: 3, userId: 1, content: "Video hay lam" }
];

function getComments() {
  return Promise.resolve(comments);
}

function getUsersByIds(userIds) {
  const filtered = users.filter(u => userIds.includes(u.id));
  return Promise.resolve(filtered);
}

// Chain
getComments()
  .then((comments) => {
    const userIds = comments.map((c) => c.userId);
    return getUsersByIds(userIds).then((users) => ({ users, comments }));
  })
  .then(({ users, comments }) => {
    const html = users
      .map((u) => {
        const c = comments.find((c) => c.userId === u.id);
        return `<li><strong>${u.name}</strong>: ${c ? c.content : "No comment"}</li>`;
      })
      .join("");
    document.querySelector("#comments-block").innerHTML = html;
  })
  .catch((err) => console.error("Failed:", err));
