async function loadData() {
  console.log("Loading...");
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json();
  console.log("Title:", data.title);
  console.log("Done");
}
loadData();
// Loading... → (wait) → Title: ... → Done
// Code trông giống sync nhưng thực tế vẫn async
