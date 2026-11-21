// Giả sử lines là generator đọc file từng dòng
function* readLines(fileText) {
  for (const line of fileText.split('\n')) yield line;
}

const errors = readLines(serverLog)
  .filter(line => line.includes('ERROR'))
  .take(100)          // chỉ cần 100 lỗi đầu — không scan tiếp
  .toArray();
