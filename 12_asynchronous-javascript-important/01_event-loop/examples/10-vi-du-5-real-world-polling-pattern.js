async function poll(url, intervalMs) {
  while (true) {
    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log("Data:", data);
    } catch (err) {
      console.error("Poll error:", err);
    }
    // chờ interval trước khi poll lần nữa
    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }
}
// poll("/api/status", 5000); // polling mỗi 5 giây
