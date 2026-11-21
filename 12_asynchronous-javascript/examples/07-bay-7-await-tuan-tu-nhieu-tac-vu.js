// Chậm: chờ từng cái
const a = await fetch("/a");
const b = await fetch("/b");

// Nhanh: chạy song song
const [a, b] = await Promise.all([fetch("/a"), fetch("/b")]);
