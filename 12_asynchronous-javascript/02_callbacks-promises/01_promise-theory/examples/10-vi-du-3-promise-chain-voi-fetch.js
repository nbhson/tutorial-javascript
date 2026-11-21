fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();   // trả về promise → nối tiếp .then
  })
  .then((data) => console.log(data.title))
  .catch((error) => console.error(`Could not get post: ${error}`));
