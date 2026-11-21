const obj = {
  name: "B",
  hello: () => console.log(this.name)  // undefined — arrow kế thừa global this
};
obj.hello();
