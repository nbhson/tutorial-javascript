const xhr = new XMLHttpRequest();
xhr.open("GET", url);
xhr.onload = function() {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log(xhr.responseText);
  } else {
    console.error("Error", xhr.status);
  }
};
xhr.onerror = () => console.error("Network error");
xhr.send();
// Dài dòng so với fetch
