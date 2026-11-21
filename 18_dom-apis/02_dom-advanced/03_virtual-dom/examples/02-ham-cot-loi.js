// Tạo VNode
function createVNode(tag, props, children) {
  return { tag, props: props || {}, children: children || [] };
}

// Render VNode → actual DOM
function render(vNode, container) {
  const oldVNode = container._vNode || null;
  const patch = diff(oldVNode, vNode);
  applyPatch(container, patch);
  container._vNode = vNode; // cache for next diff
}

// Diff two VNodes
function diff(oldVNode, newVNode) {
  if (!oldVNode) return { type: 'MOUNT', element: createElementFromVNode(newVNode) };
  if (oldVNode.tag !== newVNode.tag) return { type: 'REPLACE', newElement: createElementFromVNode(newVNode) };
  // same tag — diff props and children
  const patches = [];
  // diff props
  // diff children recursively
  return patches;
}
