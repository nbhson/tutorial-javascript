// Trích giờ/phút/giây từ định dạng HH:MM:SS
const timeStr = "14:30:05";
const m = timeStr.match(/(\d{2}):(\d{2}):(\d{2})/);
if (m) {
  console.log(m[0]);       // "14:30:05" — toàn bộ match
  console.log(m[1]);       // "14"   — group 1
  console.log(m[2]);       // "30"   — group 2
  console.log(m[3]);       // "05"   — group 3
}

// replace với backreference
const dateUS = "01/15/2024";
const dateVN = dateUS.replace(/(\d{2})\/(\d{2})\/(\d{4})/, "$3-$2-$1");
console.log(dateVN);        // "2024-15-01"

// Named capture groups (ES2018)
const logLine = "[2024-01-15 14:30] INFO: server started";
const logRe = /\[(?<date>\d{4}-\d{2}-\d{2}) (?<time>\d{2}:\d{2})\] (?<level>\w+): (?<msg>.+)/;
const parts = logLine.match(logRe);
console.log(parts.groups.date);   // "2024-01-15"
console.log(parts.groups.level);  // "INFO"
