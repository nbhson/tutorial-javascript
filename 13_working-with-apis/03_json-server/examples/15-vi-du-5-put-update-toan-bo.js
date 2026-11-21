fetch("http://localhost:3000/courses/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 1,
    name: "HTML nâng cao",
    description: "Advanced HTML",
    level: "advanced"
  })
})
  .then(res => res.json())
  .then(updated => console.log(updated));
