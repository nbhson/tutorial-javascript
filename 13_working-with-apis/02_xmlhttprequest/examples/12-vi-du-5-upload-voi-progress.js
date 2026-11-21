const xhr = new XMLHttpRequest();
xhr.open("POST", "/api/upload");

xhr.upload.onprogress = (event) => {
  if (event.lengthComputable) {
    const percent = (event.loaded / event.total) * 100;
    console.log(`Uploading: ${percent.toFixed(1)}%`);
  }
};

xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log("Upload successful");
  }
};

xhr.send(new FormData(document.getElementById("upload-form")));
