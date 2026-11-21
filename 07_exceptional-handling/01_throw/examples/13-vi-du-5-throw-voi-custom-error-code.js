function createUser(data) {
  if (!data.name) throw Object.assign(new Error("Name is required"), { code: "ERR_NAME_MISSING" });
  if (!data.email) throw Object.assign(new Error("Email is required"), { code: "ERR_EMAIL_MISSING" });
  return { ...data, id: Date.now() };
}

try {
  createUser({ email: "a@b.com" });
} catch (e) {
  console.log(e.code); // "ERR_NAME_MISSING"
  console.log(e.message); // "Name is required"
}
