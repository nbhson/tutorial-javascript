function normalizeAngle(angle) {
  // Trong graphics, -0 và +0 góc khác nhau
  return Object.is(angle, -0) ? 360 : angle;
}

function signedZero(x) {
  return Object.is(x, -0) ? "-0" : String(x);
}
console.log(signedZero(0));   // "0"
console.log(signedZero(-0));  // "-0"
