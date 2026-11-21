function* traverseTree(node) {
  yield node;                          // Xử lý node hiện tại (pre-order)
  for (const child of node.childNodes) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      yield* traverseTree(child);      // Delegate đệ quy cho từng con
    }
  }
  // Post-order: xử lý sau khi con xong
}

// Dùng: thu thập tất cả <a> tags
const links = [...traverseTree(document.body)]
  .filter(n => n.tagName === 'A');
