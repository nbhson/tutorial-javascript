const urls = ["/api/a", "/api/b", "/api/c"];

Promise.all(urls.map(url => 
  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
))
.then(results => console.log("All results:", results))
.catch(err => console.error("One or more failed:", err));
