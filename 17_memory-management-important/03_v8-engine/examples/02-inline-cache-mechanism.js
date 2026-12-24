function getFirstName(obj) {
  // Lần 1: IC miss → lookup hidden class → store offset
  // Lần 2+: IC hit → jump direct to offset (much faster)
  return obj.firstName;
}
