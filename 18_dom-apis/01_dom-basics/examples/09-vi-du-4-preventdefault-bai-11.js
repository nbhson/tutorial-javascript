for (const a of document.links) {
  a.onclick = (e) => {
    if (e.target.href !== "http://facebook.com/") {
      e.preventDefault(); // chặn navigate mặc định
    }
  };
}
// Link đến facebook.com vẫn hoạt động, các link khác bị chặn
