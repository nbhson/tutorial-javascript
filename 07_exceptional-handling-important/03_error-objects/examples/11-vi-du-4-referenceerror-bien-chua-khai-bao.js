try {
  console.log(undeclaredVariable);
} catch (e) {
  console.log(e.name); // "ReferenceError"
  console.log(e.message); // "undeclaredVariable is not defined"
}
