const phone = { brand: "iPhone", info() { return this.brand; } };
const getInfo = phone.info;
getInfo();  // undefined — this không còn là phone
