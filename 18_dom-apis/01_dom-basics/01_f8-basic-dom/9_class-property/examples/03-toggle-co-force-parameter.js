function setOpen(isOpen) {
  panel.classList.toggle("open", isOpen); // true = add, false = remove
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
}
setOpen(true);   // thêm class "open"
setOpen(false);  // xóa class "open"
