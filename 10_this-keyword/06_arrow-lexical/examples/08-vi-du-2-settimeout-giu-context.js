const o = {
  x: 1,
  hi() {
    setTimeout(() => {
      // arrow's this = hi()'s this = o
      console.log(this.x); // → 1 (dù chạy trễ, vẫn giữ this của hi())
    }, 0);
  },
};
o.hi();
