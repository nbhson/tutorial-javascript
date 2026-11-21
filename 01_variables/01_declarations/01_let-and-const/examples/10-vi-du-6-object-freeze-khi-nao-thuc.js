const config = { host: "localhost", port: 3000 };

// const chỉ khóa tham chiếu — nội dung vẫn mutate được
config.host = "production";  // ✅ vẫn đổi được

// Object.freeze — shallow freeze, khóa toàn bộ thuộc tính
const frozenConfig = Object.freeze({ host: "localhost", port: 3000 });
frozenConfig.host = "production";  // ❌ silently fails (hoặc TypeError in strict mode)
console.log(frozenConfig.host);    // "localhost" — không đổi

// Lưu ý: freeze chỉ shallow — nested object vẫn mutate được
const deep = Object.freeze({ user: { name: "Sơn" } });
deep.user.name = "Nam";            // ✅ vẫn mutate được nested object!
// Cần deep freeze hoặc immutable library (Immer, Immutable.js)
