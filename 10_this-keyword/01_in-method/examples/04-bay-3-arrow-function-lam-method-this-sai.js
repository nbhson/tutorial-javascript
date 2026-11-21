const obj = {
  value: 42,
  getValue: () => this.value  // undefined — arrow kế thừa global this
};
obj.getValue();  // undefined, không phải 42
