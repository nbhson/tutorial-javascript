async function uploadFiles(files) {
  const uploads = files.map(file => {
    return fetch("/api/upload", {
      method: "POST",
      body: file
    }).then(res => res.json());
  });
  
  const results = await Promise.all(uploads);
  return results; // array of upload results, same order as files
}
