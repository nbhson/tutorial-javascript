fetch("/nonexistent")
  .then(res => {
    console.log(res.status); // 404 — nhưng KHÔNG throw!
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  });
