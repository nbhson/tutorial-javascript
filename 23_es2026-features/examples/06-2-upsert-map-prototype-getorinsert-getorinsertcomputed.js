// ES2026: getOrInsert — neu chua co key, chen defaultValue va tra ve
const list = groups.getOrInsert(key, []);
list.push(item); // list chính là giá trị trong Map — không cần set lại

// getOrInsertComputed — giá trị mặc định được tính từ key (lazy)
const cache = new Map();
const conn = cache.getOrInsertComputed(dbUrl, url => createConnection(url));
// callback CHỈ chạy khi key chưa tồn tại
