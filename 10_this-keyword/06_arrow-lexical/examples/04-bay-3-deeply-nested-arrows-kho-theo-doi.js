function outer() {
  const a = () => {
    const b = () => {
      const c = () => console.log(this); // this của outer()
    };
    c();
  };
  a();
}
outer.call({ x: 99 }); // {x: 99} — all the way up
