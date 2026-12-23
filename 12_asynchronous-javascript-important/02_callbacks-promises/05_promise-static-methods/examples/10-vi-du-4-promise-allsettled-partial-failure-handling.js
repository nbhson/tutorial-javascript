const endpoints = ["/api/users", "/api/posts", "/api/comments"];

Promise.allSettled(endpoints.map(url => fetch(url).then(r => r.json())))
  .then(results => {
    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        console.log(`✅ ${endpoints[i]}: ${result.value.length} items`);
      } else {
        console.log(`❌ ${endpoints[i]}: ${result.reason.message}`);
      }
    });
  });
