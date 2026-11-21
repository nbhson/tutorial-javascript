document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // không cuộn lên đầu trang
    const targetId = link.getAttribute("href").slice(1);
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  });
});
