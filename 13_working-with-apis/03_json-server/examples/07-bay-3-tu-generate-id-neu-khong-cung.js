// POST không cần truyền id — server tự tạo
fetch("http://localhost:3000/courses", {
  method: "POST",
  body: JSON.stringify({ name: "React", description: "Advanced" })
  // id sẽ tự sinh: 4, 5, 6...
});
