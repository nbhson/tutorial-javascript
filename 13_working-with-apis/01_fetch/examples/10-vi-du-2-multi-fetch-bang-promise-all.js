const postApi = "https://jsonplaceholder.typicode.com/posts";
const todoApi = "https://jsonplaceholder.typicode.com/todos";

Promise.all([
  fetch(postApi).then((res) => res.json()),
  fetch(todoApi).then((res) => res.json())
])
  .then(([posts, todos]) => {
    console.log("Posts:", posts.length);    // 100
    console.log("Todos:", todos.length);    // 200
    console.log("Total:", posts.concat(todos).length); // 300
  })
  .catch((err) => console.error(err));
