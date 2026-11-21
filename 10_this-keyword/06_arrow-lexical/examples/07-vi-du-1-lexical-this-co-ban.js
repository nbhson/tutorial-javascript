const outer = {
  x: 42,
  make() {
    // make()'s this = outer
    const fn = () => console.log(this.x);
    // fn captures this = outer at declaration time
    fn(); // → 42
  },
};
outer.make();
