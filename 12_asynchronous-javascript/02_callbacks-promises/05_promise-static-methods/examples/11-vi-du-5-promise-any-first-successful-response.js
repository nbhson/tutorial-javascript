const primary = fetch("/api/data").then(r => r.json());
const backup = fetch("/api/backup").then(r => r.json());

Promise.any([primary, backup])
  .then(data => console.log("Using:", data.source))
  .catch(err => console.error("All sources failed"));
