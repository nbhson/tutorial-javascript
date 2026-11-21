function createLogger(prefix) {
  return function(level, message) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${prefix}] [${level}] ${message}`);
  };
}

const info = createLogger("APP");
info.apply(null, ["INFO", "Server started"]);
// [2024-01-01T00:00:00.000Z] [APP] [INFO] Server started
