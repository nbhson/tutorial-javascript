function traverseDOM(node, callback, depth = 0) {
  callback(node, depth); // xử lý node hiện tại
  for (const child of node.children) {
    traverseDOM(child, callback, depth + 1); // đệ quy child
  }
}

// Usage: in ra tất cả element tags trong DOM
traverseDOM(document.body, (node, depth) => {
  console.log(" ".repeat(depth * 2) + node.tagName);
});
