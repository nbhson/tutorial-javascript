const list = document.querySelector('#list');
list.innerHTML = '<li>New item</li>';
// Tất cả <li> cũ và event listeners trên chúng bị destroy!
// Fix: dùng insertAdjacentHTML('beforeend', ...) thay vì innerHTML
