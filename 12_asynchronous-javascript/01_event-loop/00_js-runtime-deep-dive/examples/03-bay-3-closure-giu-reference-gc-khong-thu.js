function setup() {
  const bigArray = new Array(1000000).fill("data");
  return function() { return bigArray[0]; }; // closure giữ reference
}
const fn = setup();
// bigArray KHÔNG bị GC dù setup() đã return!
