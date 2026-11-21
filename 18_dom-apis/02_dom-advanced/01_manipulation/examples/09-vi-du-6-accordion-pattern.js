document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const panel = header.nextElementSibling;
    const isOpen = header.classList.toggle('opened');
    panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0';
    
    // Close others
    document.querySelectorAll('.accordion-header').forEach(other => {
      if (other !== header) {
        other.classList.remove('opened');
        other.nextElementSibling.style.maxHeight = '0';
      }
    });
  });
});
