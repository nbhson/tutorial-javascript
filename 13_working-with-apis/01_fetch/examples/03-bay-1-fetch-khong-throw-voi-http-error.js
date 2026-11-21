fetch("/api/missing")
  .then(res => {
    console.log(res.status); // 404 — nhưng promise vẫn resolved!
    // Phải tự check:
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .catch(err => console.error(err)); // chỉ bắt network error
