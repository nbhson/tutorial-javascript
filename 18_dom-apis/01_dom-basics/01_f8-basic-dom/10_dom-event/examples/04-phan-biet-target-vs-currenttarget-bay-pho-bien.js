document.getElementById('list').addEventListener('click', (e) => {
  console.log(e.target.tagName);     // "BUTTON" — element click thật
  console.log(e.currentTarget.tagName); // "UL" — element đang listen
});
