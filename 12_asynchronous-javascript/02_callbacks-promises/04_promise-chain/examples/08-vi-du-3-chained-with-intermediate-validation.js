function validateAndProcess(data) {
  if (!data || data.length === 0) {
    throw new Error("Empty data");
  }
  return data.filter(item => item.active);
}

fetch("/api/items")
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .then(validateAndProcess)
  .then(items => {
    console.log(`Found ${items.length} active items`);
    return items.map(item => item.id);
  })
  .then(ids => console.log("IDs:", ids))
  .catch(err => console.error("Error:", err.message));
