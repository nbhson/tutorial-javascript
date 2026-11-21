document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const panel = header.nextElementSibling;
    const isOpen = header.classList.toggle('opened');
    panel.classList.toggle('open', isOpen);
    // Close other panels
    document.querySelectorAll('.accordion-header').forEach(other => {
      if (other !== header) {
        other.classList.remove('opened');
        other.nextElementSibling.classList.remove('open');
      }
    });
  });
});
