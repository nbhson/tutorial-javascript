// Doc file theo dong ma khong phai load ca file vao bo nho
async function* lines(file) {
  const reader = file.stream().getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split('\n');
    buffer = parts.pop();
    for (const line of parts) yield line;
  }
  if (buffer) yield buffer;
}

// Dem so loi trong log 10GB — bo nho chi giu 1 dong tai mot thoi diem
const errorCount = (await Array.fromAsync(lines(logFile)))
  .filter(l => l.includes('ERROR')).length;
