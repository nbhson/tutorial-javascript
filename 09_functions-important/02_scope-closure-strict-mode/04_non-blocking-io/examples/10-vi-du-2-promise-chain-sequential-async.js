console.log("1. start");

fetch("/api/users")
  .then(response => {
    console.log("2. response received");
    return response.json();
  })
  .then(users => {
    console.log("3. users:", users.length);
    return fetch(`/api/posts?userId=${users[0].id}`);
  })
  .then(response => response.json())
  .then(posts => {
    console.log("4. posts:", posts.length);
  })
  .catch(err => console.error("Error:", err));

console.log("5. fire and forget — không chặn");
// Kết quả: 1 → 5 → 2 → 3 → 4 (hoặc 5 → 2 → 3 → 4 tùy timing)
