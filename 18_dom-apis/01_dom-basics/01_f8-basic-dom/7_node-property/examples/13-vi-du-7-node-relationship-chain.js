const li = document.querySelector('ul li:nth-child(2)');

console.log('Tag:', li.tagName);           // "LI"
console.log('Parent tag:', li.parentNode.tagName); // "UL"
console.log('Grandparent:', li.parentElement.tagName); // "BODY"
console.log('First sibling tag:', li.previousElementSibling?.tagName);
console.log('Last sibling tag:', li.nextElementSibling?.tagName);
console.log('Document root:', li.ownerDocument === document); // true
