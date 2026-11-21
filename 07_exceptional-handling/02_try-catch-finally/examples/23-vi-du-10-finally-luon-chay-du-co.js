function processWithCleanup(data) {
  let resource;
  try {
    resource = acquireResource();
    if (!data) return null; // return sớm trong try
    return transform(resource, data);
  } catch (e) {
    console.error("Error:", e.message);
    return null;
  } finally {
    if (resource) releaseResource(resource); // vẫn chạy dù return sớm
  }
}
