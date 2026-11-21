// logger/index.js có: export { default } from './logger.js'
// app.js — đúng:
import newLogger from "./logger/index.js";
// app.js — cũng đúng (vì index.js còn re-export named alias):
import { newLogger } from "./logger/index.js";
// Hai cách này cho cùng một hàm nhưng tên import khác nhau
