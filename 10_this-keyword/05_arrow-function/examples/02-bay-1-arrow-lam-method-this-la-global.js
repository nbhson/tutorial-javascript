const obj = {
  value: 42,
  getValue: () => this.value  // this = globalThis, không phải obj
};
obj.getValue(); // undefined (hoặc globalThis.value)
