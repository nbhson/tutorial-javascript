document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('taskInput');
  const btn = document.getElementById('addTaskBtn');
  const list = document.getElementById('taskList');

  btn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.textContent = text;                    // bài 5
    li.classList.add('task-item');            // bài 9
    li.addEventListener('click', () => li.remove()); // bài 12
    list.appendChild(li);                     // bài 7
    input.value = '';
  });
});
