function extractText(node) {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent;
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  return [...node.childNodes].map(extractText).join('');
}

const pureText = extractText(document.querySelector('article'));
console.log(pureText); // "Hello World This is a paragraph"
