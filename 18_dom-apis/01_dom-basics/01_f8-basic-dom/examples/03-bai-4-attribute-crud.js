const img = document.querySelector("img");
img.getAttribute("src");          // đọc
img.setAttribute("loading", "lazy"); // ghi
img.hasAttribute("data-src");      // kiểm tra
img.removeAttribute("loading");   // xóa
img.dataset.userId;               // data-user-id → dataset.userId
