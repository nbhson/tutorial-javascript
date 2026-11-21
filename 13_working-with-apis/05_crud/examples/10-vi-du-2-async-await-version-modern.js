const API = "http://localhost:3000/courses";

async function getCourses() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function addCourse(course) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(course)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function deleteCourse(id) {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  return res.ok;
}

async function updateCourse(id, updates) {
  const res = await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Usage
async function init() {
  let courses = await getCourses();
  render(courses);
  
  document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const desc = e.target.description.value;
    const newCourse = await addCourse({ name, description: desc });
    courses.push(newCourse);
    render(courses);
    e.target.reset();
  });
}
init();
