const controller = new AbortController();
const signal = controller.signal;

fetch("/api/slow", { signal })
  .then(res => res.json())
  .catch(err => {
    if (err.name === "AbortError") {
      console.log("Request cancelled");
    }
  });

// Hủy sau 5 giây
setTimeout(() => controller.abort(), 5000);
