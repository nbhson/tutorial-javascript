// UPDATE — PUT ghi đè toàn bộ resource (PATCH chỉ ghi đè field gửi lên)
async function updateCourse(id, data) {
  const res = await fetch(`http://localhost:3000/courses/${id}`, {
    method: "PUT",           // hoặc "PATCH" cho partial update
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Nút Sửa hiển thị trong mỗi <li>
function renderEditButton(course) {
  return `<button class="edit" data-id="${course.id}">Sửa</button>`;
}

// Wire-up: bấm Sửa → điền data hiện tại vào form → submit chạy PUT thay vì POST
const form = document.getElementById("course-form");

document.getElementById("list-course").addEventListener("click", (e) => {
  if (!e.target.classList.contains("edit")) return;
  const li = e.target.closest("li");
  const id = e.target.dataset.id;
  // điền giá trị hiện tại vào form để user sửa
  form.querySelector('input[name="name"]').value = li.querySelector("strong").textContent;
  form.querySelector('input[name="description"]').value =
    li.textContent.replace(li.querySelector("strong").textContent, "").trim();
  form.dataset.editingId = id; // đánh dấu form đang ở chế độ edit
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    name: form.querySelector('input[name="name"]').value,
    description: form.querySelector('input[name="description"]').value,
  };
  if (form.dataset.editingId) {
    await updateCourse(form.dataset.editingId, data); // PUT
    delete form.dataset.editingId;                    // trở lại chế độ thêm mới
  } else {
    await addCourse(data); // POST như ví dụ 1
  }
  render(await getCourses()); // re-render sau mutation
  form.reset();
});
