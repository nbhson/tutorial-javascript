const user = { profile: { name: "A" } };

// Safe nested access
console.log(user?.profile?.name);     // "A"
console.log(user?.address?.city);     // undefined (không lỗi)
console.log(user?.nonExistent);       // undefined

// Optional function call
const obj = { maybeFn: null };
obj.maybeFn?.(); // không lỗi, trả undefined

// Safe array access
const arr = [1, 2, 3];
console.log(arr?.[5]);   // undefined (không lỗi index out of range)
console.log(arr?.length); // 3

// Kết hợp với ??
const userName = user?.name ?? "Guest";
const theme = settings?.ui?.theme ?? "light";

// Optional chaining trong condition
if (user?.permissions?.includes("admin")) {
  showAdminPanel();
}
