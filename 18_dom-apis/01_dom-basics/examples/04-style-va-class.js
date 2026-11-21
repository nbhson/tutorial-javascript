// Inline style (camelCase)
el.style.color = 'red';
el.style.fontSize = '16px';
Object.assign(el.style, { color: 'blue', fontSize: '20px' });

// Class list (an toàn, không duplicate)
el.classList.add('active', 'highlight');
el.classList.remove('inactive');
el.classList.toggle('open');
el.classList.contains('active'); // boolean
el.classList.replace('old', 'new');
