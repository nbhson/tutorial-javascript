(async function() {
  const data = await fetch("/api/data").then(r => r.json());
  console.log(data);
})();
