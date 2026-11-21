// So sánh ?? vs ||
const count = 0;
console.log(count || 10);   // 10  <-- Sai! 0 là hợp lệ
console.log(count ?? 10);   // 0   <-- Đúng! giữ nguyên 0

const name = "";
console.log(name || "Guest");  // "Guest"
console.log(name ?? "Guest");  // ""  (empty string là hợp lệ)

// Form input default
const age = parseInt(input.value) ?? 0;
const limit = config.limit ?? 100; // giữ 0 nếu config.limit = 0

// Kết hợp với optional chaining
const city = user?.address?.city ?? "Chưa cập nhật";
const theme = settings?.ui?.theme ?? "light";

// Ứng dụng thực tế: API response handling
const response = await fetch("/api/user");
const data = await response.json();
const displayName = data?.user?.display_name ?? data?.user?.name ?? "Anonymous";
