// logger/index.js
export { default } from './logger.js';  // re-export default
// app.js
import newLogger from "./logger/index.js";  // ✅ default
import { newLogger } from "./logger/index.js"; // cũng ✅ nếu index.js có re-export named
