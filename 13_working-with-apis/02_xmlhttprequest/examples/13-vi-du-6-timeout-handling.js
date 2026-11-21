const xhr = new XMLHttpRequest();
xhr.open("GET", "https://slow-api.com/data");
xhr.timeout = 3000; // 3 seconds

xhr.ontimeout = () => console.error("Timeout after 3s");
xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log(JSON.parse(xhr.responseText));
  }
};
xhr.onerror = () => console.error("Network error");
xhr.send();
