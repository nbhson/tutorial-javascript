function updateStatus(element, status) {
  element.classList.remove('status-pending', 'status-success', 'status-error');
  element.classList.add(`status-${status}`);
}
updateStatus(el, 'success'); // adds "status-success"
