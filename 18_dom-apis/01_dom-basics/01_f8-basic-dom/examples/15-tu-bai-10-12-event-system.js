// Bài 10: onclick property
const h = document.querySelector('h1').nextElementSibling;
h.onclick = function(e) {
  console.log(e); // MouseEvent đầy đủ
  h.style.color = 'red';
};

// Bài 11: preventDefault + stopPropagation
for (const a of document.links) {
  a.onclick = (e) => {
    if (e.target.href !== "http://facebook.com/") e.preventDefault();
  };
}
div.onclick = () => console.log('div');
button.onclick = (e) => { e.stopPropagation(); console.log('button'); };

// Bài 12: addEventListener multiple + remove
function viec1() { console.log("Việc 1"); }
btn.addEventListener("click", viec1);
btn.addEventListener("click", () => console.log("Việc 2"));
setTimeout(() => btn.removeEventListener("click", viec1), 5000);
