fetch("http://localhost:3000/courses/1", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ description: "đã sửa" })
})
  .then(res => res.json())
  .then(updated => console.log(updated));
// chỉ cập nhật description, các field khác giữ nguyên
