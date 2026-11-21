function renderList(items) {
  const ul = document.querySelector('ul');
  const oldVNode = ul._vnode;
  
  const newVNode = {
    tag: 'ul',
    children: items.map(item => ({
      tag: 'li',
      key: item.id,  // stable key!
      children: [item.text]
    }))
  };
  
  const patch = diff(oldVNode, newVNode);
  applyPatch(ul, patch);
  ul._vnode = newVNode;
}
