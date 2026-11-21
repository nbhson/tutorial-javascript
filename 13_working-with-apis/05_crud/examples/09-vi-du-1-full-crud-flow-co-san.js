var coursesAPI = "http://localhost:3000/courses";

// READ
function getCourses(callback) {
  fetch(coursesAPI)
    .then((res) => res.json())
    .then(callback);
}

// CREATE
function addCourses(data, callback) {
  fetch(coursesAPI, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .then(callback);
}

// DELETE
function deleteCourse(id) {
  fetch(coursesAPI + "/" + id, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  }).then(() => console.log("deleted", id));
}

// Start
function start() {
  getCourses(renderCourses);
  
  document.getElementById("course-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.querySelector('input[name="name"]').value;
    const description = document.querySelector('input[name="description"]').value;
    
    addCourses({ name, description }, function(newCourse) {
      renderCourses([...courses, newCourse]);
      e.target.reset();
    });
  });
}

function renderCourses(courses) {
  const list = document.getElementById("list-course");
  list.innerHTML = courses.map(c => `
    <li>
      <strong>${c.name}</strong> - ${c.description}
      <button class="delete" data-id="${c.id}">Xóa</button>
    </li>
  `).join("");
  
  list.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete")) {
      const id = e.target.dataset.id;
      deleteCourse(id);
      e.target.closest("li").remove();
    }
  });
}

start();
