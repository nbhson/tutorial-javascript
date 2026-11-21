const h = document.querySelector('h1').nextElementSibling;
h.onclick = function(e) {
  console.log(e);              // MouseEvent
  h.style.color = 'red';
};
