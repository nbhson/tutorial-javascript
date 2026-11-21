function walkTree(node, callback, depth = 0) {
  callback(node, depth);
  for (const child of node.childNodes) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      walkTree(child, callback, depth + 1);
    }
  }
}

walkTree(document.body, (node, depth) => {
  const indent = '  '.repeat(depth);
  if (node.nodeType === Node.ELEMENT_NODE) {
    console.log(`${indent}<${node.tagName.toLowerCase()}>`);
  } else if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
    console.log(`${indent}"${node.textContent.trim()}"`);
  }
});
