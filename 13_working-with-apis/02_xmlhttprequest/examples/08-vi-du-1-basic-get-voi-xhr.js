const xhr = new XMLHttpRequest();
xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/1");
xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    const post = JSON.parse(xhr.responseText);
    console.log("Title:", post.title);
  } else {
    console.error("HTTP error:", xhr.status);
  }
};
xhr.onerror = () => console.error("Network error");
xhr.send();
