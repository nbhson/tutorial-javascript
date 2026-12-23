fetch("/api")
  .then(res => res.json())     // ✅ return promise
  .then(data => data.items);   // ✅
  
// ❌ Không return:
fetch("/api")
  .then(res => res.json())
  .then(data => { console.log(data); }) // undefined — không return
