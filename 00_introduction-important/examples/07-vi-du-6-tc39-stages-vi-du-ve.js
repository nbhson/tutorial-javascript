// Optional chaining (?.) — đạt Stage 4 (ES2020)
// Trước đây phải viết dài dòng:
const city = user && user.address && user.address.city;

// Ngày nay:
const cityModern = user?.address?.city;
// Tương đương với việc kiểm tra từng level, tránh ReferenceError nếu null/undefined
