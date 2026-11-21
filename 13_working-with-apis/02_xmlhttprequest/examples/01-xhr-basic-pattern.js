const xhr = new XMLHttpRequest();

// 1. Configure
xhr.open(method, url, async=true);  // method: GET/POST/PUT/DELETE
                                     // async: true (default) hoặc false

// 2. Set headers (phải sau open, trước send)
xhr.setRequestHeader("Content-Type", "application/json");
xhr.setRequestHeader("Authorization", "Bearer token");

// 3. Setup handlers
xhr.onload = function() {
  // chạy khi response nhận ĐỦ (dù status 200 hay 404)
  console.log("Status:", xhr.status);
  console.log("Response:", xhr.responseText);
};

xhr.onerror = function() {
  // chỉ chạy khi NETWORK error
  console.error("Network error");
};

xhr.onprogress = function(event) {
  // tiến trình download
  if (event.lengthComputable) {
    const percent = (event.loaded / event.total) * 100;
    console.log(`Downloaded ${percent.toFixed(1)}%`);
  }
};

xhr.upload.onprogress = function(event) {
  // tiến trình upload
  if (event.lengthComputable) {
    const percent = (event.loaded / event.total) * 100;
    console.log(`Uploaded ${percent.toFixed(1)}%`);
  }
};

xhr.ontimeout = function() {
  console.error("Request timed out");
};

// 4. Send
xhr.timeout = 5000; // ms
xhr.send(body); // body: string, FormData, ArrayBuffer, null
