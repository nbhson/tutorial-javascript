function sign(x) {
  return Object.is(x, -0) ? "-0" : String(x);
}
sign(-0); // "-0"
sign(0);  // "0"
