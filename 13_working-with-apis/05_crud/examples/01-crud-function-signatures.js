// READ — GET all
function getCourses(callback) {
  fetch(coursesAPI)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(callback);
}

// CREATE — POST new
function addCourses(data, callback) {
  fetch(coursesAPI, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(callback);
}

// UPDATE — PUT full / PATCH partial (xem "Ví dụ 4: Update (PUT)" bên dưới)
function updateCourse(id, data) {
  return fetch(`${coursesAPI}/${id}`, {
    method: "PUT",        // hoặc "PATCH" cho partial
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

// DELETE — DELETE by id
function deleteCourse(id) {
  return fetch(`${coursesAPI}/${id}`, {
    method: "DELETE"
  });
}
