document.addEventListener('click', () => console.log('document capture'), true);
div.addEventListener('click', () => console.log('div'));
button.addEventListener('click', () => console.log('button'));

// Click button → order:
// 1. "document capture" (capture phase)
// 2. "button" (target phase)
// 3. "div" (bubble phase)
// 4. document bubble (nếu có listener)
