async function safeFetch(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Fetch failed for ${url}:`, error.message);
    return null; // graceful fallback
  }
}

// Usage
const userData = await safeFetch("/api/users/1");
if (userData) {
  console.log("User:", userData.name);
} else {
  console.log("Using fallback data");
}
