const xhr = new XMLHttpRequest();
xhr.open("GET", "/large-file.zip");

xhr.onprogress = (event) => {
  if (event.lengthComputable) {
    const percent = (event.loaded / event.total) * 100;
    console.log(`Downloaded: ${percent.toFixed(1)}% (${event.loaded}/${event.total})`);
  }
};

xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log("Download complete");
  }
};

xhr.onerror = () => console.error("Download failed");
xhr.send();
