const phone = {
  name: "iPhone 15",
  color: "pink",
  take() {
    // this === phone — object đang gọi method
    console.log("this là:", this);
    console.log("Tên máy:", this.name);  // "iPhone 15"
    console.log("Màu:", this.color);     // "pink"
  }
};
phone.take();
