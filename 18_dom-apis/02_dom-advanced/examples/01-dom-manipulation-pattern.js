document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('btnClickMe');
  btn.addEventListener('click', function () {
    btn.innerText = "What's up";
    btn.setAttribute('style', 'color:red; padding:4px');
  });
});

// To-do list pattern
const item = document.createElement('li');
item.textContent = taskText;
item.addEventListener('click', () => item.remove());
taskList.appendChild(item);
