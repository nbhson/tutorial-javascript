const list = document.getElementById("item-list");

list.addEventListener("click", function (e) {
  // this = list (element có listener)
  // e.target = item thực sự được click
  if (e.target.matches("li.delete-btn")) {
    const item = e.target.closest("li");
    item.remove();
  }
});
