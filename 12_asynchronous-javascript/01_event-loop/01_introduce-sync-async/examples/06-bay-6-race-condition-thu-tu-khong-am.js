fetch("/api/a").then(data => console.log("A:", data));
fetch("/api/b").then(data => console.log("B:", data));
// Không biết A hay B in trước — phụ thuộc network latency
