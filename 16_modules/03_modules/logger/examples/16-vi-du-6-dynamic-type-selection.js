// app.js — chọn type dựa trên điều kiện
import newLogger from "./logger/index.js";
import * as constant from "./logger/const.js";

function logWithSeverity(msg, severity) {
  const typeMap = {
    low: constant.TYPE_LOG,
    medium: constant.TYPE_WARN,
    high: constant.TYPE_ERROR
  };
  newLogger(msg, typeMap[severity] || constant.TYPE_LOG);
}

logWithSeverity("System ready", "low");       // console.log
logWithSeverity("Disk space low", "medium");  // console.warn
logWithSeverity("Database down", "high");     // console.error
