// index.js — barrel file
export { default as logger } from './logger.js';
export { func_1, func_2, func_3 } from './function.js';
export { TYPE_LOG, TYPE_WARN, TYPE_ERROR } from './const.js';

// Consumer
import { logger, func_1, TYPE_ERROR } from './logger/index.js';
