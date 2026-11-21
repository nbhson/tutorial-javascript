fetch("/nonexistent")
  .then(res => {
    console.log(res.status); // 404 — nhưng không throw!
    return res.json();
  })
  .catch(err => console.error(err)); // KHÔNG chạy với 404
