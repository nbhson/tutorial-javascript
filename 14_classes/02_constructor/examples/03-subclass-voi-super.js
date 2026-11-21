class Parent {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

class Child extends Parent {
  constructor(x, y, z) {
    super(x, y);  // ✅ gọi constructor cha TRƯỚC
    this.z = z;   // ✅ sau đó mới dùng this
  }
}
