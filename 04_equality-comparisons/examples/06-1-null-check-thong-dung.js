function process(user) {
  if (user == null) {  // đúng cho null VÀ undefined
    throw new Error("User required");
  }
  return user.name;
}
