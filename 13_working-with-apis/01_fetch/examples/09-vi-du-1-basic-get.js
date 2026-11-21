const postApi = "https://jsonplaceholder.typicode.com/posts";

fetch(postApi)
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then((posts) => console.log("posts:", posts.length))   // 100
  .catch((err) => console.error(err));
