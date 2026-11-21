let unreadCount = 5;
function updateTitle() {
  if (unreadCount > 0) {
    document.title = `(${unreadCount}) Tin mới — My App`;
  } else {
    document.title = 'My App';
  }
}
updateTitle();
// Khi đọc xong tin:
unreadCount = 0;
updateTitle(); // title revert về "My App"
