// logger/logger.js — export default là function, named là config
import { TYPE_LOG } from './const.js';

export default function loggerFunction(log, type = TYPE_LOG) {
  console[type](log);
}

export const LOG_CONFIG = {
  enabled: true,
  timestamp: true,
  maxMessages: 1000
};

// logger/index.js — barrel cả default và named
export { default, LOG_CONFIG } from './logger.js';
