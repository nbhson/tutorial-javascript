const outer = {
  name: "outer",
  inner: {
    name: "inner",
    getName() { return this.name; }
  }
};
outer.inner.getName();  // "inner" — không phải "outer"
