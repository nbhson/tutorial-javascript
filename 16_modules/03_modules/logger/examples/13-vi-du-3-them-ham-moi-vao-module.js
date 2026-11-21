// function.js — thêm func_4
export function func_4(msg) {
  console.info('func 4:', msg);  // console.info thay vì warn
}

// app.js — import thêm
import { func_4 } from "./logger/function.js";
func_4("Info message");
