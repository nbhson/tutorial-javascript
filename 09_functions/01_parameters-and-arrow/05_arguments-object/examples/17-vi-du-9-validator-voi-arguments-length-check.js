function validateRequired(...args) {
  const missing = [];
  args.forEach((arg, i) => {
    if (arg === undefined || arg === null) {
      missing.push(`argument ${i + 1}`);
    }
  });
  if (missing.length > 0) {
    throw new Error(`Missing required: ${missing.join(", ")}`);
  }
  return true;
}

validateRequired(1, "hello", true);  // true
validateRequired(1, null);           // throws Error: Missing required: argument 2
