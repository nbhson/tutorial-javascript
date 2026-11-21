function diffChildren(oldChildren, newChildren) {
  const patches = [];
  const keyMap = new Map();
  
  oldChildren.forEach((child, index) => {
    if (child.key) keyMap.set(child.key, index);
  });
  
  newChildren.forEach((newChild, index) => {
    const oldIndex = keyMap.get(newChild.key);
    if (oldIndex === undefined) {
      patches.push({ type: 'INSERT', index, child: newChild });
    } else if (oldIndex !== index) {
      patches.push({ type: 'MOVE', from: oldIndex, to: index });
    } else {
      // same position — diff recursively
      patches.push(...diff(oldChildren[oldIndex], newChild));
    }
  });
  
  return patches;
}
