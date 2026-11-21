const clearBtn = document.getElementById('clearAllBtn');
clearBtn.addEventListener('click', () => {
  taskList.innerHTML = ''; // clear all tasks
});
