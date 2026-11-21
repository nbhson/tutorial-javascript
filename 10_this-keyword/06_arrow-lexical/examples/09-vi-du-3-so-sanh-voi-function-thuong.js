const o = {
  x: 1,
  hi() {
    setTimeout(function () {
      // function thường → default binding → window
      console.log(this.x); // → undefined (hoặc window.x)
    }, 0);
  },
};
o.hi();
