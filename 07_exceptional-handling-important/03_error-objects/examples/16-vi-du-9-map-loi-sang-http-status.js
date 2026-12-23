function mapErrorToStatus(error) {
  const mapping = {
    TypeError: 400,
    RangeError: 422,
    SyntaxError: 400,
    ReferenceError: 500,
  };
  return mapping[error.name] || 500;
}

console.log(mapErrorToStatus(new TypeError("bad"))); // 400
console.log(mapErrorToStatus(new RangeError("out"))); // 422
