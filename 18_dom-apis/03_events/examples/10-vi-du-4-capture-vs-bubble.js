document.addEventListener('click', () => console.log('document (capture)'), true);
document.addEventListener('click', () => console.log('document (bubble)'));

div.addEventListener('click', () => console.log('div'));
button.addEventListener('click', () => console.log('button'));

// Click button →:
// 1. "document (capture)"
// 2. "button"
// 3. "div"
// 4. "document (bubble)"
