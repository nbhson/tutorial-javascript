// || default value
const port = process.env.PORT || 3000;
const name = userInput || "Anonymous";

// && conditional render (React pattern)
const UserDashboard = ({ isAdmin }) => (
  <div>
    {isAdmin && <AdminPanel />}
    {user && <Welcome name={user.name} />}
  </div>
);

// && guard clause
function processUser(user) {
  if (!user) return null; // tương đương: user && ...
  return user.name.toUpperCase();
}

// Phân biệt || vs ??
const count = 0;
console.log(count || 10);   // 10  <-- Sai: 0 là hợp lệ
console.log(count ?? 10);   // 0   <-- Đúng

// Ứng dụng thực tế: feature detection
const storage = window.localStorage || sessionStorage;
const logger = config.logger || console;
