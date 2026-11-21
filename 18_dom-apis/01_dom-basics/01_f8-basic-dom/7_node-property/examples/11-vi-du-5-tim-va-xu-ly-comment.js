function findComments(node, results = []) {
  if (node.nodeType === Node.COMMENT_NODE) {
    results.push({ text: node.nodeValue, parent: node.parentNode });
  }
  for (const child of node.childNodes) {
    findComments(child, results);
  }
  return results;
}

const comments = findComments(document.body);
comments.forEach(c => console.log('Comment:', c.text, 'in', c.parent.tagName));
