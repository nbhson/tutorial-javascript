// logger/index.js
export { default } from './logger.js';  // re-export default
export { default as newLogger } from './logger.js';  // re-export with alias

// app.js
import newLogger from './logger/index.js';  // ✅ default
import { newLogger } from './logger/index.js'; // ✅ named alias
import { default } from './logger/index.js';   // ✅ also works but awkward
