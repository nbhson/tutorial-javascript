// Nếu môi trường là CommonJS:
const logger = require('./logger/index.js'); // ❌ TypeError: require is not defined
// Fix: chuyển project sang ESM hoặc dùng createRequire
