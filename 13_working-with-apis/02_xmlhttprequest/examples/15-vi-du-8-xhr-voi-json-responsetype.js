const xhr = new XMLHttpRequest();
xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/1");
xhr.responseType = "json"; // parse automatic

xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log("Title:", xhr.response.title); // direct object, no JSON.parse needed
  }
};
xhr.send();
