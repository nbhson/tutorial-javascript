// Bây giờ có thể dùng await ở top-level module
const data = await fetch("/api/data").then(r => r.json());
