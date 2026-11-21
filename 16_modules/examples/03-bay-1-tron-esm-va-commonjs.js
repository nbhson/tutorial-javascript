// Trong file ESM (package.json có "type": "module")
const mod = require('./mod.js'); // ❌ TypeError: require is not defined
// Fix: dùng import, hoặc createRequire
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
