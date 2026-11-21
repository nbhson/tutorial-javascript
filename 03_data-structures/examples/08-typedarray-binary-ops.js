const buf = new ArrayBuffer(16);
const view = new DataView(buf);
view.setInt32(0, 42, true);
view.setFloat32(4, 3.14);
console.log(view.getInt32(0)); // 42
