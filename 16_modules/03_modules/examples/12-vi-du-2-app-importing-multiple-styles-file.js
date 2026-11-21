// Named import
import { func_1 } from "./logger/function.js";

// Namespace import
import * as constant from "./logger/const.js";

// Default import
import newLogger from "./logger/index.js";

// Usage
newLogger("Sơn Nguyên", constant.TYPE_ERROR); // console.error
func_1("New message");                       // console.warn
