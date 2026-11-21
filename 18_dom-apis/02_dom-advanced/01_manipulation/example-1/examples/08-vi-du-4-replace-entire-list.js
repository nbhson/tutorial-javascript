function replaceList(newItems) {
  const list = document.querySelector("ul");
  list.innerHTML = ''; // clear all
  newItems.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
}
