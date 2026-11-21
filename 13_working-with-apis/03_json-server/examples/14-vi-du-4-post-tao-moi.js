fetch("http://localhost:3000/courses", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "React",
    description: "Frontend library",
    level: "intermediate"
  })
})
  .then(res => res.json())
  .then(newCourse => console.log("Created:", newCourse));
// Created: { id: 4, name: "React", ... }
