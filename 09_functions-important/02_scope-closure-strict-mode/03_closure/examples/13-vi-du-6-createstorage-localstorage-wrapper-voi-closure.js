function createStorage(prefix) {
  return {
    set(key, value) {
      localStorage.setItem(`${prefix}_${key}`, JSON.stringify(value));
    },
    get(key) {
      const val = localStorage.getItem(`${prefix}_${key}`);
      return val ? JSON.parse(val) : null;
    },
    remove(key) {
      localStorage.removeItem(`${prefix}_${key}`);
    },
    clear() {
      // Xóa tất cả keys với prefix này
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.startsWith(`${prefix}_`)) {
          localStorage.removeItem(key);
        }
      }
    }
  };
}
const userStorage = createStorage("user");
userStorage.set("profile", { name: "Sơn", age: 18 });
console.log(userStorage.get("profile")); // { name: "Sơn", age: 18 }
// prefix = "user" được closure giữ — không cần truyền mỗi lần gọi
