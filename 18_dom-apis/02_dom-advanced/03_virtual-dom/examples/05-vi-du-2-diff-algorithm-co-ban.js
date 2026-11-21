function diff(oldVNode, newVNode) {
  if (!oldVNode) return [{ type: 'MOUNT', element: createElementFromVNode(newVNode) }];
  if (oldVNode.tag !== newVNode.tag) {
    const newEl = createElementFromVNode(newVNode);
    return [{ type: 'REPLACE', element: newEl }];
  }
  
  const patches = [];
  
  // Diff props
  const propPatches = diffProps(oldVNode.props, newVNode.props);
  patches.push(...propPatches);
  
  // Diff children
  const childPatches = diffChildren(oldVNode.children, newVNode.children);
  patches.push(...childPatches);
  
  return patches;
}
