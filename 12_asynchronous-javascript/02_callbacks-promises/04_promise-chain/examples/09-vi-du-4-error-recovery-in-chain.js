fetch("/api/data")
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .catch(err => {
    // recover with fallback data
    console.warn("Primary failed, using fallback:", err.message);
    return { fallback: true, items: [] };
  })
  .then(data => {
    // this runs whether primary or fallback succeeded
    console.log("Data loaded:", data);
  });
