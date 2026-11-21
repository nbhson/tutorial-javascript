function xhrRequest(method, url, data = null) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.setRequestHeader("Content-Type", "application/json");
    
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(new Error(`HTTP ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("Network error"));
    xhr.ontimeout = () => reject(new Error("Timeout"));
    
    xhr.timeout = 5000;
    xhr.send(data ? JSON.stringify(data) : null);
  });
}

// Sử dụng như fetch
xhrRequest("GET", "https://jsonplaceholder.typicode.com/posts/1")
  .then(post => console.log(post.title))
  .catch(err => console.error(err));
