const proxy = new Proxy(obj, {
  get(target, prop) {
    return target[prop]; // lỗi ở đây khó trace — stack trace không hiện proxy
  }
});
// Debug phải "nhìn xuyên proxy" mới hiểu tại sao
