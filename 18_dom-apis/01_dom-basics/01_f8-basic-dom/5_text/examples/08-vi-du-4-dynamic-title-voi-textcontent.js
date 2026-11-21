function updateNotificationCount(count) {
  const badge = document.querySelector('.notification-badge');
  if (count > 0) {
    badge.textContent = `(${count})`;
    badge.style.display = 'inline';
  } else {
    badge.textContent = '';
    badge.style.display = 'none';
  }
}
