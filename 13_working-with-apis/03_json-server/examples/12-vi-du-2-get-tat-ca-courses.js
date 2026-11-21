var courseAPI = "http://localhost:3000/courses";

fetch(courseAPI)
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then((courses) => console.log(courses))
  .catch((err) => console.error(err));
