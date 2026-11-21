function setOpen(isOpen) {
  panel.classList.toggle("open", isOpen);
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
}
// isOpen = true → thêm "open"
// isOpen = false → xóa "open"
