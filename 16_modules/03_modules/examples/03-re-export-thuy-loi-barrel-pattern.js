// Forward export — chuyển tiếp từ module khác
export { default } from './logger.js';
export { default as newLogger } from './logger.js';
export { PI } from './math.js';

// Barrel file — gom nhiều export thành một điểm
export { loggerFunction } from './logger.js';
export { func_1, func_2 } from './function.js';
export { TYPE_LOG, TYPE_ERROR } from './const.js';
