async function loadDashboard() {
  const endpoints = {
    users: "/api/users",
    posts: "/api/posts",
    stats: "/api/stats"
  };
  
  // Parallel load
  const results = await Promise.all(
    Object.entries(endpoints).map(async ([key, url]) => {
      const res = await fetch(url);
      return { key, data: await res.json() };
    })
  );
  
  // Transform to object
  const dashboard = results.reduce((acc, { key, data }) => {
    acc[key] = data;
    return acc;
  }, {});
  
  return dashboard;
}
