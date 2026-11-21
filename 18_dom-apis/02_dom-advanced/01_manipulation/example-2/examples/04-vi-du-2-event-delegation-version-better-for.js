document.addEventListener('DOMContentLoaded', function () {
  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const taskList = document.getElementById('taskList');

  addTaskBtn.addEventListener('click', function () {
    const text = taskInput.value.trim();
    if (text !== '') {
      const li = document.createElement('li');
      li.textContent = text;
      taskList.appendChild(li);
      taskInput.value = '';
    }
  });

  // 1 listener ở parent lo được mọi click trên child
  taskList.addEventListener('click', function (e) {
    if (e.target.tagName === 'LI') {
      e.target.remove();
    }
  });
});
