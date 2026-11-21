function* treeWalker(node) {
  yield node;                                    // pre-order: xử lý node hiện tại
  for (const child of node.childNodes) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      yield* treeWalker(child);                  // delegate đệ quy
    }
  }
  // post-order: sau khi con xong
}

const allDivs = [...treeWalker(document.body)]
  .filter(n => n.tagName === 'DIV');
