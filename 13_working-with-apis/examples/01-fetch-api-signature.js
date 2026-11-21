fetch(url, {
  method: "GET",           // GET, POST, PUT, PATCH, DELETE
  headers: {               // custom headers
    "Content-Type": "application/json",
    "Authorization": "Bearer token"
  },
  body: JSON.stringify(data), // POST/PUT body (string)
  credentials: "include",    // send cookies cross-origin
  mode: "cors",             // cors, no-cors, same-origin
  cache: "default"          // default, no-store, reload, force-cache
})
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();      // hoặc .text(), .blob(), .formData()
  })
  .then(data => ...)
  .catch(err => console.error(err));
