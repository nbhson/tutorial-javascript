const config = { host: "localhost", port: 3000 };

// ✅ Sửa property được
config.host = "production";
config.timeout = 5000;       // thêm property mới
console.log(config);          // { host: 'production', port: 3000, timeout: 5000 }

// ❌ Không gán lại được reference
// config = { host: "staging" }; // TypeError

// Object.freeze — shallow freeze
const frozenConfig = Object.freeze({ host: "localhost", port: 3000 });
frozenConfig.host = "production"; // silently fails
console.log(frozenConfig.host);   // "localhost"
