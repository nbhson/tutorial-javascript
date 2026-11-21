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
  return res.json();
}

async function deleteCourse(id) {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  return res.ok;
}

// Usage
getCourses().then(console.log);
addCourse({ name: "Vue", description: "Progressive framework" });
deleteCourse(1);
