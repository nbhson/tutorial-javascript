isLoading = true;
fetch("/api/data")
  .then(res => res.json())
  .catch(err => console.error(err))
  .finally(() => {
    isLoading = false; // luôn chạy, dù success hay error
  });
