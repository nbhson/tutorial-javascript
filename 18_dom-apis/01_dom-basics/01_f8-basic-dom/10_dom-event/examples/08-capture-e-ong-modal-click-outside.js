document.addEventListener("click", (e) => {
  if (!modal.contains(e.target)) closeModal();
}, { capture: true }); // bắt từ document trước khi bubble xuống button close
