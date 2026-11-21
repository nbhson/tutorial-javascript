const globalThisVal = { x: "global" };
const obj = { x: "obj" };

const arrow = () => console.log(this.x);
arrow.call(obj);  // "global" — không đổi được, đã chốt lúc khai báo
