const template = document.querySelector("#item-template");
const clone = template.cloneNode(true);
clone.querySelector(".name").textContent = "New Item";
clone.querySelector(".price").textContent = "$9.99";
list.appendChild(clone);
