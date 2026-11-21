fetch("http://localhost:3000/courses/1")
  .then(res => res.json())
  .then(course => console.log(course.name)); // "HTML"
