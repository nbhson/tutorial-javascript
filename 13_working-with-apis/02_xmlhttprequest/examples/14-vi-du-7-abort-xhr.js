const xhr = new XMLHttpRequest();
xhr.open("GET", "/api/slow-request");

xhr.onload = () => console.log(JSON.parse(xhr.responseText));
xhr.send();

// Abort after 5 seconds
setTimeout(() => {
  xhr.abort();
  console.log("Request aborted");
}, 5000);
