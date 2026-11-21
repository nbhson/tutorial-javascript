// Filter
fetch("http://localhost:3000/courses?level=beginner")
  .then(res => res.json())
  .then(courses => console.log(courses));

// Sort
fetch("http://localhost:3000/courses?_sort=name&_order=asc")
  .then(res => res.json())
  .then(courses => console.log(courses));

// Paginate
fetch("http://localhost:3000/courses?_page=1&_limit=2")
  .then(res => res.json())
  .then(courses => console.log(courses));
