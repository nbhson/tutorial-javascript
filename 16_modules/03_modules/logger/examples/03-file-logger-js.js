import { TYPE_LOG } from './const.js';  // import named from file cùng cấp

function loggerFunction(log, type = TYPE_LOG) {
  console[type](log);                    // dynamic method call: console['log'](log)
}
export default loggerFunction;           // default export
