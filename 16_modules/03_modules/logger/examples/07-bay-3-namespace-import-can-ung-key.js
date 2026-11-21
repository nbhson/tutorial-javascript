import * as constant from "./logger/const.js";
console.log(constant.TYPE_ERROR); // ✅ 'error'
console.log(constant.TYPE_LOGG);  // ❌ undefined — tên phải khớp exact
