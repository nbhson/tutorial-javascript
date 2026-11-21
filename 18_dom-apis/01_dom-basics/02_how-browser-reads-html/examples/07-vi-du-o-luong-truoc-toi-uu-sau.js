// Navigation Timing — xem các mốc thời gian tải trang
window.addEventListener("load", () => {
  const nav = performance.getEntriesByType("navigation")[0];
  console.log("DNS lookup:", nav.domainLookupEnd - nav.domainLookupStart, "ms");
  console.log("TTFB:", nav.responseStart - nav.requestStart, "ms");
  console.log("DOM parse+execute:", nav.domContentLoadedEventEnd - nav.responseStart, "ms");
});

// Resource Timing — tài nguyên nào chậm nhất?
performance.getEntriesByType("resource")
  .sort((a, b) => b.duration - a.duration)
  .slice(0, 5)
  .forEach((r) => console.log(r.name.split("/").pop(), Math.round(r.duration), "ms"));
