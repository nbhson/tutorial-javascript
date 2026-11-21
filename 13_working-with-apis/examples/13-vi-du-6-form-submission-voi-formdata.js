async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);
  
  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData // tự động set Content-Type với boundary
  });
  return res.json();
}
