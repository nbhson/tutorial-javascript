const c = comments.find((c) => c.userId === u.id);
// Nếu c = undefined → c.content → TypeError
// Fix: thêm null check
if (!c) return null;
