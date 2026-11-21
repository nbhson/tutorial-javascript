const outer = {
  x: 42,
  make() {
    // make() có this = outer
    const fn = () => console.log(this.x);
    // fn ghi nhớ this = outer tại thời điểm khai báo
    fn(); // → 42, dù fn được gọi thế nào sau đó
  },
};
