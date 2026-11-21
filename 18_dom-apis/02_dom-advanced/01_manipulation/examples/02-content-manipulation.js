const el = document.querySelector('.box');

// Text content (safe, no HTML parse)
el.textContent = 'Hello World';

// Inner HTML (parses HTML string)
el.innerHTML = '<p>Hello <strong>World</strong></p>';

// Insert adjacent (preserves existing listeners)
el.insertAdjacentHTML('beforeend', '<span>New</span>');
el.insertAdjacentElement('afterbegin', newElement);

// Outer HTML (replace the element itself)
el.outerHTML = '<span>Replaced</span>';
