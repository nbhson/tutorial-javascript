function getVisibleText(element) {
  return [...element.childNodes]
    .filter(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
    .map(node => node.textContent.trim())
    .join(' ');
}

const text = getVisibleText(document.querySelector('p'));
