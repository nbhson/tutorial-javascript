async function crudApp() {
  const listEl = document.getElementById("list-course");
  const formEl = document.getElementById("course-form");
  
  async function load() {
    listEl.innerHTML = "<li>Loading...</li>";
    try {
      const res = await fetch("http://localhost:3000/courses");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const courses = await res.json();
      render(courses);
    } catch (err) {
      listEl.innerHTML = `<li class="error">Error: ${err.message}</li>`;
    }
  }
  
  function render(courses) {
    if (courses.length === 0) {
      listEl.innerHTML = "<li>Chưa có khóa học nào</li>";
      return;
    }
    listEl.innerHTML = courses.map(c => `
      <li>
        <strong>${c.name}</strong> - ${c.description}
        <button class="delete" data-id="${c.id}">Xóa</button>
      </li>
    `).join("");
    
    listEl.querySelectorAll(".delete").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        try {
          const res = await fetch(`http://localhost:3000/courses/${id}`, {
            method: "DELETE"
          });
          if (res.ok) btn.closest("li").remove();
        } catch (err) {
          alert("Delete failed: " + err.message);
        }
      });
    });
  }
  
  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const desc = e.target.description.value;
    
    try {
      const res = await fetch("http://localhost:3000/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description: desc })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const newCourse = await res.json();
      render([...courses, newCourse]);
      e.target.reset();
    } catch (err) {
      alert("Add failed: " + err.message);
    }
  });
  
  await load();
}
crudApp();
