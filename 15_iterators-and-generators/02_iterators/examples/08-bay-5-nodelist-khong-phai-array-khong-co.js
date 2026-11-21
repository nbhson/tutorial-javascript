const nodes = document.querySelectorAll('div');
nodes.map(...); // ❌ TypeError: nodes.map is not a function
// Fix:
[...nodes].map(...); // ✅
Array.from(nodes).map(...); // ✅
