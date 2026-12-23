function outer(a, b) {
  console.log("outer arguments:", arguments.length); // 2

  function inner(c, d) {
    console.log("inner arguments:", arguments.length); // 2
    // inner có arguments riêng, KHÔNG kế thừa outer
  }
  inner(10, 20);

  // Arrow inner kế thừa arguments của outer
  const arrowInner = () => {
    console.log("arrow arguments:", arguments.length); // 2 — from outer!
  };
  arrowInner();
}
outer(1, 2);
