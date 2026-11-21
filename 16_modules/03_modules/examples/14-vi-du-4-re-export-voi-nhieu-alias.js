// logger/index.js
export { default } from './logger.js';              // export mặc định
export { default as newLogger } from './logger.js'; // export có alias

// app.js — 2 cách import khác nhau từ cùng 1 file
import loggerFunc from "./logger/index.js";    // nhận default
import { newLogger } from "./logger/index.js";  // nhận named alias
