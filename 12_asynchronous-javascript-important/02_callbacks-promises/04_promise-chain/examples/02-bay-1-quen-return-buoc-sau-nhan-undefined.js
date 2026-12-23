fetch("/api")
  .then(res => res.json())     // ✅ return promise
  .then(data => console.log(data)) // ❌ không return → undefined xuống bước sau
  .then(result => result.items)  // result = undefined → TypeError
