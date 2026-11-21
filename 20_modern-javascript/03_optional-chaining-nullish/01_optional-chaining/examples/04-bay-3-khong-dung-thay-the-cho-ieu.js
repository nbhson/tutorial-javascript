// ❌ Không nên
if (user?.isAdmin && user.age > 18) { ... }
// ✅ Đúng: dùng && riêng biệt
if (user?.isAdmin === true && user?.age > 18) { ... }
