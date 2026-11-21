// logger/index.js
export { default } from './logger.js';           // cách 1: re-export default
export { default as newLogger } from './logger.js'; // cách 2: re-export có alias

// hai export đều khả dụng từ consumer
import loggerFunc from './logger/index.js';  // nhận default
import { newLogger } from './logger/index.js'; // nhận named alias
