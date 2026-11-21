element.addEventListener('click', (e) => {
  e.target         // element phát sinh event (leaf/deepest)
  e.currentTarget  // element đang lắng nghe (có thể là parent)
  e.type           // type event: "click", "keydown"...
  e.timeStamp      // timestamp ms khi event xảy ra
  e.clientX/Y      // vị trí chuột trong viewport
  e.pageX/Y        // vị trí chuột trong document
  e.key            // phím nhấn (keydown/keyup)
  e.preventDefault() // chặn hành vi mặc định
  e.stopPropagation() // chặn bubbling/capturing
});
