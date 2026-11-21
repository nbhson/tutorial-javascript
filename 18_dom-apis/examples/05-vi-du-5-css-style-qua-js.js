const box = document.querySelector('.box');
// Inline style
box.style.width = '200px';
box.style.backgroundColor = 'coral';
box.style.transition = 'all 0.3s ease';

//toggleClass class-based (preferred)
box.classList.toggle('active');
box.classList.add('highlight', 'shadow');
box.classList.remove('inactive');
