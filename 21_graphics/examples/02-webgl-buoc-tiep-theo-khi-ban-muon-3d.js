// Khởi tạo WebGL 2 — chỉ để bạn thấy "hình dạng" của API
const canvas = document.querySelector("canvas");
const gl = canvas.getContext("webgl2");
if (!gl) {
  console.log("WebGL2 không được hỗ trợ trên browser này");
}
// Từ đây trở đi là thế giới của shader và buffer — chủ đề của một khóa riêng.
