const xhr = new XMLHttpRequest();
xhr.open("POST", "https://jsonplaceholder.typicode.com/posts");
xhr.setRequestHeader("Content-Type", "application/json");
xhr.onload = function() {
  if (xhr.status >= 200 && xhr.status < 300) {
    const newPost = JSON.parse(xhr.responseText);
    console.log("Created:", newPost.id);
  }
};
xhr.onerror = () => console.error("Error");
xhr.send(JSON.stringify({
  title: "Foo",
  body: "bar",
  userId: 1
}));
