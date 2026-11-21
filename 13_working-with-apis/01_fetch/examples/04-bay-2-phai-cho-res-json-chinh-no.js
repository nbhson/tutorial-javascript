fetch("/api/data")
  .then(res => res.json())  // ✅ đúng — await promise
  .then(data => console.log(data));

// ❌ Sai:
fetch("/api/data")
  .then(res => {
    const data = res.json(); // data là Promise, chưa resolve!
    console.log(data); // Promise { <pending> }
  });
