// Save on every change
function saveTasks() {
  const tasks = [...taskList.querySelectorAll('li')].map(li => li.textContent);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load on startup
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  tasks.forEach(text => {
    const li = document.createElement('li');
    li.textContent = text;
    taskList.appendChild(li);
  });
}

// Hook into add/remove
addTaskBtn.addEventListener('click', () => { saveTasks(); });
taskList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.remove();
    saveTasks();
  }
});
