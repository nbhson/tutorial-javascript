const img = document.querySelector("img");

// Đọc
console.log(img.getAttribute("src"));    // "photo.jpg"
console.log(img.getAttribute("title"));  // "Ảnh sản phẩm"
console.log(img.getAttribute("data-src")); // null (nếu không có)

// Ghi
img.setAttribute("alt", "Mô tả ảnh");
img.setAttribute("loading", "lazy");
img.setAttribute("data-src", "high-res.jpg");

// Kiểm tra và xử lý
if (img.hasAttribute("data-src")) {
  img.src = img.getAttribute("data-src");
  img.removeAttribute("data-src"); // clean up sau khi load
}

// Xóa
img.removeAttribute("loading");
