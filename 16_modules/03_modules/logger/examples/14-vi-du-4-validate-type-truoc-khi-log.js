// logger/logger.js — thêm validation
import { TYPE_LOG } from './const.js';

const validTypes = ['log', 'warn', 'error', 'info'];

export default function loggerFunction(log, type = TYPE_LOG) {
  if (!validTypes.includes(type)) {
    console.error(`[Logger] Invalid type: ${type}. Using 'log' instead.`);
    type = TYPE_LOG;
  }
  console[type](log);
}
