function outer() {
  const arrow = () => console.log(this); // kế thừa this của outer
  arrow();
}
outer.call({ x: 1 }); // {x: 1} — arrow lấy this từ outer, không từ call
