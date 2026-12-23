function parseConfig(raw) {
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Invalid JSON, using default config");
    return { version: "1.0", debug: false }; // default values
  }
}
