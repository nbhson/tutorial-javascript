function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then(response => {
        if (!response.ok) reject(new Error(`HTTP ${response.status}`));
        return response.json();
      })
      .then(resolve)
      .catch(reject);
  });
}
