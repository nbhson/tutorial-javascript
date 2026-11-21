// Import nhiều kiểu cùng lúc
import { func_1 } from "./logger/function.js";         // named import
import * as constant from "./logger/const.js";         // namespace import
import newLogger from "./logger/index.js";             // default import

// Sử dụng
newLogger("Sơn Nguyên", constant.TYPE_ERROR);  // console.error("Sơn Nguyên")
func_1("New message");                          // console.warn("func 1: New message")
console.log(constant.TYPE_LOG);                 // "log"
