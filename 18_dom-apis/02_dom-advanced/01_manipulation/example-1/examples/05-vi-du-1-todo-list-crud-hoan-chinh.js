const list = document.querySelector("ul");
const input = document.querySelector("input");
const btn = document.querySelector("button");

function addTodo(text) {
  const li = document.createElement("li");
  li.textContent = text;
  
  const delBtn = document.createElement("button");
  delBtn.textContent = "✕";
  delBtn.addEventListener("click", () => li.remove());
  
  li.appendChild(delBtn);
  list.appendChild(li);
}

btn.addEventListener("click", () => {
  if (input.value.trim()) {
    addTodo(input.value.trim());
    input.value = "";
  }
});
