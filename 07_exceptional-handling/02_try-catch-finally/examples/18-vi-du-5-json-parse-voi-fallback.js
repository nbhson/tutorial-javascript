function parseConfig(raw) {
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Invalid JSON, using defaults");
    return { version: "1.0", debug: false };
  } finally {
    console.log("Config parsed (or defaulted)"); // luôn chạy
  }
}
console.log(parseConfig("{ bad json }"));
// "Invalid JSON, using defaults"
// "Config parsed (or defaulted)"
// { version: "1.0", debug: false }
