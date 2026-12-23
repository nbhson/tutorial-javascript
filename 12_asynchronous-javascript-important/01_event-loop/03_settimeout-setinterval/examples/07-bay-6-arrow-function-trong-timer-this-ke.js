const obj = {
  count: 0,
  start() {
    setTimeout(() => {
      this.count++; // ✅ arrow giữ this = obj
      console.log(this.count);
    }, 1000);
  }
};
