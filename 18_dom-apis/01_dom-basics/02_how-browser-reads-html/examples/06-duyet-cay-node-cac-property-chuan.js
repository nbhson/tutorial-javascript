// Chỉ lấy text "thật" (bỏ whitespace thuần túy)
function visibleText(node) {
  let result = "";
  for (const child of childNodesOf(node)) {
    if (child.nodeType === Node.TEXT_NODE) {
      const t = child.nodeValue.trim();
      if (t) result += t + " ";
    } else if (child.nodeType === Node.ELEMENT_NODE) {
      result += visibleText(child);
    }
  }
  return result.trim();
}
