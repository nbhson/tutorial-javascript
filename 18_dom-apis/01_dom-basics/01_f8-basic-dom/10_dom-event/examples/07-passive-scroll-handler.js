window.addEventListener("scroll", () => {
  // chỉ đọc, không preventDefault → passive an toàn
  // browser có thể optimize scroll performance
}, { passive: true });
