const parent = document.querySelector('.parent');
const child = document.querySelector('.child');

parent.addEventListener("click", () => console.log("parent"));
child.addEventListener("click", (e) => {
  e.stopPropagation(); // parent không log
  console.log("child");
});
// click child → chỉ log "child"
// click parent area → chỉ log "parent"
