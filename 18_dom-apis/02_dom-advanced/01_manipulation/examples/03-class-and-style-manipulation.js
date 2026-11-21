el.classList.add('active', 'highlight');
el.classList.remove('inactive');
el.classList.toggle('open', isVisible);

el.style.color = 'red';
el.style.fontSize = '16px';
Object.assign(el.style, { color: 'blue', fontSize: '20px' });
