function createError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}
throw createError(400, "Invalid input");
