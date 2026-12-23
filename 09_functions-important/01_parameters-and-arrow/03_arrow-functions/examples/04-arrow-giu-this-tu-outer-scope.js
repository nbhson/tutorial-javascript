const obj = {
  name: "Sơn",
  // ✅ Function method — this dynamic
  getName() {
    return this.name;
  },
  // ✅ Arrow trong method — this lexical (giữ this của getName)
  get_name_arrow() {
    const inner = () => this.name;
    return inner();
  },
  // ❌ Arrow property — this là outer scope (window/Module)
  badName: () => this.name
};
