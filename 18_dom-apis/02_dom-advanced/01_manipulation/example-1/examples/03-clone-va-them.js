const template = document.querySelector("#item-template");
const clone = template.cloneNode(true); // deep clone — cả children
clone.querySelector(".name").textContent = "New Item";
list.appendChild(clone);
