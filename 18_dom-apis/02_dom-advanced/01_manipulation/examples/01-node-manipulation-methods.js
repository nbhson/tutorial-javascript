const parent = document.querySelector('#parent');
const child = document.createElement('div');

// Append (add to end)
parent.appendChild(child);

// Insert before reference node
const ref = parent.firstElementChild;
parent.insertBefore(child, ref);

// Replace
parent.replaceChild(child, ref);

// Remove
parent.removeChild(child);
// hoặc modern:
child.remove();

// Clone
const clone = child.cloneNode(true); // true = deep clone (cả children)
const shallow = child.cloneNode(false); // false = chỉ node itself
