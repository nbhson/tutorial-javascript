function safeParse(jsonStr, fallback = null) {
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    if (e instanceof SyntaxError) {
      console.warn("Invalid JSON:", e.message);
    }
    return fallback;
  }
}

safeParse('{"valid": true}');       // { valid: true }
safeParse("{invalid}");             // null (fallback), logs warning
safeParse('not json at all');       // null (fallback), logs warning
