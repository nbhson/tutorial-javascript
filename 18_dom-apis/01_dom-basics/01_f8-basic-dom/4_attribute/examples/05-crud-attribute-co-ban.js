const img = document.querySelector("img");

// Đọc
console.log(img.getAttribute("src"));      // "photo.jpg"
console.log(img.getAttribute("alt"));      // "Mô tả"
console.log(img.getAttribute("data-src")); // null (nếu không có)

// Ghi
img.setAttribute("alt", "Mô tả ảnh mới");
img.setAttribute("loading", "lazy");
img.setAttribute("data-src", "lazy-photo.jpg");

// Kiểm tra
if (img.hasAttribute("data-src")) {
  img.src = img.getAttribute("data-src");
}

// Xóa
img.removeAttribute("loading");
img.removeAttribute("data-src");
