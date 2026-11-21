// logger/const.js
export const TYPE_LOG = 'log';
export const TYPE_WARN = 'warn';
export const TYPE_ERROR = 'error';

// logger/function.js
export function func_1(msg) {
  console.warn('func 1:', msg);
}
export function func_2(msg) {
  console.warn('func 2:', msg);
}
export function func_3(msg) {
  console.warn('func 3:', msg);
}

// logger/logger.js
import { TYPE_LOG } from './const.js';
export default function loggerFunction(log, type = TYPE_LOG) {
  console[type](log);
}

// logger/index.js — barrel file
export { default } from './logger.js';
export { default as newLogger } from './logger.js';
