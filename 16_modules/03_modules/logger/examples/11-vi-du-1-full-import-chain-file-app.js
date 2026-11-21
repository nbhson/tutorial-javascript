// Named import từ function.js
import { func_1 } from "./logger/function.js";

// Namespace import từ const.js
import * as constant from "./logger/const.js";

// Default import từ barrel file
import newLogger from "./logger/index.js";

// Sử dụng
newLogger("Sơn Nguyên", constant.TYPE_ERROR); // console.error("Sơn Nguyên")
func_1("New message");                        // console.warn("func 1: New message")
