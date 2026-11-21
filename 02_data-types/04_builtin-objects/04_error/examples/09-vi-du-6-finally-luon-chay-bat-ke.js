function readFile(path) {
  let fileHandle;
  try {
    fileHandle = openFile(path);
    return parseContent(fileHandle);
  } catch (error) {
    console.error("Read error:", error.message);
    throw error; // re-throw after logging
  } finally {
    // Luôn chạy — release resource
    if (fileHandle) closeFile(fileHandle);
    console.log("File closed.");
  }
}
