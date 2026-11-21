async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("metadata", JSON.stringify({ uploadedBy: "user1" }));
  
  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData // không cần set Content-Type — browser tự thêm boundary
  });
  return res.json();
}
