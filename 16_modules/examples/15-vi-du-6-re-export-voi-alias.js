// logger/index.js
export { default } from './logger.js';           // import mặc định
export { default as newLogger } from './logger.js'; // với alias

// app.js — hai cách import khác nhau từ cùng file
import loggerFunc from './logger/index.js';
import { newLogger } from './logger/index.js';
