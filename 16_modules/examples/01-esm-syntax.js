// Named exports — nhiều cái trong một file
// const.js
export const TYPE_LOG = 'log';
export const TYPE_WARN = 'warn';
export const TYPE_ERROR = 'error';

// Default export — một cái chính mỗi file
// logger.js
import { TYPE_LOG } from './const.js';
export default function logger(log, type = TYPE_LOG) {
  console[type](log);
}

// Import trong file khác
// app.js
import newLogger from './logger/index.js';          // default import
import { func_1 } from './logger/function.js';       // named import
import * as constant from './logger/const.js';       // namespace import
