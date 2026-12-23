function risky() {
  throw new Error("fail");
}

try {
  risky();
} catch (e) {
  console.log("catch", e.message); // "catch fail"
} finally {
  console.log("finally");          // "finally" — luôn in ra
}
