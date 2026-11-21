const api = {
  async get(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },
  async post(url, data) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },
  async delete(url) {
    const res = await fetch(url, { method: "DELETE" });
    return res.ok;
  }
};

// Usage
api.get("/api/posts").then(posts => console.log(posts));
api.post("/api/posts", { title: "New" }).then(post => console.log(post));
api.delete("/api/posts/1").then(ok => console.log("Deleted:", ok));
